"""Crawl easyphysio.fr (public pages only, raw HTML, no JS) and write pages.json + edges.csv."""
import csv, json, re, sys, time, html
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import urllib.request, urllib.error

BASE = sys.argv[1].rstrip("/")
OUT = Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
RAW = OUT / "raw"; RAW.mkdir(exist_ok=True)
CANON = "https://easyphysio.fr"

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a): return None
opener = urllib.request.build_opener(NoRedirect)

def fetch(path):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": "Mozilla/5.0 (compatible; EasyPhysioSelfAudit)", "Accept": "*/*"})
    t = time.time()
    try:
        with opener.open(req, timeout=40) as r:
            ttfb = time.time() - t
            return r.status, r.read().decode("utf-8", "replace"), "", ttfb
    except urllib.error.HTTPError as e:
        return e.code, "", e.headers.get("location") or "", time.time() - t
    except Exception as e:
        return 0, "", str(e), 0

VOID = {"area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"}
CHROME = {"nav", "footer", "header"}

class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.stack=[]; s.links=[]; s.nodes=0; s.h=[]; s.meta={}; s.canon=""; s.hl={}; s.lang=""; s.ld=[]; s.imgs=[]
        s.text=[]; s.skip=0; s.cap=None; s.title=""; s.main=False; s.order=[]
    def zone(s):
        tags=[t for t in s.stack]
        # A <header> inside <article>/<main> is content.
        for i,t in enumerate(tags):
            if t in ("nav","footer"): return "chrome"
            if t=="header" and not any(x in ("main","article") for x in tags[:i]): return "chrome"
        return "body"
    def handle_starttag(s,t,a):
        a=dict(a); s.nodes+=1
        if t=="html": s.lang=a.get("lang","")
        if t=="meta":
            k=a.get("name") or a.get("property")
            if k: s.meta[k]=a.get("content","")
        if t=="link":
            r=a.get("rel","")
            if r=="canonical": s.canon=a.get("href","")
            if r=="alternate" and (a.get("hreflang") or a.get("hrefLang")): s.hl[a.get("hreflang")]=a.get("href","")
        if t=="img": s.imgs.append({k:a.get(k) for k in ("src","alt","width","height","loading")})
        if t not in VOID: s.stack.append(t)
        if t=="script": s.cap=["ld" if a.get("type")=="application/ld+json" else "x",""]; return
        if t in("style","template","svg","noscript"): s.skip+=1
        if t=="title" and "svg" not in s.stack: s.cap=["title",""]
        if re.fullmatch("h[1-6]",t): s.h.append([t,"",len(" ".join(s.text).split())]);
        if t=="a" and a.get("href"): s.links.append({"href":a["href"],"rel":a.get("rel",""),"zone":s.zone(),"text":"","pos":len(" ".join(s.text).split()) if s.zone()=="body" else -1})
    def handle_startendtag(s,t,a):
        s.handle_starttag(t,a)
        if t not in VOID: s.handle_endtag(t)
    def handle_endtag(s,t):
        if t in ("script","title") and s.cap:
            if s.cap[0]=="ld": s.ld.append(s.cap[1])
            if s.cap[0]=="title" and not s.title: s.title=s.cap[1]
            s.cap=None
        if t in("style","template","svg","noscript"): s.skip=max(0,s.skip-1)
        if t in s.stack:
            while s.stack and s.stack.pop()!=t: pass
    def handle_data(s,d):
        if s.cap: s.cap[1]+=d; return
        if s.skip: return
        if not d.strip(): return
        if "a" in s.stack and s.links: s.links[-1]["text"]+=d
        if any(re.fullmatch("h[1-6]",t) for t in s.stack) and s.h: s.h[-1][1]+=d
        if s.zone()=="body" and "head" not in s.stack: s.text.append(d.strip())

def norm(src, href):
    if href.startswith(("mailto:","tel:","#","javascript:")): return None
    u=urlsplit(urljoin(CANON+src, href))
    if u.netloc not in ("easyphysio.fr", urlsplit(BASE).netloc): return ("ext", urljoin(CANON+src, href))
    p=u.path or "/"
    if p!="/" : p=p.rstrip("/")
    return ("int", p)

def main():
    st, sm, _, _ = fetch("/sitemap.xml")
    locs=[urlsplit(html.unescape(x)).path or "/" for x in re.findall(r"<loc>([^<]+)</loc>", sm)]
    if not locs: raise SystemExit(f"sitemap unreadable: status {st}")
    seen=set(locs); todo=list(locs); pages={}; edges=[]; ext=[]
    skip=re.compile(r"^/(api|dashboard|patient|admin|auth|documents|_next|ingest)(/|$)|\.(pdf|csv|png|jpg|svg|xml|txt|docx|xlsx|webp|mp4)$")
    while todo:
        with ThreadPoolExecutor(5) as ex: res=list(ex.map(fetch, todo))
        nxt=[]
        for path,(code,body,loc,ttfb) in zip(todo,res):
            d={"status":code,"location":loc,"ttfb":round(ttfb,3),"in_sitemap":path in locs}
            pages[path]=d
            if not body: continue
            (RAW/((path.strip("/").replace("/","__") or "home")+".html")).write_text(body,encoding="utf-8")
            p=P(); p.feed(body)
            txt=" ".join(p.text)
            ld=[]
            for b in p.ld:
                ld+=re.findall(r'"@type":"([^"]+)"', b.replace('": "','":"'))
            d.update(bytes=len(body.encode()),title=p.title,desc=p.meta.get("description",""),robots=p.meta.get("robots",""),canon=p.canon,hreflang=p.hl,lang=p.lang,
                h=[(a,b.strip(),c) for a,b,c in p.h],words=len(txt.split()),nodes=p.nodes,ld=sorted(set(ld)),imgs=p.imgs,first=txt[:700],
                dashes=txt.count("—")+txt.count("–"))
            d["blinks"]=[(norm(path,l["href"]),l["text"][:80],l["rel"],l["pos"]) for l in p.links if l["zone"]=="body"]
            for l in p.links:
                n=norm(path,l["href"])
                if not n: continue
                if n[0]=="ext": ext.append([path,n[1],l["zone"],l["rel"],l["text"][:60]]); continue
                edges.append([path,n[1],l["zone"],1 if "nofollow" in l["rel"] else 0,l["text"].strip()[:80]])
                if n[1] not in seen and not skip.search(n[1]): seen.add(n[1]); nxt.append(n[1])
        todo=nxt
    (OUT/"pages.json").write_text(json.dumps(pages,ensure_ascii=False),encoding="utf-8")
    for name,head,rows in (("edges.csv",["source_url","target_url","zone","nofollow","text"],edges),("ext.csv",["source","target","zone","rel","text"],ext)):
        with open(OUT/name,"w",newline="",encoding="utf-8") as f: w=csv.writer(f); w.writerow(head); w.writerows(rows)
    print(len(pages),"pages",len(edges),"internal links",len(ext),"external")
main()
