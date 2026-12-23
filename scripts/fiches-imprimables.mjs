// Fabrique les fiches PDF gratuites des guides (public/telechargements/) et
// leurs aperçus (public/guide-visuels/). Fiches vierges : aucun conseil de soin.
// Usage : node scripts/fiches-imprimables.mjs   (Chrome installé)
// Les PDF anglais existent aussi au format US Letter (<fichier>-us-letter.pdf) ;
// « --letter » ne fabrique que ceux-là. Version Word du bilan : scripts/fiches-word.py.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

/** Guide qui propose chaque fiche (lib/content/guides.ts). */
const SLUG = { douleur: "carnet-douleur-imprimer-pdf", suivi: "tableau-suivi-exercices-imprimer-pdf", bilan: "fiche-bilan-kine-pdf" };

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,Helvetica,sans-serif;color:#0f172a;font-size:10.5pt;-webkit-print-color-adjust:exact}
.page{position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.page:last-child{break-after:auto}
h1{color:#1d4ed8;font-size:21pt;line-height:1.1}
.ids{display:flex;gap:7mm;margin-top:6mm}
.f{display:flex;align-items:flex-end;gap:2mm;flex:1;font-weight:700;white-space:nowrap;min-height:6mm}
.f i{flex:1;border-bottom:1px solid #475569}
.note{margin-top:3.5mm;color:#334155;font-size:10pt;line-height:1.4}
table{border-collapse:collapse;width:100%;margin-top:4mm;table-layout:fixed}
th{font-size:9pt;text-align:center;color:#1e3a8a;background:#eff6ff;border:1px solid #cbd5e1;padding:1.8mm 1mm;line-height:1.2}
td{border:1px solid #cbd5e1;text-align:center;font-weight:700;font-size:9.5pt}
.scale{display:flex;align-items:center;gap:3mm;margin-top:4.5mm;font-size:9.5pt;color:#334155}
.scale b{display:flex;flex:1}
.scale b span{flex:1;text-align:center;border:1px solid #2563eb;border-left:0;padding:1.4mm 0;color:#1d4ed8}
.scale b span:first-child{border-left:1px solid #2563eb;border-radius:2mm 0 0 2mm}
.scale b span:last-child{border-radius:0 2mm 2mm 0}
.end{margin-top:auto;padding-top:3mm}
.end .f{margin-top:3.5mm}
.src{margin-top:3.5mm;text-align:right;color:#64748b;font-size:8.5pt}
h2{font-size:11.5pt;color:#1d4ed8}
.box{border:1px solid #cbd5e1;border-radius:2.5mm;padding:3mm 4mm;margin-top:3mm;display:flex;flex-direction:column}
.box p{color:#475569;font-size:9pt;margin-top:.8mm;line-height:1.3}
.two{display:flex;gap:4mm}.two .box{flex:1}
.lines{flex:1 1 0;min-height:0;overflow:hidden}
.lines i{display:block;height:7.4mm;border-bottom:1px solid #cbd5e1}
`;

const T = {
  fr: {
    free: "Fiche gratuite, easyphysio.fr",
    pain: {
      file: "carnet-douleur-imprimer", title: "Mon carnet de douleur", ids: ["Prénom", "Zone douloureuse", "Semaines du"],
      lo: "0 = aucune douleur", hi: "10 = la pire imaginable",
      cols: ["Date", "Matin<br>0 à 10", "Soir<br>0 à 10", "Ce que je faisais quand j'ai eu mal", "Ce qui m'a soulagé", "Exercices<br>faits"],
      note: "Écrivez la note sur le moment. Un jour oublié reste vide : c'est plus utile qu'une note inventée après coup.",
      end: ["Ce que je veux demander au prochain rendez-vous", "Une douleur nouvelle ou qui m'inquiète : j'appelle le"],
    },
    log: {
      file: "suivi-exercices-imprimer", title: "Mes exercices, jour par jour", ids: ["Prénom", "Je commence le", "Prochain rendez-vous"],
      ex: "Exercice", dose: "Dose", week: "Semaine", days: ["L", "M", "M", "J", "V", "S", "D"], pain: "Douleur après la séance, de 0 à 10",
      note: "Cochez juste après l'exercice. Une case vide n'est pas une faute : elle aide votre kiné à ajuster.",
      end: ["Ce qui m'a empêché ou gêné", "Le téléphone de mon kiné"],
    },
    bdk: {
      file: "fiche-bilan-kine-vierge",
      p1: "Bilan-diagnostic kinésithérapique", p2: "Suivi et fin de traitement",
      ids: [["Patient", "Né(e) le", "Date du bilan"], ["Prescripteur", "Ordonnance du", "Kiné"]],
      motif: ["Motif et histoire", ""],
      def: ["Déficiences", "Déformations, amplitudes, force musculaire, sensibilité, douleur"],
      inc: ["Incapacités fonctionnelles", "Gestes de la vie courante et de la vie professionnelle"],
      diag: ["Diagnostic kinésithérapique", ""], goal: ["Objectif initial", ""],
      plan: ["Protocole thérapeutique", "Choix des actes et des techniques"],
      planIds: ["Nombre de séances", "Rythme", "Lieu", "Individuel / groupe"],
      ids2: ["Patient", "Date", "Séances faites"],
      after: [["Événements", "Ce qui a fait modifier ou interrompre le traitement", 1], ["Résultats par rapport à l'objectif initial", "Anatomiques et fonctionnels", 1.6], ["Conseils donnés au patient", "", 1], ["Suite proposée", "Poursuite du traitement, exercices d'entretien et de prévention", 1]],
      ext: ["Prolongation : motifs", "Nombre de séances"],
      sign: ["Envoyé au médecin prescripteur le", "Signature"],
      src: "Rubriques : NGAP, version du 16/11/2026, titre XIV. Fiche gratuite, easyphysio.fr",
    },
  },
  en: {
    free: "Free sheet, easyphysio.fr",
    pain: {
      file: "printable-pain-diary", title: "My pain diary", ids: ["Name", "Painful area", "Weeks starting"],
      lo: "0 = no pain", hi: "10 = worst imaginable",
      cols: ["Date", "Morning<br>0 to 10", "Evening<br>0 to 10", "What I was doing when it hurt", "What eased it", "Exercises<br>done"],
      note: "Write the score at the time. Leave a missed day empty: that is more useful than a score made up later.",
      end: ["What I want to ask at my next appointment", "New or worrying pain: I call"],
    },
    log: {
      file: "printable-exercise-log", title: "My exercises, day by day", ids: ["Name", "Start date", "Next appointment"],
      ex: "Exercise", dose: "Dose", week: "Week", days: ["M", "T", "W", "T", "F", "S", "S"], pain: "Pain after the session, 0 to 10",
      note: "Tick right after the exercise. An empty box is not a failure: it helps your physio adjust.",
      end: ["What stopped me or got in the way", "My physio's phone number"],
    },
    bdk: {
      file: "blank-physiotherapy-assessment-form",
      p1: "Physiotherapy assessment", p2: "Progress and discharge",
      ids: [["Patient", "Date of birth", "Date and time"], ["Referred by", "Consent given", "Physio"]],
      motif: ["Reason for visit and history", ""],
      def: ["Findings", "Range of movement, strength, sensation, pain, tests done"],
      inc: ["Function", "Daily activities, work, sport: what the patient can and can't do"],
      diag: ["Clinical impression and reasoning", ""], goal: ["Goals agreed", ""],
      plan: ["Treatment plan", "Techniques, exercises, advice"],
      planIds: ["Sessions", "Frequency", "Place", "One-to-one / group"],
      ids2: ["Patient", "Date and time", "Sessions done"],
      after: [["Changes", "What led to changing or stopping treatment", 1], ["Results against the goals", "Findings and function", 1.6], ["Advice given", "", 1], ["Next steps", "More treatment, home exercises, referral", 1]],
      ext: ["More sessions: reason", "How many"],
      sign: ["Name (printed)", "Signature and date"],
      src: "Free form, easyphysio.fr",
    },
  },
};

const field = (l) => `<div class="f">${l}<i></i></div>`;
const ids = (a) => `<div class="ids">${a.map(field).join("")}</div>`;
const page = (w, h, inner) => `<section class="page" style="width:${w}mm;height:${h}mm;padding:13mm 13mm 9mm">${inner}</section>`;
const box = ([t, hint], flex = 1) => `<div class="box" style="flex:${flex}"><h2>${t}</h2>${hint ? `<p>${hint}</p>` : ""}<div class="lines">${"<i></i>".repeat(12)}</div></div>`;

const LETTER = [215.9, 279.2];

function pain(t, free, [w, h] = [210, 296.8], row = 13.6) {
  const widths = [11, 10, 10, 34, 23, 12];
  return page(w, h, `<h1>${t.title}</h1>${ids(t.ids)}
    <div class="scale"><span>${t.lo}</span><b>${Array.from({ length: 11 }, (_, i) => `<span>${i}</span>`).join("")}</b><span>${t.hi}</span></div>
    <p class="note">${t.note}</p>
    <table><colgroup>${widths.map((w) => `<col style="width:${w}%">`).join("")}</colgroup><tr>${t.cols.map((c) => `<th>${c}</th>`).join("")}</tr>
    ${`<tr style="height:${row}mm">${"<td></td>".repeat(6)}</tr>`.repeat(14)}</table>
    <div class="end">${t.end.map(field).join("")}<p class="src">${free}</p></div>`);
}

function log(t, free, [w, h] = [297, 209.8]) {
  const weeks = [1, 2, 3, 4];
  const sep = (i) => (i % 7 === 0 ? "border-left:2px solid #2563eb" : "");
  const cells = Array.from({ length: 28 }, (_, i) => `<td style="${sep(i)}"></td>`).join("");
  return page(w, h, `<h1>${t.title}</h1>${ids(t.ids)}<p class="note">${t.note}</p>
    <table><colgroup><col style="width:21%"><col style="width:11%">${'<col style="width:2.4286%">'.repeat(28)}</colgroup>
    <tr><th rowspan="2">${t.ex}</th><th rowspan="2">${t.dose}</th>${weeks.map((n) => `<th colspan="7" style="${sep(0)}">${t.week} ${n}</th>`).join("")}</tr>
    <tr>${Array.from({ length: 28 }, (_, i) => `<th style="padding:1mm 0;${sep(i)}">${t.days[i % 7]}</th>`).join("")}</tr>
    ${`<tr style="height:14.6mm"><td></td><td></td>${cells}</tr>`.repeat(7)}
    <tr style="height:14.6mm"><td colspan="2" style="text-align:left;padding:0 2mm;background:#eff6ff;color:#1e3a8a">${t.pain}</td>${cells}</tr></table>
    <div class="end"><div class="ids" style="margin:0"><div class="f" style="flex:2">${t.end[0]}<i></i></div>${field(t.end[1])}</div><p class="src">${free}</p></div>`);
}

function bdk(t, [w, h] = [210, 296.8]) {
  return page(w, h, `<h1>${t.p1}</h1>${t.ids.map(ids).join("")}
      <div style="flex:1;display:flex;flex-direction:column;margin-top:2mm">
      ${box(t.motif, 1)}${box(t.def, 1.7)}${box(t.inc, 1.3)}
      <div class="two" style="flex:1.1">${box(t.diag)}${box(t.goal)}</div>
      <div class="box" style="flex:1.5"><h2>${t.plan[0]}</h2><p>${t.plan[1]}</p><div class="lines">${"<i></i>".repeat(12)}</div><div class="ids" style="margin-top:2.5mm;gap:4mm;font-size:9pt">${t.planIds.map(field).join("")}</div></div></div>
      <p class="src">${t.src} · 1/2</p>`) +
    page(w, h, `<h1>${t.p2}</h1>${ids(t.ids2)}
      <div style="flex:1;display:flex;flex-direction:column;margin-top:2mm">${t.after.map(([a, b, f]) => box([a, b], f)).join("")}</div>
      <div class="ids"><div class="f" style="flex:2">${t.ext[0]}<i></i></div>${field(t.ext[1])}</div>${ids(t.sign)}
      <p class="src">${t.src} · 2/2</p>`);
}

const dir = mkdtempSync(join(tmpdir(), "fiches-"));
const printPdf = (file, lang, title, size, body) => {
  const html = join(dir, `${file}.html`);
  writeFileSync(html, `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${title} · EasyPhysio</title><style>@page{size:${size};margin:0}${CSS}</style>${body}</html>`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${join(dir, "chrome")}`, `--print-to-pdf=${resolve(`public/telechargements/${file}.pdf`)}`, pathToFileURL(html).href], { stdio: "ignore" });
  console.log(file);
  return html;
};

for (const [t, body, size] of [
  [T.en.pain, pain(T.en.pain, T.en.free, LETTER, 12.4), "Letter"],
  [T.en.log, log(T.en.log, T.en.free, [279.4, 215.7]), "Letter landscape"],
  [T.en.bdk, bdk(T.en.bdk, LETTER), "Letter"],
]) printPdf(`${t.file}-us-letter`, "en", t.title ?? t.p1, size, body);

for (const lang of process.argv.includes("--letter") ? [] : ["fr", "en"]) {
  const t = T[lang];
  const sheets = [
    ["douleur", t.pain, pain(t.pain, t.free), "A4"],
    ["suivi", t.log, log(t.log, t.free), "A4 landscape"],
    ["bilan", t.bdk, bdk(t.bdk), "A4"],
  ];
  for (const [id, { file, title, p1 }, body, size] of sheets) {
    const html = printPdf(file, lang, title ?? p1, size, body);
    // Aperçu : la première page, photographiée par Chrome, puis la vignette de la liste des guides.
    const land = size !== "A4";
    const img = join(dir, `${file}.png`);
    execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2", `--window-size=${land ? "1122,793" : "793,1121"}`, `--user-data-dir=${join(dir, "chrome")}`, `--screenshot=${img}`, pathToFileURL(html).href], { stdio: "ignore" });
    await sharp(img).resize({ width: land ? 1269 : 900 }).webp({ quality: 82 }).toFile(`public/guide-visuels/fiche-${id}-${lang}.webp`);
    await sharp(img).resize({ width: 800 }).extract({ left: 0, top: 24, width: 800, height: 450 }).webp({ quality: 82 }).toFile(`public/guide-visuels/liste/${SLUG[id]}-${lang}.webp`);
  }
}
rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
