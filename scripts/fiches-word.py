# Fabrique la version Word (modifiable) de la fiche de bilan des guides :
# public/telechargements/<fichier>.docx, mêmes rubriques que le PDF
# (scripts/fiches-imprimables.mjs). Aucun test ni conseil de soin.
# Usage : python -X utf8 scripts/fiches-word.py   (bibliothèque standard seule)
import os, zipfile
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "telechargements")
BLUE, GREY, LINE = "1D4ED8", "475569", "CBD5E1"

FORMS = {
    "fiche-bilan-kine-vierge": {
        "lang": "fr-FR", "size": (11906, 16838),
        "p1": "Bilan-diagnostic kinésithérapique", "p2": "Suivi et fin de traitement",
        "ids": [["Patient", "Né(e) le", "Date du bilan"], ["Prescripteur", "Ordonnance du", "Kiné"]],
        "first": [("Motif et histoire", "", 1300), ("Déficiences", "Déformations, amplitudes, force musculaire, sensibilité, douleur", 2500),
                  ("Incapacités fonctionnelles", "Gestes de la vie courante et de la vie professionnelle", 1700),
                  ("Diagnostic kinésithérapique", "", 1100), ("Objectif initial", "", 900),
                  ("Protocole thérapeutique", "Choix des actes et des techniques", 1500)],
        "plan": [["Nombre de séances", "Rythme"], ["Lieu", "Individuel / groupe"]],
        "ids2": [["Patient", "Date", "Séances faites"]],
        "second": [("Événements", "Ce qui a fait modifier ou interrompre le traitement", 1900),
                   ("Résultats par rapport à l'objectif initial", "Anatomiques et fonctionnels", 2700),
                   ("Conseils donnés au patient", "", 1900),
                   ("Suite proposée", "Poursuite du traitement, exercices d'entretien et de prévention", 1900)],
        "end": [["Prolongation : motifs", "Nombre de séances"], ["Envoyé au médecin prescripteur le", "Signature"]],
        "src": "Rubriques : NGAP, version du 16/11/2026, titre XIV. Fiche gratuite, easyphysio.fr",
    },
    "blank-physiotherapy-assessment-form": {
        "lang": "en-GB", "size": (11906, 16838),
        "p1": "Physiotherapy assessment", "p2": "Progress and discharge",
        "ids": [["Patient", "Date of birth", "Date and time"], ["Referred by", "Consent given", "Physio"]],
        "first": [("Reason for visit and history", "", 1300), ("Findings", "Range of movement, strength, sensation, pain, tests done", 2500),
                  ("Function", "Daily activities, work, sport: what the patient can and can't do", 1700),
                  ("Clinical impression and reasoning", "", 1100), ("Goals agreed", "", 900),
                  ("Treatment plan", "Techniques, exercises, advice", 1500)],
        "plan": [["Sessions", "Frequency"], ["Place", "One-to-one / group"]],
        "ids2": [["Patient", "Date and time", "Sessions done"]],
        "second": [("Changes", "What led to changing or stopping treatment", 1900),
                   ("Results against the goals", "Findings and function", 2700),
                   ("Advice given", "", 1900), ("Next steps", "More treatment, home exercises, referral", 1900)],
        "end": [["More sessions: reason", "How many"], ["Name (printed)", "Signature and date"]],
        "src": "Free form, easyphysio.fr",
    },
}


def run(text, size=20, color=None, bold=False):
    rpr = ("<w:b/>" if bold else "") + (f'<w:color w:val="{color}"/>' if color else "") + f'<w:sz w:val="{size}"/>'
    return f'<w:r><w:rPr>{rpr}</w:rPr><w:t xml:space="preserve">{escape(text)}</w:t></w:r>'


def par(inner="", style="", after=0):
    st = f'<w:pStyle w:val="{style}"/>' if style else ""
    return f'<w:p><w:pPr>{st}<w:spacing w:before="0" w:after="{after}"/></w:pPr>{inner}</w:p>'


def table(rows, width, height=None):
    """rows : liste de lignes, chaque ligne est une liste de cellules (XML)."""
    n = len(rows[0])
    w = width // n
    edge = "".join(f'<w:{s} w:val="single" w:sz="4" w:space="0" w:color="{LINE}"/>' for s in ("top", "left", "bottom", "right", "insideH", "insideV"))
    out = (f'<w:tbl><w:tblPr><w:tblW w:w="{w * n}" w:type="dxa"/><w:tblBorders>{edge}</w:tblBorders><w:tblLayout w:type="fixed"/>'
           '<w:tblCellMar><w:top w:w="70" w:type="dxa"/><w:left w:w="120" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr>'
           "<w:tblGrid>" + f'<w:gridCol w:w="{w}"/>' * n + "</w:tblGrid>")
    for r in rows:
        h = f'<w:trPr><w:cantSplit/><w:trHeight w:val="{height}" w:hRule="atLeast"/></w:trPr>' if height else ""
        out += f"<w:tr>{h}" + "".join(f'<w:tc><w:tcPr><w:tcW w:w="{w}" w:type="dxa"/></w:tcPr>{c}</w:tc>' for c in r) + "</w:tr>"
    return out + "</w:tbl>" + par(run("", 8), after=40)


def build(f):
    w = f["size"][0] - 2 * 850
    colon = " : " if f["lang"].startswith("fr") else ": "
    flds = lambda rows: table([[par(run(c + colon, 18, None, True)) for c in r] for r in rows], w)
    box = lambda b: table([[par(run(b[0], 22, BLUE, True), "Heading2") + (par(run(b[1], 17, GREY)) if b[1] else "") + par()]], w, b[2])
    title = lambda t: par(run(t, 38, BLUE, True), "Heading1", 140)
    body = title(f["p1"]) + flds(f["ids"]) + "".join(map(box, f["first"])) + flds(f["plan"])
    body += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' + title(f["p2"]) + flds(f["ids2"]) + "".join(map(box, f["second"])) + flds(f["end"])
    return (f'<w:body>{body}<w:sectPr><w:footerReference w:type="default" r:id="rId2"/><w:pgSz w:w="{f["size"][0]}" w:h="{f["size"][1]}"/>'
            '<w:pgMar w:top="700" w:right="850" w:bottom="700" w:left="850" w:header="400" w:footer="350" w:gutter="0"/></w:sectPr></w:body>')


NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
CT = "application/vnd.openxmlformats-officedocument.wordprocessingml"

for name, f in FORMS.items():
    heading = lambda i: (f'<w:style w:type="paragraph" w:styleId="Heading{i}"><w:name w:val="heading {i}"/><w:basedOn w:val="Normal"/><w:pPr><w:outlineLvl w:val="{i - 1}"/></w:pPr></w:style>')
    files = {
        "[Content_Types].xml": f'{HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="{CT}.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="{CT}.styles+xml"/><Override PartName="/word/footer1.xml" ContentType="{CT}.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>',
        "_rels/.rels": f'{HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="{REL}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
        "docProps/core.xml": f'{HEAD}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>{escape(f["p1"])}</dc:title><dc:creator>EasyPhysio</dc:creator></cp:coreProperties>',
        "word/_rels/document.xml.rels": f'{HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="{REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="{REL}/footer" Target="footer1.xml"/></Relationships>',
        "word/styles.xml": f'{HEAD}<w:styles {NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="20"/><w:lang w:val="{f["lang"]}"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>{heading(1)}{heading(2)}</w:styles>',
        "word/footer1.xml": f'{HEAD}<w:ftr {NS}>{par(run(f["src"], 16, "64748B"))}</w:ftr>',
        "word/document.xml": f"{HEAD}<w:document {NS}>{build(f)}</w:document>",
    }
    with zipfile.ZipFile(os.path.join(OUT, name + ".docx"), "w", zipfile.ZIP_DEFLATED) as z:
        for path, xml in files.items():
            z.writestr(zipfile.ZipInfo(path, (2026, 12, 23, 0, 0, 0)), xml.encode("utf-8"), zipfile.ZIP_DEFLATED)
    print(name)
