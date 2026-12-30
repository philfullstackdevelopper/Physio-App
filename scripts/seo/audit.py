import csv, json, re, sys
from collections import Counter, defaultdict
from pathlib import Path
O=Path(sys.argv[1]); P=json.loads((O/"pages.json").read_text(encoding="utf-8"))
E=list(csv.DictReader(open(O/"edges.csv",encoding="utf-8")))
B="https://easyphysio.fr"
def show(t,l,n=25):
    print(f"\n## {t}: {len(l)}"); [print("  ",x) for x in l[:n]]
print(Counter(d["status"] for d in P.values()))
ok={p:d for p,d in P.items() if d["status"]==200}
idx={p:d for p,d in ok.items() if "noindex" not in d["robots"]}
print("200:",len(ok),"indexable:",len(idx),"noindex:",len(ok)-len(idx))
show("non-200 internal",[ (p,d["status"],d["location"],Counter(e["source_url"] for e in E if e["target_url"]==p).most_common(2), sum(e["target_url"]==p for e in E)) for p,d in P.items() if d["status"]!=200],40)
show("noindex but in sitemap",[p for p,d in ok.items() if d["in_sitemap"] and "noindex" in d["robots"]])
show("indexable not in sitemap",[p for p,d in idx.items() if not d["in_sitemap"] and "/chiffres-kine" not in p],60)
show("canonical != self",[(p,d["canon"]) for p,d in idx.items() if d["canon"].rstrip("/")!=(B+p).rstrip("/")])
show("title>60",[(len(d["title"]),p,d["title"]) for p,d in idx.items() if len(d["title"])>60],60)
show("title<30",[(p,d["title"]) for p,d in idx.items() if len(d["title"])<30])
show("desc>160",[(len(d["desc"]),p) for p,d in idx.items() if len(d["desc"])>160],60)
print("desc 156-160:",sum(155<len(d["desc"])<=160 for d in idx.values()))
show("desc<70",[(len(d["desc"]),p) for p,d in idx.items() if len(d["desc"])<70])
for k in("title","desc"):
    c=defaultdict(list); [c[d[k]].append(p) for p,d in idx.items()]
    show("dup "+k,[v for v in c.values() if len(v)>1])
show("h1 != 1",[(p,sum(h[0]=="h1" for h in d["h"])) for p,d in idx.items() if sum(h[0]=="h1" for h in d["h"])!=1])
def lang(p):
    m=re.match(r"/(en|de|nl|ja)(/|$)",p); return m[1] if m else "fr"
show("html lang mismatch",[(p,d["lang"]) for p,d in idx.items() if not d["lang"].startswith(lang(p))])
bad=[]
for p,d in idx.items():
    for l,u in d["hreflang"].items():
        t=u.replace(B,"").rstrip("/") or "/"
        if t not in P: bad.append((p,l,u,"unknown"));continue
        if B+p.rstrip("/") not in [x.rstrip("/") for x in P[t].get("hreflang",{}).values()] and l!="x-default": bad.append((p,l,u,"no return"))
show("hreflang broken",bad)
show("has hreflang, no x-default",[p for p,d in idx.items() if d["hreflang"] and "x-default" not in d["hreflang"]])
show("no hreflang at all",[p for p,d in idx.items() if not d["hreflang"] and "chiffres" not in p])
show("DOM>1500",sorted([(d["nodes"],p) for p,d in idx.items() if d["nodes"]>1500],reverse=True))
show("slowest",sorted([(d["ttfb"],p) for p,d in ok.items()],reverse=True),6)
show("biggest html KB",sorted([(d["bytes"]//1024,p) for p,d in idx.items()],reverse=True),10)
show("img no alt",Counter(i["src"][:60] if i["src"] else "?" for d in idx.values() for i in d["imgs"] if i["alt"] is None).most_common())
show("img no size",Counter((i["src"] or "?")[:70] for d in idx.values() for i in d["imgs"] if not i["width"] and "ahrefs" not in (i["src"] or "")).most_common())
print("\nschema types",Counter(t for d in idx.values() for t in d["ld"]))
show("SoftwareApplication",[p for p,d in idx.items() if "SoftwareApplication" in d["ld"] or "MobileApplication" in d["ld"]],12)
show("dashes per page",sorted([(d["dashes"],p) for p,d in idx.items()],reverse=True),15); print("total dashes",sum(d["dashes"] for d in idx.values()),"pages",sum(d["dashes"]>0 for d in idx.values()))
# links
inb=defaultdict(set); ina=defaultdict(set)
for e in E:
    s,t=e["source_url"],e["target_url"]
    if s==t or s not in ok: continue
    ina[t].add(s)
    if e["zone"]=="body" and not re.match(r"^(/en)?/chiffres-kinesitherapeutes/",s): inb[t].add(s)
show("orphans (0 inlinks)",[p for p in idx if p!="/" and not ina[p]])
show("<4 body inlinks (non dept)",sorted([(len(inb[p]),p) for p in idx if len(inb[p])<4 and "/chiffres-kinesitherapeutes/" not in p]),80)
xl=[(e["source_url"],e["target_url"],e["text"]) for e in E if e["zone"]=="body" and lang(e["source_url"])!=lang(e["target_url"]) and e["source_url"] in idx]
def twin(s,t):
    h=P.get(t,{}).get("hreflang",{}); return h.get(lang(s))
show("cross-language body links where twin exists",[x for x in xl if twin(x[0],x[1])],40)
show("cross-language w/out twin",Counter(x[1] for x in xl if not twin(x[0],x[1])).most_common(),15)
show("links to auth",Counter((e["target_url"],e["zone"],e["nofollow"]) for e in E if re.match(r"^/(en/|de/|nl/|ja/)?(login|signup|cgu|confidentialite|mentions-legales|demo)",e["target_url"])).most_common())
X=list(csv.DictReader(open(O/"ext.csv",encoding="utf-8")))
from urllib.parse import urlsplit
show("external domains",Counter(urlsplit(x["target"]).netloc for x in X).most_common(),60)
comp=re.compile("physitrack|wibbi|physiotec|medbridge|rehabmypatient|simpleset|hep2go|milo-kine|topaze|andrew|movehealth|physiapp|salu|vald|kinehub|gudule|phases",re.I)
show("competitor outlinks",[(p,c) for (p,c) in Counter((x["source"],urlsplit(x["target"]).netloc+(" nofollow" if "nofollow" in x["rel"] else "")) for x in X if comp.search(urlsplit(x["target"]).netloc)).most_common()],60)
print("\n## guides words / first cta pos / first 2 H2")
for p,d in sorted(idx.items()):
    if re.match(r"^(/en)?/guides/|^/(de|nl|ja)/",p) or p in("/","/en","/tarifs","/en/pricing","/fonctionnalites","/en/features","/kine","/en/kine","/a-propos"):
        cta=[l[3] for l in d["blinks"] if l[0] and l[0][0]=="int" and re.search("signup|demo|tarifs|pricing|fonctionnalites|features",l[0][1])]
        pct=[round(100*c/max(1,d["words"])) for c in cta][:4]
        print(f"{d['words']:5d}w h2={sum(h[0]=='h2' for h in d['h']):2d} cta%={pct} nodes={d['nodes']} {p}")
