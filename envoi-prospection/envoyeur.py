#!/usr/bin/env python3
"""Envoi des e-mails de prospection EasyPhysio (premier message + relances).

Seulement la bibliothèque standard de Python : rien à installer. Mode d'emploi : README.md.

Règles qui ne se contournent pas :
  - rien ne part sans le fichier data/ACTIF (commande « lancer ») ;
  - une adresse reçoit chaque étape au maximum une fois (contrainte UNIQUE dans la base) ;
  - on relève les réponses AVANT d'envoyer ; si la relève d'une boîte échoue, elle n'envoie rien.
"""
import argparse
import csv
import datetime as dt
import email
import email.policy
import html
import imaplib
import json
import os
import random
import re
import smtplib
import sqlite3
import ssl
import sys
import time
import urllib.request
from email.message import EmailMessage
from email.utils import formataddr, formatdate, make_msgid, parseaddr
from pathlib import Path
from zoneinfo import ZoneInfo

ICI = Path(__file__).resolve().parent
PARIS = ZoneInfo("Europe/Paris")
NOM = "Philippe Maupain"

# Messageries grand public : on ne bloque jamais tout le domaine pour elles.
PUBLICS = set("""gmail.com googlemail.com hotmail.com hotmail.fr outlook.com outlook.fr live.fr live.com msn.com
yahoo.com yahoo.fr orange.fr wanadoo.fr free.fr sfr.fr neuf.fr bbox.fr laposte.net icloud.com me.com aol.com
protonmail.com proton.me gmx.fr gmx.com numericable.fr club-internet.fr aliceadsl.fr cegetel.net""".split())
HORS_FRANCE = (".be", ".ch", ".lu", ".nl", ".de", ".uk", ".ca", ".es", ".it", ".ie")

REFUS = [re.compile(p, re.I | re.M) for p in (
    r"(?<![\w-])stop(?![\w-])",
    r"\bnon[ ,]+merci\b",
    r"d[ée]sinscri|d[ée]sabonn|unsubscribe",
    r"\bne (pas |plus )?(me |nous )?(re)?contact",
    r"\bplus (de |me |nous )?(mails?|e-mails?|messages?|courriels?|envoy|[ée]cri)",
    r"\bpas (du tout )?int[ée]ress",
    r"\b(retire[rz]|supprime[rz]|enleve[rz]|efface[rz])\b.{0,40}(liste|adresse|mail|coordonn|base|fichier)",
    r"\bspam\b",
)]
ABSENCE = re.compile(r"r[ée]ponse automatique|automatic reply|auto(matique)?[- ]?r[ée]ponse|absence|absent|cong[ée]s|"
                     r"out of office", re.I)


# ---------------------------------------------------------------- réglages

def lire_env(chemin):
    env = {}
    if chemin.exists():
        for ligne in chemin.read_text(encoding="utf-8-sig").splitlines():
            ligne = ligne.strip()
            if ligne and not ligne.startswith("#") and "=" in ligne:
                cle, val = ligne.split("=", 1)
                val = val.strip()
                if len(val) > 1 and val[0] == val[-1] and val[0] in "\"'":
                    val = val[1:-1]
                env[cle.strip()] = val
    return env


class Reglages:
    def __init__(self, racine=ICI, env=None):
        self.racine = Path(racine)
        self.data = self.racine / "data"
        e = lire_env(self.racine / ".env") if env is None else env
        self.smtp_hote = e.get("SMTP_HOTE") or "smtp.mail.ovh.net"
        self.imap_hote = e.get("IMAP_HOTE") or "imap.mail.ovh.net"
        self.boites = []
        for i in range(1, 6):
            if e.get(f"BOITE{i}_EMAIL"):
                self.boites.append({"email": e[f"BOITE{i}_EMAIL"].lower(), "mdp": e.get(f"BOITE{i}_MDP", "")})
        self.resume_a = e.get("RESUME_A", "")
        self.discord = e.get("DISCORD_WEBHOOK", "")
        self.telephone = e.get("SIGNATURE_TELEPHONE", "")
        self.depart = int(e.get("ENVOIS_PAR_JOUR_DEBUT") or 6)
        self.maximum = min(int(e.get("ENVOIS_PAR_JOUR_MAX") or 30), 40)
        self.debut = heure(e.get("HEURE_DEBUT") or "08:30")
        self.fin = heure(e.get("HEURE_FIN") or "18:00")
        self.pauses = [tuple(dt.date.fromisoformat(x) for x in p.split("..", 1))
                       for p in (e.get("PAUSES") or "").split(",") if ".." in p]
        self.contacts = self.data / "contacts.csv"
        self.sequences = self.racine / "sequences"


def heure(texte):
    h, m = texte.split(":")
    return dt.time(int(h), int(m))


def paques(an):
    a, b, c = an % 19, an // 100, an % 100
    d, e = b // 4, b % 4
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 19 * l) // 433
    mois = (h + l - 7 * m + 90) // 25
    return dt.date(an, mois, (h + l - 7 * m + 33 * mois + 19) % 32)


def jour_ouvre(cfg, jour):
    p = paques(jour.year)
    feries = {(1, 1), (5, 1), (5, 8), (7, 14), (8, 15), (11, 1), (11, 11), (12, 25)}
    mobiles = {p + dt.timedelta(n) for n in (1, 39, 50)}
    return (jour.weekday() < 5 and (jour.month, jour.day) not in feries and jour not in mobiles
            and not any(a <= jour <= b for a, b in cfg.pauses))


# ---------------------------------------------------------------- base de données (l'état durable)

SCHEMA = """
create table if not exists envois(email text, etape int, sequence text, boite text, sujet text, message_id text,
    statut text, jour text, heure text, unique(email, etape));
create table if not exists arrets(email text primary key, domaine text, motif text, le text);
create table if not exists noire(valeur text primary key, motif text, le text);
create table if not exists releve(boite text, dossier text, validite text, uid int, primary key(boite, dossier));
create table if not exists recus(boite text, de text, contact text, sujet text, extrait text, type text,
    jour text, resume int default 0);
create table if not exists appels(email text primary key, de text, extrait text, jour text, fait int default 0);
create table if not exists meta(cle text primary key, val text);
"""


def ouvrir_base(chemin):
    if chemin != ":memory:":
        Path(chemin).parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(chemin, isolation_level=None, timeout=30)
    db.row_factory = sqlite3.Row
    db.executescript(SCHEMA)
    return db


def meta(db, cle, val=None):
    if val is None:
        r = db.execute("select val from meta where cle=?", (cle,)).fetchone()
        return r[0] if r else None
    db.execute("insert or replace into meta values(?,?)", (cle, str(val)))


def domaine(adresse):
    return adresse.rsplit("@", 1)[-1]


def bloque(db, adresse):
    """Vrai si on ne doit plus rien envoyer à cette adresse."""
    d = domaine(adresse)
    if db.execute("select 1 from noire where valeur in (?,?)", (adresse, "@" + d)).fetchone():
        return True
    if db.execute("select 1 from arrets where email=?", (adresse,)).fetchone():
        return True
    # quelqu'un du même cabinet a répondu
    return d not in PUBLICS and bool(
        db.execute("select 1 from arrets where domaine=? and motif='reponse'", (d,)).fetchone())


def liste_noire(db, adresse, motif, maintenant, cabinet=False):
    valeurs = [adresse]
    if cabinet and domaine(adresse) not in PUBLICS:
        valeurs.append("@" + domaine(adresse))
    for v in valeurs:
        db.execute("insert or ignore into noire values(?,?,?)", (v, motif, maintenant.date().isoformat()))


def arreter(db, adresse, motif, maintenant):
    db.execute("insert or replace into arrets values(?,?,?,?)",
               (adresse, domaine(adresse), motif, maintenant.date().isoformat()))


def charger_exclus(cfg, db, maintenant):
    """data/exclus.txt : une adresse ou un @domaine par ligne (déjà contactés, refus passés…)."""
    f = cfg.data / "exclus.txt"
    if f.exists():
        for ligne in f.read_text(encoding="utf-8-sig").split():
            db.execute("insert or ignore into noire values(?,?,?)",
                       (ligne.lower(), "exclu", maintenant.date().isoformat()))


# ---------------------------------------------------------------- contacts et textes

def lire_contacts(chemin, essai=False):
    """Renvoie (contacts valables, [(adresse, raison du rejet)])."""
    texte = Path(chemin).read_text(encoding="utf-8-sig")
    premiere = texte.split("\n", 1)[0]
    sep = ";" if premiere.count(";") >= premiere.count(",") else ","
    bons, rejets, vus = [], [], set()
    for ligne in csv.DictReader(texte.splitlines(), delimiter=sep):
        c = {(k or "").strip().lower(): (v or "").strip() for k, v in ligne.items() if isinstance(v, (str, type(None)))}
        adresse = (c.get("email") or c.get("e-mail") or "").lower()
        c["email"] = adresse
        raison = None
        if not re.fullmatch(r"[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}", adresse):
            raison = "adresse illisible"
        elif adresse in vus:
            raison = "doublon"
        elif (c.get("pays") or "").upper() not in ("FR", "FRANCE") or adresse.endswith(HORS_FRANCE):
            raison = "pas en France (colonne pays = FR obligatoire)"
        elif adresse.endswith("mssante.fr"):
            raison = "messagerie de santé sécurisée : pas de prospection"
        elif not essai and (adresse.endswith(".invalid") or domaine(adresse).startswith("example.")):
            raison = "adresse d'exemple"
        if raison:
            rejets.append((adresse or "(vide)", raison))
            continue
        vus.add(adresse)
        c.setdefault("sequence", "")
        c["sequence"] = c["sequence"] or "kine-sport"
        bons.append(c)
    return bons, rejets


def lire_sequence(cfg, nom):
    if not re.fullmatch(r"[\w-]+", nom):
        raise FileNotFoundError(nom)
    return json.loads((cfg.sequences / f"{nom}.json").read_text(encoding="utf-8"))["etapes"]


def remplir(modele, valeurs):
    def un(m):
        v = valeurs.get(m.group(1).lower())
        if not v:
            raise KeyError(m.group(1))
        return v
    return re.sub(r"\{(\w+)\}", un, modele)


def rediger(cfg, contact, etape):
    """(sujet, texte) du message. KeyError si une variable manque : le contact est alors sauté."""
    valeurs = dict(contact)
    valeurs["bonjour"] = f"Bonjour {contact['prenom']}," if contact.get("prenom") else "Bonjour,"
    valeurs["source"] = contact.get("source") or "le site de votre cabinet"
    sujet = remplir(etape.get("sujet", ""), valeurs)
    corps = remplir("\n".join(etape["texte"]), valeurs)
    signature = [NOM + ", EasyPhysio"] + ([cfg.telephone] if cfg.telephone else [])
    pied = (f"J'ai trouvé votre adresse sur {valeurs['source']}. "
            "Pour ne plus recevoir de message de ma part, répondez « stop ».")
    return sujet, corps + "\n\n" + "\n".join(signature) + "\n\n" + pied + "\n"


# ---------------------------------------------------------------- qui envoyer, et quand

def quota(cfg, db, boite, jour):
    """Montée progressive : on part de « depart » et on atteint « maximum » au 11e jour d'envoi."""
    n = db.execute("select count(distinct jour) from envois where boite=? and jour<?",
                   (boite, jour.isoformat())).fetchone()[0]
    return min(cfg.maximum, cfg.depart + round(n * (cfg.maximum - cfg.depart) / 10))


def envoyes_le(db, boite, jour):
    return db.execute("select count(*) from envois where boite=? and jour=?", (boite, jour.isoformat())).fetchone()[0]


def relances_dues(cfg, db, contacts, boite, jour):
    dus = []
    for r in db.execute("""select email, sequence, max(etape) etape, min(jour) premier, max(jour) dernier
                           from envois where boite=? group by email""", (boite,)):
        c = contacts.get(r["email"])
        if not c or bloque(db, r["email"]):
            continue
        # on ne relance jamais après un envoi qui n'est pas confirmé
        if db.execute("select 1 from envois where email=? and statut!='envoye'", (r["email"],)).fetchone():
            continue
        etapes = lire_sequence(cfg, r["sequence"])
        k = r["etape"] + 1
        if k >= len(etapes):
            continue
        prevu = max(dt.date.fromisoformat(r["premier"]) + dt.timedelta(etapes[k]["jour"]),
                    dt.date.fromisoformat(r["dernier"]) + dt.timedelta(etapes[k]["jour"] - etapes[k - 1]["jour"]))
        report = meta(db, "report:" + r["email"])
        if report:
            prevu = max(prevu, dt.date.fromisoformat(report))
        if prevu <= jour:
            dus.append((prevu, r["email"], c, k, etapes[k]))
    return [(c, k, etape) for _, _, c, k, etape in sorted(dus, key=lambda x: x[:2])]


def nouveaux(db, contacts):
    faits = {r[0] for r in db.execute("select distinct email from envois")}
    cabinets = {domaine(a) for a in faits} - PUBLICS
    for c in contacts.values():
        a = c["email"]
        # un seul contact par cabinet
        if a in faits or domaine(a) in cabinets or bloque(db, a):
            continue
        yield c


def choisir(cfg, db, contacts, boite, jour, problemes):
    """Le prochain message de cette boîte : relances d'abord, puis nouveaux contacts."""
    def candidats():
        yield from relances_dues(cfg, db, contacts, boite, jour)
        for c in nouveaux(db, contacts):
            try:
                yield c, 0, lire_sequence(cfg, c["sequence"])[0]
            except FileNotFoundError:
                problemes[c["email"]] = f"séquence inconnue : {c['sequence']}"
    for contact, k, etape in candidats():
        try:
            sujet, texte = rediger(cfg, contact, etape)
        except KeyError as manque:
            problemes[contact["email"]] = f"variable vide : {manque.args[0]}"
            continue
        return contact, k, sujet, texte
    return None


def a_son_tour(cfg, db, boite, maintenant):
    """Espacement aléatoire : chaque boîte a une heure de « prochain envoi »."""
    jour = maintenant.date()
    if not jour_ouvre(cfg, jour) or not cfg.debut <= maintenant.time() < cfg.fin:
        return False
    if envoyes_le(db, boite, jour) >= quota(cfg, db, boite, jour):
        return False
    if (meta(db, "pause:" + boite) or "") > maintenant.isoformat():
        return False
    prochain = meta(db, "prochain:" + boite)
    if not prochain or dt.datetime.fromisoformat(prochain).date() < jour:
        ouverture = dt.datetime.combine(jour, cfg.debut, PARIS)
        prochain = (max(ouverture, maintenant) + dt.timedelta(minutes=random.uniform(0, 30))).isoformat()
        meta(db, "prochain:" + boite, prochain)
    return dt.datetime.fromisoformat(prochain) <= maintenant


def programmer_suivant(cfg, db, boite, maintenant):
    jour = maintenant.date()
    reste = max(1, quota(cfg, db, boite, jour) - envoyes_le(db, boite, jour))
    minutes = (dt.datetime.combine(jour, cfg.fin, PARIS) - maintenant).total_seconds() / 60
    ecart = max(7, minutes / (reste + 1)) * random.uniform(0.6, 1.25)
    meta(db, "prochain:" + boite, (maintenant + dt.timedelta(minutes=ecart)).isoformat())


def construire(cfg, db, boite, contact, k, sujet, texte, maintenant):
    msg = EmailMessage()
    msg["From"] = formataddr((NOM, boite))
    msg["To"] = contact["email"]
    if k:
        anciens = db.execute("select sujet, message_id from envois where email=? order by etape",
                             (contact["email"],)).fetchall()
        sujet = "Re: " + anciens[0]["sujet"]
        msg["In-Reply-To"] = anciens[-1]["message_id"]
        msg["References"] = " ".join(a["message_id"] for a in anciens)
    msg["Subject"] = sujet
    msg["Date"] = formatdate(maintenant.timestamp(), localtime=True)
    msg["Message-ID"] = make_msgid(domain=domaine(boite))
    msg["List-Unsubscribe"] = f"<mailto:{boite}?subject=stop>"
    msg.set_content(texte)
    return msg, sujet


class Ovh:
    """Les vrais serveurs. Les tests et le mode essai les remplacent."""

    def __init__(self, cfg):
        self.cfg = cfg

    def smtp(self, boite):
        s = smtplib.SMTP_SSL(self.cfg.smtp_hote, 465, context=ssl.create_default_context(), timeout=40)
        s.login(boite["email"], boite["mdp"])
        return s

    def imap(self, boite):
        m = imaplib.IMAP4_SSL(self.cfg.imap_hote, 993, ssl_context=ssl.create_default_context(), timeout=40)
        m.login(boite["email"], boite["mdp"])
        return m


def envoyer_un(cfg, db, serveurs, boite, choix, maintenant):
    contact, k, sujet, texte = choix
    adresse = contact["email"]
    msg, sujet = construire(cfg, db, boite["email"], contact, k, sujet, texte, maintenant)
    smtp = serveurs.smtp(boite)  # si la connexion échoue, rien n'est noté : on réessaiera
    try:
        # noté AVANT l'envoi : après une coupure, on ne renvoie jamais
        db.execute("insert into envois values(?,?,?,?,?,?,?,?,?)",
                   (adresse, k, contact["sequence"], boite["email"], sujet, msg["Message-ID"], "en_cours",
                    maintenant.date().isoformat(), maintenant.strftime("%H:%M")))
        cle = (adresse, k)
        try:
            smtp.send_message(msg)
        except smtplib.SMTPRecipientsRefused:
            db.execute("update envois set statut='refuse' where email=? and etape=?", cle)
            liste_noire(db, adresse, "bounce", maintenant)
            db.execute("insert into recus(boite,de,contact,sujet,extrait,type,jour) values(?,?,?,?,?,?,?)",
                       (boite["email"], adresse, adresse, sujet, "adresse refusée à l'envoi", "bounce",
                        maintenant.date().isoformat()))
            return False
        except (smtplib.SMTPSenderRefused, smtplib.SMTPDataError):
            db.execute("delete from envois where email=? and etape=?", cle)  # refus net : rien n'est parti
            raise
        except Exception:
            db.execute("update envois set statut='incertain' where email=? and etape=?", cle)
            raise
        db.execute("update envois set statut='envoye' where email=? and etape=?", cle)
    finally:
        try:
            smtp.quit()
        except Exception:
            pass
    copier_dans_envoyes(serveurs, boite, msg)
    return True


def copier_dans_envoyes(serveurs, boite, msg):
    """Pour voir les messages partis dans le webmail. Sans gravité si ça échoue."""
    try:
        m = serveurs.imap(boite)
        m.append(dossier_special(m, "\\Sent", "Sent"), "\\Seen", imaplib.Time2Internaldate(time.time()), bytes(msg))
        m.logout()
    except Exception as e:
        print("copie dans « Envoyés » impossible :", type(e).__name__)


def dossier_special(m, drapeau, defaut):
    ok, lignes = m.list()
    for ligne in lignes or []:
        t = ligne.decode("utf-8", "replace") if isinstance(ligne, bytes) else str(ligne)
        if drapeau.lower() in t.lower():
            nom = re.search(r'\) (?:"[^"]*"|NIL) (.+)$', t)
            if nom:
                return nom.group(1).strip()
    return defaut


# ---------------------------------------------------------------- réponses et retours

def texte_du_message(msg):
    partie = msg.get_body(preferencelist=("plain", "html"))
    if partie is None:
        return ""
    try:
        t = partie.get_content()
    except Exception:
        t = (partie.get_payload(decode=True) or b"").decode("utf-8", "replace")
    if partie.get_content_type() == "text/html":
        t = re.sub(r"<blockquote.*?</blockquote>", " ", t, flags=re.S | re.I)
        t = re.sub(r"<(br|/p|/div)[^>]*>", "\n", t, flags=re.I)
        t = html.unescape(re.sub(r"<[^>]+>", " ", t))
    return t


def sans_citation(texte):
    """Garde ce que la personne a écrit, sans notre message recopié en dessous."""
    gardees = []
    for ligne in texte.replace("\r", "").split("\n"):
        t = ligne.strip()
        if re.match(r"(Le .{5,}|On .{5,}wrote|-{3,}|_{5,}|De\s?:|From\s?:|Envoyé\s?:|.*a écrit\s?:$)", t):
            break
        if t.startswith(">") or "Pour ne plus recevoir de message" in t:
            continue
        gardees.append(ligne)
    return "\n".join(gardees).strip()


def adresses_en_echec(msg):
    trouvees = []
    for partie in msg.walk():
        brut = partie.as_string() if partie.get_content_type() == "message/delivery-status" else ""
        trouvees += re.findall(r"(?:Final|Original)-Recipient:\s*rfc822;\s*<?([^\s<>]+@[^\s<>;]+)", brut, re.I)
    return [a.lower() for a in trouvees]


def traiter(cfg, db, boite, msg, maintenant):
    """Classe un message reçu : bounce, bloque, auto, stop, reponse ou autre."""
    de = parseaddr(str(msg.get("From", "")))[1].lower()
    sujet = str(msg.get("Subject", ""))[:200]
    if de in {b["email"] for b in cfg.boites} or "dmarc" in de or "report-type=\"tls" in str(msg.get("Content-Type", "")):
        return None
    corps = texte_du_message(msg)
    ecrit = sans_citation(corps)

    def noter(genre, contact, extrait=None):
        db.execute("insert into recus(boite,de,contact,sujet,extrait,type,jour) values(?,?,?,?,?,?,?)",
                   (boite, de, contact, sujet, " ".join((extrait or ecrit).split())[:300], genre,
                    maintenant.date().isoformat()))
        return genre

    local = de.split("@")[0]
    if local in ("mailer-daemon", "postmaster") or "delivery-status" in str(msg.get("Content-Type", "")):
        tout = msg.as_string()
        connus = {r[0] for r in db.execute("select distinct email from envois")}
        cibles = [a for a in adresses_en_echec(msg) if a in connus] or [a for a in connus if a in tout.lower()]
        statut = re.search(r"Status:\s*([245])\.(\d+)\.\d+", tout)
        if statut and statut.group(1) == "4":
            return None  # retard temporaire, le serveur réessaie tout seul
        refuse_pour_spam = (statut and statut.group(2) == "7") or re.search(r"\bspam\b|blacklist|reputation", tout, re.I)
        for a in cibles:
            if refuse_pour_spam:
                arreter(db, a, "bloque", maintenant)
                meta(db, "pause:" + boite, (maintenant + dt.timedelta(days=1)).isoformat())
                noter("bloque", a, "message refusé comme indésirable : boîte en pause 24 h")
            else:
                liste_noire(db, a, "bounce", maintenant)
                noter("bounce", a, "adresse qui n'existe pas")
        return ("bloque" if refuse_pour_spam else "bounce") if cibles else noter("autre", None, "retour non reconnu")

    refs = (str(msg.get("In-Reply-To", "")) + " " + str(msg.get("References", ""))).split()
    contact = None
    for ref in refs:
        r = db.execute("select email from envois where message_id=?", (ref,)).fetchone()
        contact = contact or (r and r[0])
    if not contact and db.execute("select 1 from envois where email=?", (de,)).fetchone():
        contact = de
    if not contact and domaine(de) not in PUBLICS:
        r = db.execute("select email from envois where email like ?", ("%@" + domaine(de),)).fetchone()
        contact = r and r[0]

    auto = (str(msg.get("Auto-Submitted", "no")).lower() != "no" or msg.get("X-Autoreply") or msg.get("X-Autorespond")
            or str(msg.get("Precedence", "")).lower() == "auto_reply" or ABSENCE.search(sujet))
    if auto:
        if contact:
            meta(db, "report:" + contact, (maintenant.date() + dt.timedelta(7)).isoformat())
        return noter("auto", contact)

    a_dire = ecrit[:800] + "\n" + re.sub(r"^\s*((re|tr|fwd?)\s*:\s*)+.*", "", sujet, flags=re.I)
    if any(p.search(a_dire) for p in REFUS):
        for a in {contact, de} - {None, ""}:
            liste_noire(db, a, "stop", maintenant, cabinet=True)
            db.execute("delete from appels where email=?", (a,))
        return noter("stop", contact or de)
    if contact:
        arreter(db, contact, "reponse", maintenant)
        db.execute("insert or replace into appels values(?,?,?,?,0)",
                   (contact, de, " ".join(ecrit.split())[:300], maintenant.date().isoformat()))
        return noter("reponse", contact)
    return noter("autre", None)


def relever(cfg, db, serveurs, boite, maintenant):
    """Lit les nouveaux messages sans les marquer comme lus. Renvoie les genres trouvés."""
    m = serveurs.imap(boite)
    genres = []
    try:
        dossiers = ["INBOX"]
        spam = dossier_special(m, "\\Junk", "")
        if spam:
            dossiers.append(spam)
        for dossier in dossiers:
            ok, _ = m.select(dossier, readonly=True)
            if ok != "OK":
                raise RuntimeError("dossier illisible : " + dossier)
            validite = str((m.response("UIDVALIDITY")[1] or [b""])[0])
            r = db.execute("select validite, uid from releve where boite=? and dossier=?",
                           (boite["email"], dossier)).fetchone()
            dernier = r["uid"] if r and r["validite"] == validite else 0
            ok, data = m.uid("search", None, f"UID {dernier + 1}:*")
            for uid in (int(u) for u in (data[0] or b"").split()):
                if uid <= dernier:
                    continue
                ok, morceaux = m.uid("fetch", str(uid), "(BODY.PEEK[]<0.300000>)")
                brut = next((x[1] for x in morceaux if isinstance(x, tuple)), None)
                if brut is None:
                    raise RuntimeError("message illisible")
                genre = traiter(cfg, db, boite["email"],
                                email.message_from_bytes(brut, policy=email.policy.default), maintenant)
                genres.append(genre)
                db.execute("insert or replace into releve values(?,?,?,?)", (boite["email"], dossier, validite, uid))
    finally:
        try:
            m.logout()
        except Exception:
            pass
    return genres


# ---------------------------------------------------------------- résumé et alertes

def prevenir(cfg, serveurs, sujet, texte):
    print(f"[message] {sujet}\n{texte}")
    parti = False
    if cfg.discord.startswith("https://discord.com/api/webhooks/"):
        try:
            requete = urllib.request.Request(cfg.discord, method="POST", headers={
                "content-type": "application/json", "user-agent": "prospection"}, data=json.dumps(
                {"content": (sujet + "\n" + texte)[:1900], "allowed_mentions": {"parse": []}}).encode())
            urllib.request.urlopen(requete, timeout=10)
            parti = True
        except Exception as e:
            print("Discord injoignable :", type(e).__name__)
    if cfg.resume_a:
        for boite in cfg.boites:
            try:
                msg = EmailMessage()
                msg["From"] = formataddr(("Prospection EasyPhysio", boite["email"]))
                msg["To"] = cfg.resume_a
                msg["Subject"] = sujet
                msg["Date"] = formatdate(localtime=True)
                msg["Message-ID"] = make_msgid(domain=domaine(boite["email"]))
                msg.set_content(texte)
                s = serveurs.smtp(boite)
                s.send_message(msg)
                s.quit()
                return True
            except Exception as e:
                print("e-mail de résumé impossible depuis", boite["email"], type(e).__name__)
    return parti


def alerte(cfg, db, serveurs, cle, texte, maintenant):
    """Une alerte par problème et par jour, pas plus."""
    if meta(db, "alerte:" + cle) != maintenant.date().isoformat():
        if prevenir(cfg, serveurs, "⚠️ Prospection : un problème", texte):
            meta(db, "alerte:" + cle, maintenant.date().isoformat())


def ligne_recue(r):
    return f"- {r['de']} (boîte {r['boite']}) : {r['extrait'] or r['sujet']}"


def telephone(*textes):
    """Premier numéro français trouvé (dans la réponse, sinon dans la liste de contacts)."""
    for t in textes:
        m = re.search(r"(?<!\d)(?:\+33[ .-]?|0)[1-9](?:[ .-]?\d\d){4}(?!\d)", t or "")
        if m:
            return m.group(0)
    return ""


def liste_appels(db, contacts):
    """Les kinés qui ont répondu et pas encore rappelés."""
    lignes = []
    for r in db.execute("select * from appels where fait=0 order by jour, rowid"):
        c = contacts.get(r["email"], {})
        qui = " ".join(x for x in (c.get("prenom"), c.get("nom")) if x) or r["de"]
        lieu = ", ".join(x for x in (c.get("cabinet"), c.get("ville")) if x)
        tel = telephone(r["extrait"], c.get("telephone")) or "numéro inconnu : lui répondre par e-mail"
        lignes += [f"- {qui} ({lieu}) : {tel}", f"  {r['de']}, le {r['jour']} : « {r['extrait'][:160]} »"]
    return lignes


def texte_resume(cfg, db, contacts, maintenant, problemes):
    jour = maintenant.date()
    lignes = [f"Résumé du {jour.strftime('%d/%m/%Y')}", ""]
    total = 0
    for b in cfg.boites:
        n = envoyes_le(db, b["email"], jour)
        total += n
        lignes.append(f"{b['email']} : {n} envoyés (maximum du jour : {quota(cfg, db, b['email'], jour)})")
    lignes.append(f"Total envoyé aujourd'hui : {total}")
    appels = liste_appels(db, contacts)
    lignes += ["", f"À RAPPELER (sous 24 h) : {len(appels) // 2}"] + appels
    if appels:
        lignes.append("Une fois appelé : python3 envoyeur.py fait adresse@exemple.fr")
    for titre, genre in (("Nouvelles réponses", "reponse"), ("Stops (liste noire)", "stop"),
                         ("Adresses en erreur (retirées)", "bounce"), ("Refusés comme indésirables", "bloque"),
                         ("Autres messages à regarder", "autre"), ("Réponses automatiques", "auto")):
        trouves = db.execute("select * from recus where type=? and resume=0", (genre,)).fetchall()
        lignes += ["", f"{titre} : {len(trouves)}"] + [ligne_recue(r) for r in trouves[:25]]
    incertains = db.execute("select email from envois where statut in ('incertain','en_cours') and jour=?",
                            (jour.isoformat(),)).fetchall()
    if incertains:
        lignes += ["", "Envois non confirmés (non renvoyés) : " + ", ".join(r[0] for r in incertains)]
    reste = sum(1 for _ in nouveaux(db, contacts))
    par_jour = sum(quota(cfg, db, b["email"], jour) for b in cfg.boites) or 1
    lignes += ["", f"Contacts jamais écrits qui restent : {reste}"]
    if reste < par_jour:
        lignes.append("→ La liste est presque vide : ajouter des contacts dans data/contacts.csv.")
    if problemes:
        lignes += ["", f"Contacts sautés : {len(problemes)}"]
        lignes += [f"- {a} : {r}" for a, r in list(problemes.items())[:15]]
    return "\n".join(lignes)


def resume_du_soir(cfg, db, serveurs, contacts, maintenant, problemes):
    jour = maintenant.date().isoformat()
    if (maintenant.time() < dt.time(18, 15) or not jour_ouvre(cfg, maintenant.date())
            or meta(db, "resume") == jour):
        return
    if prevenir(cfg, serveurs, f"Prospection : résumé du {maintenant:%d/%m}",
                texte_resume(cfg, db, contacts, maintenant, problemes)):
        meta(db, "resume", jour)
        db.execute("update recus set resume=1")


# ---------------------------------------------------------------- un tour (lancé toutes les 5 minutes)

def tour(cfg, db, serveurs, maintenant, pause=lambda: time.sleep(random.uniform(20, 90))):
    charger_exclus(cfg, db, maintenant)
    problemes = {}
    contacts = {}
    if cfg.contacts.exists():
        bons, rejets = lire_contacts(cfg.contacts, essai=getattr(serveurs, "essai", False))
        contacts = {c["email"]: c for c in bons}
        problemes.update(dict(rejets))
    releves_ok = []
    for boite in cfg.boites:
        try:
            genres = relever(cfg, db, serveurs, boite, maintenant)
            releves_ok.append(boite)
            if "reponse" in genres:  # on prévient tout de suite, pas seulement le soir
                nouvelles = db.execute("select * from recus where type='reponse' and boite=? order by rowid desc limit ?",
                                       (boite["email"], genres.count("reponse"))).fetchall()
                texte = [ligne_recue(r) for r in nouvelles] + ["", "À rappeler :"] + liste_appels(db, contacts)
                prevenir(cfg, serveurs, "✅ Un kiné a répondu", "\n".join(texte))
        except Exception as e:
            alerte(cfg, db, serveurs, "imap:" + boite["email"],
                   f"Impossible de lire {boite['email']} ({type(e).__name__}). Elle n'envoie rien tant que ça dure.",
                   maintenant)
    # trop d'adresses fausses = mauvaise liste : on arrête avant d'abîmer la réputation
    semaine = (maintenant.date() - dt.timedelta(7)).isoformat()
    envois = db.execute("select count(*) from envois where jour>?", (semaine,)).fetchone()[0]
    rates = db.execute("select count(*) from recus where type in ('bounce','bloque') and jour>?", (semaine,)).fetchone()[0]
    if rates >= 5 and rates > envois * 0.08:
        alerte(cfg, db, serveurs, "bounces",
               f"{rates} adresses en erreur pour {envois} envois en 7 jours. Envois suspendus : vérifier la liste.",
               maintenant)
    else:
        premier = True
        for boite in releves_ok:
            if not a_son_tour(cfg, db, boite["email"], maintenant):
                continue
            choix = choisir(cfg, db, contacts, boite["email"], maintenant.date(), problemes)
            if not choix:
                continue
            if not premier:
                pause()
            premier = False
            try:
                envoyer_un(cfg, db, serveurs, boite, choix, maintenant)
                programmer_suivant(cfg, db, boite["email"], maintenant)
            except Exception as e:
                meta(db, "pause:" + boite["email"], (maintenant + dt.timedelta(hours=6)).isoformat())
                alerte(cfg, db, serveurs, "smtp:" + boite["email"],
                       f"Envoi impossible depuis {boite['email']} ({type(e).__name__}). Boîte en pause 6 h.",
                       maintenant)
    resume_du_soir(cfg, db, serveurs, contacts, maintenant, problemes)


# ---------------------------------------------------------------- mode essai : rien ne sort de la machine

class Essai:
    essai = True

    def __init__(self):
        self.partis = []

    def smtp(self, boite):
        essai = self

        class S:
            def send_message(self, msg):
                essai.partis.append(msg)

            def quit(self):
                pass
        return S()

    def imap(self, boite):
        class M:
            def list(self):
                return "OK", []

            def select(self, *a, **k):
                return "OK", [b"0"]

            def response(self, nom):
                return nom, [b"1"]

            def uid(self, *a):
                return "OK", [b""]

            def append(self, *a):
                pass

            def logout(self):
                pass
        return M()


def simuler(cfg, jours, maintenant, fichier=None, base_reelle=None):
    """Déroule les prochains jours ouvrés sur une copie de la base. Renvoie les messages qui partiraient."""
    db = ouvrir_base(":memory:")
    if base_reelle and Path(base_reelle).exists():
        source = sqlite3.connect(base_reelle)
        source.backup(db)
        source.close()
    cfg.boites = cfg.boites or [{"email": f"essai{i}@easy-physio.fr", "mdp": ""} for i in (1, 2)]
    cfg.resume_a, cfg.discord = "", ""
    if fichier:
        cfg.contacts = Path(fichier)
    serveurs, jour, faits = Essai(), maintenant.date(), 0
    import contextlib
    import io
    with contextlib.redirect_stdout(io.StringIO()):
        while faits < jours:
            if jour_ouvre(cfg, jour):
                t = dt.datetime.combine(jour, cfg.debut, PARIS)
                while t.time() < cfg.fin:
                    tour(cfg, db, serveurs, t, pause=lambda: None)
                    t += dt.timedelta(minutes=5)
                faits += 1
            jour += dt.timedelta(1)
    return serveurs.partis, db


def commande_essai(cfg, args, maintenant):
    contacts = Path(args.contacts) if args.contacts else (
        cfg.contacts if cfg.contacts.exists() else cfg.racine / "contacts.exemple.csv")
    bons, rejets = lire_contacts(contacts, essai=True)
    print(f"MODE ESSAI : rien n'est envoyé. Liste : {contacts} ({len(bons)} contacts valables, {len(rejets)} rejetés)")
    for a, r in rejets[:20]:
        print(f"  rejeté : {a} ({r})")
    partis, db = simuler(cfg, args.jours, maintenant, contacts, cfg.data / "etat.sqlite")
    print(f"\nCalendrier des {args.jours} prochains jours d'envoi ({len(partis)} messages) :")
    for r in db.execute("""select jour, boite, count(*) n, sum(etape>0) relances, min(heure) a, max(heure) b
                           from envois where statut='envoye' and jour>=? group by jour, boite order by jour, boite""",
                        (maintenant.date().isoformat(),)):
        print(f"  {r['jour']}  {r['boite']:32} {r['n']:3} messages (dont {r['relances']} relances), {r['a']} à {r['b']}")
    montres = set()
    for m in partis:
        etape = len(str(m.get("References", "")).split())
        if etape not in montres:
            montres.add(etape)
            print(f"\n----- Exemple, message n°{etape + 1} -----\nDe : {m['From']}\nÀ : {m['To']}\n"
                  f"Objet : {m['Subject']}\n\n{m.get_content()}")


# ---------------------------------------------------------------- ligne de commande

def verrou(cfg):
    """Jamais deux programmes en même temps (Linux)."""
    import fcntl
    cfg.data.mkdir(parents=True, exist_ok=True)
    f = open(cfg.data / ".verrou", "w")
    try:
        fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        sys.exit(0)
    return f


def verifier(cfg, serveurs):
    bon = bool(cfg.boites)
    if not cfg.boites:
        print("✗ aucune boîte dans le fichier .env")
    for b in cfg.boites:
        for nom, ouvrir in (("envoi (SMTP)", serveurs.smtp), ("lecture (IMAP)", serveurs.imap)):
            try:
                if not b["mdp"]:
                    raise ValueError("mot de passe vide")
                c = ouvrir(b)
                c.quit() if hasattr(c, "quit") else c.logout()
                print(f"✓ {b['email']} : {nom}")
            except Exception as e:
                bon = False
                print(f"✗ {b['email']} : {nom} impossible ({type(e).__name__})")
    if not cfg.resume_a:
        bon = False
        print("✗ RESUME_A est vide : où envoyer le résumé du soir ?")
    return bon


def main():
    p = argparse.ArgumentParser(description="Envoi de prospection EasyPhysio")
    sous = p.add_subparsers(dest="commande", required=True)
    e = sous.add_parser("essai", help="montre ce qui partirait, sans rien envoyer")
    e.add_argument("--jours", type=int, default=12)
    e.add_argument("--contacts")
    for nom, aide in (("tour", "un passage (lancé par le serveur)"), ("verifier", "teste les boîtes, n'envoie rien"),
                      ("lancer", "active les envois"), ("arreter", "coupe les envois"), ("etat", "où on en est"),
                      ("resume", "affiche le résumé"), ("appels", "les kinés à rappeler")):
        sous.add_parser(nom, help=aide)
    sous.add_parser("test", help="envoie UN vrai message d'essai à une adresse").add_argument("adresse")
    sous.add_parser("fait", help="ce kiné a été rappelé").add_argument("adresse")
    sous.add_parser("stop", help="liste noire (refus reçu par téléphone, etc.)").add_argument("adresse")
    args = p.parse_args()

    cfg = Reglages()
    maintenant = dt.datetime.now(PARIS)
    actif = cfg.data / "ACTIF"
    if args.commande == "essai":
        return commande_essai(cfg, args, maintenant)
    if args.commande == "tour" and not actif.exists():
        return
    if args.commande == "arreter":
        actif.unlink(missing_ok=True)
        return print("Envois coupés. Les réponses ne sont plus relevées.")

    serveurs = Ovh(cfg)
    if args.commande == "verifier":
        sys.exit(0 if verifier(cfg, serveurs) else 1)
    cle = verrou(cfg)  # gardé ouvert jusqu'à la fin
    db = ouvrir_base(str(cfg.data / "etat.sqlite"))
    if args.commande == "tour":
        tour(cfg, db, serveurs, maintenant)
    elif args.commande == "lancer":
        if not verifier(cfg, serveurs):
            sys.exit("Pas lancé : corrige les lignes marquées ✗.")
        if not cfg.contacts.exists() or not lire_contacts(cfg.contacts)[0]:
            sys.exit("Pas lancé : data/contacts.csv est absent ou ne contient aucun vrai contact.")
        actif.write_text(maintenant.isoformat() + "\n")
        print("Lancé. Les envois partent aux heures ouvrées.")
    elif args.commande == "test":
        s = serveurs.smtp(cfg.boites[0])
        contact = {"email": args.adresse, "prenom": "Philippe", "cabinet": "Cabinet test", "ville": "Paris",
                   "sequence": "kine-sport"}
        sujet, texte = rediger(cfg, contact, lire_sequence(cfg, "kine-sport")[0])
        s.send_message(construire(cfg, db, cfg.boites[0]["email"], contact, 0, sujet, texte, maintenant)[0])
        s.quit()
        print("Message d'essai envoyé à", args.adresse)
    elif args.commande == "fait":
        n = db.execute("update appels set fait=1 where email=? or de=?", (args.adresse.lower(),) * 2).rowcount
        print("Noté." if n else "Aucun appel en attente pour cette adresse.")
    elif args.commande == "appels":
        bons = lire_contacts(cfg.contacts)[0] if cfg.contacts.exists() else []
        print("\n".join(liste_appels(db, {c["email"]: c for c in bons})) or "Personne à rappeler.")
    elif args.commande == "stop":
        liste_noire(db, args.adresse.lower(), "manuel", maintenant, cabinet=True)
        print(args.adresse, "ne sera plus jamais contacté.")
    else:
        bons, rejets = lire_contacts(cfg.contacts) if cfg.contacts.exists() else ([], [])
        print("Envois :", "ACTIFS" if actif.exists() else "coupés")
        print(texte_resume(cfg, db, {c["email"]: c for c in bons}, maintenant, dict(rejets)))


if __name__ == "__main__":
    main()
