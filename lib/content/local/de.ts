// Pages en allemand (Allemagne, Autriche, Suisse alémanique), écrites
// directement en allemand (2026-12-25). Elles ne sont en ligne que lorsque
// « de » est dans READY_LOCALES. Brouillon : à relire par un kiné germanophone
// et, pour le droit des données, par un juriste de chaque pays.
// Marqueurs {low} {high} {kine} {trial} {pilot} : lib/billing/patientPlans.ts.

import type { LocalPage } from "./index";

const READ = "gelesen am 25.12.2026";

const GDPR = { label: "DSGVO, Art. 9 und Art. 28", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=de" };

const PRICE_SOURCES = [
  { label: "Sophyapp: Preise (gelesen am 29.12.2026)", url: "https://www.sophyapp.com/app-preise/" },
  { label: "Physication: Preise (gelesen am 29.12.2026)", url: "https://physication.de/" },
  { label: "Physitrack: Preise (gelesen am 29.12.2026)", url: "https://www.physitrack.com/de/pricing" },
  { label: "Rehab My Patient: Preise (gelesen am 29.12.2026)", url: "https://rehabmypatient.com/pricing" },
  { label: "Rehab Guru: Preise (gelesen am 29.12.2026)", url: "https://rehabguru.com/pricing" },
];

const PRICE_TABLE = {
  columns: ["Software", "Preis für die Praxis", "Testphase und Bedingungen"],
  rows: [
    ["Sophyapp", "18 € im Monat zzgl. MwSt. für 1 Therapeutin oder Therapeuten", "30 Tage"],
    ["Physication", "39 € im Monat zzgl. MwSt. für bis zu 3 Personen, jede weitere 7 €", "14 Tage"],
    ["Physitrack", "22,95 € im Monat zzgl. MwSt. pro Person (Eurozone)", "2 Wochen"],
    ["Rehab My Patient", "ab 11,42 £ im Monat", "14 Tage, ohne Karte"],
    ["Rehab Guru", "ab 10 £ im Monat zzgl. MwSt.", "30 Tage, ohne Karte; kostenlos bis zu 6 Klienten"],
    ["EasyPhysio (von uns)", "0 €, kein Abo", "Beliebig viele Patienten. Den Zugang zahlt der Patient: siehe [Preise](/de/preise)"],
  ],
};

const PATIENT_MONEY = "Für die Praxis kostet EasyPhysio nichts. Für Patienten, die bis zum {pilot} starten, ist der erste Monat gratis (danach {trial} Tage Testphase), jederzeit kündbar. Anschließend kostet der Zugang {low} bis {high} € im Monat, dazu kommt der Preis, den Sie selbst für Ihr Programm festlegen (Vorschlag: {kine} €, auch 0 € möglich).";

const HOSTING = "Die Gesundheitsdaten liegen in Frankreich bei einem Anbieter, der dort als Host für Gesundheitsdaten zertifiziert ist (HDS). Die Anmeldung läuft über einen Dienst in den USA, der keine Gesundheitsdaten erhält.";

const NO_AVV = "Einen fertigen Vertrag zur Auftragsverarbeitung (AVV) veröffentlichen wir noch nicht. Schreiben Sie an contact@easyphysio.fr, bevor Sie echte Patienten einladen.";

export const de: LocalPage[] = [
  // --- Deutschland ---------------------------------------------------------
  {
    slug: "heimuebungsprogramm-software-deutschland",
    hreflang: "de-DE",
    checked: "2026-12-25",
    country: "Deutschland",
    metaTitle: "Heimübungsprogramm-Software in Deutschland: Preise, Regeln",
    description: "Software für das Heimübungsprogramm in Deutschland: was sie kostet, was § 393 SGB V für Cloud-Dienste verlangt und welche Lösung für die Praxis kostenlos ist.",
    title: "Software für Heimübungsprogramme in Deutschland: Preise, Regeln, Grenzen",
    answer: "Für Software, mit der Sie Patienten ein Übungsprogramm für zu Hause geben, zahlen Sie in Deutschland je nach Anbieter rund 18 bis 39 € im Monat zuzüglich Mehrwertsteuer. EasyPhysio ist für die Praxis kostenlos. Vor dem Einsatz bei gesetzlich Versicherten klären Sie bitte die Frage zu § 393 SGB V weiter unten.",
    note: "Keine Rechtsberatung. Die Regeln zu Gesundheitsdaten prüft am besten eine Fachperson für Datenschutzrecht.",
    sections: [
      { heading: "Was kostet so eine Software?", paragraphs: ["Die Preise haben wir auf den Seiten der Anbieter gelesen. Prüfen Sie, ob Mehrwertsteuer dazukommt."], table: PRICE_TABLE },
      {
        heading: "Was sagt § 393 SGB V zur Cloud?",
        paragraphs: [
          "§ 393 SGB V regelt, wann Leistungserbringer, Kassen und ihre Auftragsverarbeiter Sozial- und Gesundheitsdaten in der Cloud verarbeiten dürfen. Verarbeitet werden darf in Deutschland, in der EU oder in einem gleichgestellten Staat, und die datenverarbeitende Stelle muss eine Niederlassung in Deutschland haben. Seit dem 1. Juli 2025 wird in der Regel ein C5-Testat vom Typ 2 verlangt.",
          "EasyPhysio hat weder ein C5-Testat noch eine Niederlassung in Deutschland, und die französische Zertifizierung HDS steht nicht in der Liste der Gleichwertigkeitsverordnung. Wir behaupten deshalb nicht, die Anforderungen zu erfüllen. Ob und wann § 393 für reine Privatleistungen gilt, ist aus unserer Sicht offen: Lassen Sie das prüfen, bevor Sie echte Daten erfassen. Mehr dazu in [Cloud in der Physiopraxis](/de/cloud-physiotherapie-393-sgb-v).",
        ],
      },
      {
        heading: "Passt das zu Verordnung und Selbstzahlern?",
        paragraphs: ["EasyPhysio rechnet nichts mit der Kasse ab und ersetzt keine Verordnung. Das Heimprogramm ist ein Zusatz, den Sie selbst festlegen. Ob und wie Sie dafür Geld nehmen dürfen, hängt von Ihrem Beruf, Ihrem Vertrag mit den Kassen und der Berufsordnung ab. Seit dem 1. November 2024 gibt es zudem die Blankoverordnung, bei der Physiotherapeutinnen und Physiotherapeuten mehr selbst entscheiden, zuerst bei Schulterdiagnosen."],
      },
      { heading: "Wo liegen die Daten?", paragraphs: [HOSTING, NO_AVV] },
      {
        heading: "Wann ist es die falsche Wahl?",
        bullets: [
          "Ihre Daten müssen nach § 393 SGB V mit C5-Testat und deutscher Niederlassung verarbeitet werden.",
          "Sie möchten Termine, Abrechnung und Übungen in einem Programm.",
          "Sie brauchen mehrere tausend Übungen: Unsere Bibliothek mit Videos ist klein, eigene Videos können Sie aber hinzufügen.",
        ],
      },
    ],
    faq: [
      { q: "Gibt es eine kostenlose Heimübungs-Software für Physiotherapeuten?", a: "EasyPhysio kostet die Praxis nichts, ohne Begrenzung der Patientenzahl. Für Patienten, die bis zum {pilot} starten, ist der erste Monat gratis, danach zahlen sie {low} bis {high} € im Monat für den Zugang." },
      { q: "Müssen Patienten eine App installieren?", a: "Nein. Sie öffnen Ihren Link oder QR-Code im Browser des Handys." },
      { q: "Erfüllt EasyPhysio § 393 SGB V?", a: "Das behaupten wir nicht. Es gibt kein C5-Testat und keine Niederlassung in Deutschland." },
    ],
    sources: [
      { label: `§ 393 SGB V (${READ})`, url: "https://www.gesetze-im-internet.de/sgb_5/__393.html" },
      { label: `C5-Gleichwertigkeitsverordnung (${READ})`, url: "https://www.gesetze-im-internet.de/c5gleichwv/BJNR05B0A0025.html" },
      { label: `BMG: Fragen und Antworten zu den Digitalgesetzen (${READ})`, url: "https://www.bundesgesundheitsministerium.de/ministerium/gesetze-und-verordnungen/guv-20-lp/digig/faq-digital-gesetz" },
      { label: `Physio Deutschland: Blankoverordnung (${READ})`, url: "https://www.physio-deutschland.de/thema/blankoverordnung.html" },
      GDPR,
      ...PRICE_SOURCES,
    ],
  },
  // --- Österreich ----------------------------------------------------------
  {
    slug: "heimuebungsprogramm-software-oesterreich",
    hreflang: "de-AT",
    checked: "2026-12-25",
    country: "Österreich",
    metaTitle: "Heimübungsprogramm-Software für Physiotherapie in Österreich",
    description: "Software für Übungsprogramme zu Hause in Österreich: Preise, Speichern von Gesundheitsdaten in der Cloud (GTelG) und eine Lösung ohne Kosten für die Praxis.",
    title: "Software für Heimübungen in der Physiotherapie: Österreich",
    answer: "Wahltherapeutinnen und Wahltherapeuten können Patienten mit EasyPhysio ein Übungsprogramm mit Videos geben und sehen, welche Einheiten gemacht wurden. Für die Praxis ist es kostenlos. Vorher sollten Sie die Frage zur Verschlüsselung nach dem Gesundheitstelematikgesetz klären.",
    note: "Keine Rechtsberatung. Lassen Sie die Datenschutzfragen für Ihre Praxis prüfen.",
    sections: [
      { heading: "Was kostet eine Software?", paragraphs: ["Die Anbieterpreise sind meist nicht für Österreich ausgewiesen. Gelesen haben wir die folgenden:"], table: PRICE_TABLE },
      {
        heading: "Verordnung, Wahltherapie und Vorsorge",
        paragraphs: [
          "Für eine Kostenerstattung durch die Krankenkasse ist in der Regel eine ärztliche Verordnung nötig. Ohne Verordnung sind Leistungen privat zu bezahlen. Nach dem MTD-Gesetz dürfen Physiotherapeutinnen und Physiotherapeuten im Bereich der Vorsorge auch ohne ärztliche Anordnung arbeiten.",
          "EasyPhysio rechnet nicht mit der ÖGK oder anderen Kassen ab. Was Sie Patienten für ein Heimprogramm verrechnen dürfen, klären Sie nach Berufsrecht und Vertrag.",
        ],
      },
      {
        heading: "Darf ich Gesundheitsdaten in der Cloud speichern?",
        paragraphs: [
          "§ 6 Abs. 3 des Gesundheitstelematikgesetzes 2012 erlaubt das Speichern von Gesundheitsdaten in Datenspeichern, die nicht dem Gesundheitsdiensteanbieter gehören, wenn sie nach dem Stand der Technik verschlüsselt sind. Ob das auf Ihre Nutzung zutrifft und ob die Verschlüsselung bei EasyPhysio ausreicht, haben wir nicht geprüft. Wir behaupten keine Konformität.",
          HOSTING,
          NO_AVV,
        ],
      },
      { heading: "Wie melde ich mich aus Österreich an?", paragraphs: ["Wählen Sie Österreich und tragen Sie Ihre Berufsnummer ein, zum Beispiel Ihre Eintragungsnummer aus dem Gesundheitsberuferegister. Den Preis Ihres Programms legen Sie fest, ausgezahlt wird über Stripe. 0 € ist möglich."] },
      {
        heading: "Wann passt es nicht?",
        bullets: [
          "Sie brauchen eine Anbindung an e-card oder Kassenabrechnung.",
          "Sie möchten Dokumentation und Termine im selben Programm.",
          "Sie brauchen eine sehr große Übungsbibliothek.",
        ],
      },
    ],
    faq: [
      { q: "Was kostet EasyPhysio für Wahltherapeuten?", a: "Nichts. Für Patienten, die bis zum {pilot} starten, ist der erste Monat gratis, danach zahlen sie {low} bis {high} € im Monat für den Zugang, plus den Preis, den Sie festlegen." },
      { q: "Darf ich Werbung per E-Mail an Patienten schicken?", a: "§ 174 Abs. 3 TKG 2021 verlangt für Werbe-E-Mails in der Regel eine vorherige Einwilligung." },
      { q: "Brauchen Patienten eine App?", a: "Nein, der Link oder QR-Code öffnet im Browser." },
    ],
    sources: [
      { label: `gesundheit.gv.at: Physiotherapeutin, Physiotherapeut (${READ})`, url: "https://www.gesundheit.gv.at/gesundheitsleistungen/berufe/gesundheitsberufe-a-z/medizinisch-therapeutisch-diagnostische-gesundheitsberufe/physiotherapeut.html" },
      { label: `gesundheit.gv.at: öffentliches Gesundheitsberuferegister (${READ})`, url: "https://www.gesundheit.gv.at/gesundheitsleistungen/gesundheitsberuferegister/oeffentliches-register.html" },
      { label: `MTD-Gesetz 2024, BGBl. I Nr. 100/2024 (${READ})`, url: "https://www.ris.bka.gv.at/eli/bgbl/I/2024/100" },
      { label: `GTelG 2012, § 6 (${READ})`, url: "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008120&Paragraf=6" },
      { label: `TKG 2021, § 174 (${READ})`, url: "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20011678&Paragraf=174" },
      GDPR,
      ...PRICE_SOURCES,
    ],
  },
  // --- Deutschschweiz ------------------------------------------------------
  {
    slug: "heimuebungsprogramm-software-schweiz",
    hreflang: "de-CH",
    checked: "2026-12-25",
    country: "Schweiz",
    metaTitle: "Heimübungsprogramm-Software: Physiotherapie in der Schweiz",
    description: "Übungsprogramme für zu Hause in der Deutschschweiz: Datenschutz nach DSG, Berufsgeheimnis, aktuelle Preise und eine Lösung ohne Kosten für die Praxis.",
    title: "Software für Heimprogramme in der Physiotherapie: Deutschschweiz",
    answer: "Mit EasyPhysio geben Sie Patienten ein Heimprogramm mit Videos und sehen erledigte Einheiten und gemeldete Schmerzen. Für die Praxis ist es kostenlos. Weil die Daten in Frankreich liegen und Gesundheitsdaten besonders schützenswert sind, gehört der Datenschutz vor dem ersten echten Patienten auf Ihre Liste.",
    note: "Keine Rechtsberatung. Angaben zum DSG bitte auf Fedlex nachprüfen.",
    sections: [
      { heading: "Was kostet eine Software?", paragraphs: ["Preise in Schweizer Franken haben wir bei diesen Anbietern nicht gefunden:"], table: PRICE_TABLE },
      {
        heading: "Was verlangt das Datenschutzgesetz?",
        paragraphs: ["Gesundheitsdaten sind nach Art. 5 DSG besonders schützenswert. Private Praxen unterstehen dem Bundesgesetz. Bei einer Bekanntgabe ins Ausland gelten Art. 16 und 17 DSG; welche Staaten als angemessen gelten, steht im Anhang 1 der Datenschutzverordnung. Frankreich gehört als EU-Staat nach unseren Quellen dazu, den aktuellen Wortlaut haben wir aber nicht selbst gelesen. Prüfen Sie ihn."],
      },
      {
        heading: "Und das Berufsgeheimnis?",
        paragraphs: ["Art. 62 DSG schützt anvertraute Personendaten, Art. 321 StGB das Berufsgeheimnis. Ob und unter welchen Bedingungen ein Cloud-Anbieter eingesetzt werden darf, ist Sache Ihrer Prüfung, inklusive Information der Patienten.", HOSTING, NO_AVV],
      },
      {
        heading: "KVG, Verordnung und Selbstzahler",
        paragraphs: ["Physiotherapie zulasten der Grundversicherung braucht eine ärztliche Anordnung. EasyPhysio rechnet weder mit Versicherern noch nach Tarif ab. Ob Sie für ein Heimprogramm neben Leistungen nach KVG einen eigenen Preis verlangen dürfen, ist nicht geklärt. Setzen Sie Ihren Preis in EasyPhysio deshalb auf 0 €, bis Sie das geprüft haben (voreingestellt sind {kine} €). Die Preise werden in Euro angezeigt; Stripe kann beim Bezahlen den Betrag in Franken anzeigen."],
      },
      { heading: "Wie melde ich mich aus der Schweiz an?", paragraphs: ["Wählen Sie Schweiz und geben Sie Ihre GLN ein, die 13 Ziffern beginnend mit 76."] },
      {
        heading: "Wann passt es nicht?",
        bullets: [
          "Ihre Praxis oder Ihr Spital verlangt Daten ausschliesslich in der Schweiz.",
          "Sie brauchen Abrechnung nach Tarif oder eine Anbindung an Ihre Praxissoftware.",
          "Sie brauchen eine sehr grosse Übungsbibliothek.",
        ],
      },
    ],
    faq: [
      { q: "Gibt es ein kostenloses Heimprogramm für Physios in der Schweiz?", a: "EasyPhysio kostet die Praxis nichts. Für Patienten, die bis zum {pilot} starten, ist der erste Monat gratis, danach zahlen sie {low} bis {high} € im Monat für den Zugang." },
      { q: "Wo liegen die Daten?", a: "In Frankreich, bei einem als HDS zertifizierten Anbieter. Eine Schweizer Zertifizierung haben wir nicht." },
    ],
    sources: [
      { label: "EDÖB: Bekanntgabe von Personendaten ins Ausland", url: "https://www.edoeb.admin.ch/de/bekanntgabe-von-personendaten-ins-ausland" },
      { label: "Datenschutzgesetz, SR 235.1", url: "https://www.fedlex.admin.ch/eli/cc/2022/491/de" },
      { label: "Onlinekommentar zu Art. 62 DSG", url: "https://onlinekommentar.ch/de/kommentare/dsg62" },
      { label: "BAG: Leistungen der Physiotherapie", url: "https://www.bag.admin.ch/de/leistungen-physiotherapie" },
      ...PRICE_SOURCES,
    ],
  },
  // --- Ratgeber ------------------------------------------------------------
  {
    slug: "kostenlose-software-heimuebungen-physiotherapie",
    checked: "2026-12-25",
    country: "Deutschland, Österreich, Schweiz",
    metaTitle: "Kostenlose Software für Heimübungen: Physiotherapie 2026",
    description: "Welche Software für Heimübungen in der Physiotherapie ist wirklich kostenlos, was kosten die anderen Programme und wo liegt der Haken bei Gratis-Angeboten?",
    title: "Kostenlose Software für Heimübungen: Was es gibt und wo der Haken ist",
    answer: "Kostenlos für die Praxis sind unter anderem EasyPhysio (unser Angebot, den Zugang zahlen nach dem Gratismonat die Patienten), MoveHealth von VALD und, für bis zu 6 Klienten, Rehab Guru. Bezahlte Angebote beginnen bei rund 10 £ oder 18 € im Monat.",
    sections: [
      {
        heading: "Was ist kostenlos?",
        table: {
          columns: ["Angebot", "Kostenlos für", "Worauf Sie achten sollten"],
          rows: [
            ["EasyPhysio (von uns)", "die Praxis, beliebig viele Patienten", "Patienten: erster Monat gratis bei Start bis {pilot}, danach {low} bis {high} € im Monat. Sprache der Oberfläche und Datenschutz vorher prüfen"],
            ["MoveHealth (VALD)", "die Praxis", "Konto nötig, Angaben zu deutscher Oberfläche nicht geprüft"],
            ["Rehab Guru", "bis zu 6 Klienten", "Darüber kostenpflichtig"],
            ["Papier oder PDF", "alle", "Sie sehen nicht, ob geübt wurde"],
          ],
        },
      },
      { heading: "Was kosten bezahlte Angebote?", table: PRICE_TABLE },
      {
        heading: "Worauf sollten Sie vor dem Wählen achten?",
        bullets: [
          "Wo liegen die Gesundheitsdaten, und gibt es einen Vertrag zur Auftragsverarbeitung?",
          "Gibt es die Oberfläche und die Übungstexte in der Sprache Ihrer Patienten?",
          "Sehen Sie, ob Übungen gemacht wurden und wo es weh tat?",
          "Was passiert mit Ihren Programmen, wenn Sie kündigen?",
        ],
      },
    ],
    faq: [
      { q: "Ist EasyPhysio wirklich kostenlos für Physios?", a: "Ja, es gibt kein Abo für die Praxis. Den Zugang bezahlen die Patienten: Wer bis zum {pilot} startet, hat den ersten Monat gratis, danach kostet er {low} bis {high} € im Monat. Was andere Programme für ein Team kosten, steht unter [Alternativen zu Physitrack](/de/physitrack-alternativen)." },
      { q: "Reicht eine Vorlage auf Papier?", a: "Für ein kurzes Programm ja. Wer sehen will, ob geübt wird, braucht eine Rückmeldung, siehe [Therapietreue messen](/de/therapietreue-heimuebungen-studien)." },
    ],
    sources: [
      { label: "VALD: MoveHealth (gelesen am 24.12.2026)", url: "https://valdperformance.com/products/movehealth" },
      { label: "Rehab Guru: Häufige Fragen (gelesen am 24.12.2026)", url: "https://www.rehabguru.com/faq" },
      ...PRICE_SOURCES,
    ],
  },
  {
    slug: "physitrack-alternativen",
    checked: "2026-12-29",
    country: "Deutschland, Österreich, Schweiz",
    metaTitle: "Physitrack: Preise 2026 und Alternativen im Vergleich",
    description: "Was Physitrack für 1, 5 oder 10 Physios kostet, was Sophyapp, Physication und EasyPhysio dagegen verlangen und wann Sie besser bei Physitrack bleiben.",
    title: "Alternativen zu Physitrack: Preise für 1, 5 und 10 Physios",
    answer: "Physitrack kostet für Übungsprogramme 22,95 € pro Person und Monat zuzüglich Steuern. Günstiger sind Sophyapp mit 18 € für eine Person und Physication mit 39 € für bis zu drei Personen. EasyPhysio, unser eigenes Angebot, kostet die Praxis nichts, dafür zahlt der Patient den Zugang.",
    note: "EasyPhysio ist von uns, wir sind also nicht neutral. Alle Preise haben wir am 29. Dezember 2026 auf den Seiten der Anbieter gelesen.",
    sections: [
      {
        heading: "Was kostet Physitrack?",
        paragraphs: [
          "Das Modul für Übungsprogramme kostet in der Eurozone 22,95 € pro Person und Monat, bei jährlicher Zahlung 20,66 €. Zwei Wochen können Sie es gratis testen. Praxen außerhalb der Eurozone zahlen laut Physitrack den US-Preis von 23,99 Dollar, das betrifft auch die Schweiz.",
          "Videosprechstunden kosten 11,99 € pro Person und Monat extra. Die Praxissoftware mit Terminen und Dokumentation ist ein eigenes Produkt.",
        ],
      },
      {
        heading: "Was zahlt ein Team im Monat?",
        paragraphs: ["Monatliche Zahlung, ohne Mehrwertsteuer, aus den Preisen der Anbieter ausgerechnet:"],
        table: {
          columns: ["Software", "1 Person", "5 Personen", "10 Personen"],
          rows: [
            ["Physitrack", "22,95 €", "114,75 €", "229,50 €"],
            ["Sophyapp", "18 €", "85 €", "150 €"],
            ["Physication", "39 €", "53 €", "auf Anfrage (ab 9 Personen)"],
            ["EasyPhysio (von uns)", "0 €", "0 €", "0 €"],
          ],
        },
      },
      {
        heading: "Welche Alternative passt zu wem?",
        bullets: [
          "Sie arbeiten allein und möchten eine Rechnung in Euro: Sophyapp aus Österreich, mit unbegrenzt vielen Programmen.",
          "Sie sind zu zweit bis zu acht und legen Wert auf Server in Deutschland: Physication nennt den Standort und liefert den Vertrag zur Auftragsverarbeitung mit dem Abo. Der Katalog hat rund 150 Übungen, dazu kommen Ihre eigenen.",
          "Sie brauchen viele Übungen, und eine Rechnung in Pfund stört Sie nicht: Rehab My Patient nennt über 5.500 Übungen und Merkblätter für 11,42 £ im Monat, eine Person.",
          "Sie möchten gar keine Software bezahlen: EasyPhysio, wenn Ihre Patienten den Zugang selbst zahlen können und wollen.",
        ],
      },
      {
        heading: "Physitrack oder EasyPhysio: Wer zahlt?",
        paragraphs: [
          "Bei Physitrack zahlt die Praxis, bei EasyPhysio der Patient. " + PATIENT_MONEY + " Die Karte wird beim Start hinterlegt.",
          "Sollen Ihre Patienten nichts bezahlen, nehmen Sie ein anderes Programm. Alle Beträge stehen auf der Seite [Preise](/de/preise).",
          HOSTING + " " + NO_AVV + " Ein C5-Testat haben wir nicht. Was das in Deutschland bedeutet, lesen Sie unter [Cloud in der Physiopraxis](/de/cloud-physiotherapie-393-sgb-v).",
        ],
      },
      {
        heading: "Wann sollten Sie bei Physitrack bleiben?",
        bullets: [
          "Sie nutzen viele verschiedene Übungen. Physitrack gibt über 18.000 an, unsere Bibliothek mit Videos ist klein.",
          "Sie machen Videosprechstunden im selben Programm. Das gibt es bei EasyPhysio nicht.",
          "Sie wollen Termine und Dokumentation vom selben Anbieter.",
          "Ihr Team kennt das Programm, und der Preis stört Sie nicht.",
        ],
      },
      {
        heading: "Wie wechseln Sie, ohne Patienten zu verlieren?",
        paragraphs: [
          "Lassen Sie laufende Patienten, wo sie sind, und starten Sie nur neue im anderen Programm. Schauen Sie nach zwei Wochen, ob sie die Übungen geöffnet haben und wie lange Sie für ein Programm brauchen. Fragen Sie Physitrack vor der Kündigung, wie Sie eigene Übungen und Daten herausbekommen.",
          "In unserer [Demo](/demo) sehen Sie beide Seiten mit erfundenen Patienten, ohne Konto. Weitere Gratis-Angebote stehen unter [Kostenlose Software für Heimübungen](/de/kostenlose-software-heimuebungen-physiotherapie).",
        ],
      },
    ],
    faq: [
      { q: "Ist Physitrack kostenlos?", a: "Nein. Das Modul für Übungsprogramme lässt sich zwei Wochen gratis testen, danach kostet es 22,95 € pro Person und Monat zuzüglich Steuern." },
      { q: "Gibt es bei Physitrack einen Rabatt für Teams?", a: "Bei jährlicher Zahlung sind es 10 % weniger. Ab 20 Personen gibt es einen Preis auf Anfrage." },
      { q: "Gibt es eine kostenlose Alternative zu Physitrack?", a: "EasyPhysio kostet die Praxis nichts, den Zugang zahlt der Patient. Rehab Guru hat einen Gratistarif für bis zu 6 Klienten." },
    ],
    sources: [
      { label: "Physitrack: Preise in Euro (gelesen am 29.12.2026)", url: "https://www.physitrack.com/de/physitrack-pricing" },
      ...PRICE_SOURCES,
    ],
  },
  {
    slug: "uebungsplan-physiotherapie-vorlage",
    checked: "2026-12-25",
    country: "Deutschland, Österreich, Schweiz",
    metaTitle: "Übungsplan Physiotherapie: Vorlage zum Abschreiben",
    description: "Übungsplan für die Physiotherapie als einfache Vorlage: was auf den Zettel gehört, ein ausgefülltes Beispiel und eine Tabelle zum Abhaken für zu Hause.",
    title: "Übungsplan für zu Hause: eine Vorlage, die Patienten verstehen",
    answer: "Ein guter Übungsplan passt auf eine Seite: wenige Übungen, je Übung Sätze, Wiederholungen, Haltedauer und Häufigkeit, dazu eine Regel bei Schmerzen und ein Datum für die Kontrolle. Die Inhalte legt immer die Therapeutin oder der Therapeut fest.",
    sections: [
      {
        heading: "Die Vorlage",
        table: {
          columns: ["Übung", "Sätze × Wiederholungen", "Haltedauer", "Wie oft pro Woche", "Mo Di Mi Do Fr Sa So"],
          rows: [
            ["1.", "", "", "", "□ □ □ □ □ □ □"],
            ["2.", "", "", "", "□ □ □ □ □ □ □"],
            ["3.", "", "", "", "□ □ □ □ □ □ □"],
          ],
        },
      },
      {
        heading: "Was gehört außerdem darauf?",
        bullets: [
          "Name, Datum und Kontaktweg zur Praxis.",
          "Ziel in einem Satz, in den Worten des Patienten.",
          "Was tun bei Schmerzen: ab welcher Stärke abbrechen und melden. Diese Grenze legen Sie fest.",
          "Je Übung eine kurze Beschreibung in Schritten und, wenn möglich, ein Bild oder Video.",
          "Termin für die Kontrolle.",
        ],
      },
      {
        heading: "Papier oder App?",
        paragraphs: ["Papier ist schnell und braucht kein Konto. Eine App zeigt zusätzlich Videos und meldet zurück, welche Einheiten gemacht wurden. Ein Versuch mit 80 Patienten fand für eine App mit Anrufen gegenüber einem Blatt einen Vorteil von 1,3 Punkten auf einer Skala mit 11 Punkten, dessen klinische Bedeutung die Autoren als unsicher bezeichnen (Lambert, 2017). Er prüfte nicht unsere App."],
      },
    ],
    faq: [
      { q: "Wie viele Übungen sollte ein Heimprogramm haben?", a: "Eine allgemeine Zahl gibt es nicht. Wählen Sie so wenige, wie für das Ziel nötig sind, und passen Sie den Plan an." },
      { q: "Kann ich die Vorlage kopieren?", a: "Ja. Sie dürfen sie für Ihre Praxis übernehmen und anpassen." },
    ],
    sources: [{ label: "Lambert et al., Journal of Physiotherapy, 2017 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/28662834/" }],
  },
  {
    slug: "therapietreue-heimuebungen-studien",
    checked: "2026-12-25",
    country: "Deutschland, Österreich, Schweiz",
    metaTitle: "Therapietreue bei Heimübungen: Was Studien wirklich messen",
    description: "Therapietreue bei Heimübungen: Wie viele Patienten üben wirklich? Studien nennen 21 bis 71 %. Ihre Definitionen, ihre Grenzen und was damit zusammenhängt.",
    title: "Wie viele Patienten machen ihre Heimübungen? Die Zahlen aus den Studien",
    answer: "Zwischen 21 und 71 %, je nach Studie und Definition. Eine einzige gültige Zahl gibt es nicht: 21 % befolgen in 23 Studien zur Sturzvorbeugung das ganze Programm, 35 % von 300 Patienten erreichen 70 %, und 61 % halten bei Nacken- oder Rückenschmerzen die Häufigkeit ein (71 % die Dauer).",
    sections: [
      {
        heading: "Die Studien im Vergleich",
        paragraphs: ["Die Werte sind nicht direkt vergleichbar, weil jedes Team Therapietreue anders definiert."],
        table: {
          columns: ["Studie", "Wer", "Ergebnis", "Was gezählt wurde"],
          rows: [
            ["Simek, 2012", "Ältere Menschen, Sturzvorbeugung (23 Studien)", "21 %", "Teilnehmende, die das ganze Programm befolgen"],
            ["Yalew, 2022", "300 Physiotherapie-Patienten in Äthiopien", "35,3 %", "Selbstauskunft: mindestens 70 % des Programms"],
            ["Medina-Mirapeix, 2009", "184 Patienten, Nacken oder unterer Rücken", "60,7 %", "Häufigkeit pro Woche eingehalten"],
            ["Mannion, 2009", "32 Patienten, unterer Rücken", "im Mittel 68 %", "Anteil notierter Heimeinheiten"],
          ],
        },
      },
      {
        heading: "Warum schwanken die Zahlen so?",
        bullets: [
          "Die Definition: ganzes Programm, 70 % oder nur die Häufigkeit.",
          "Die Messung: Eine Übersicht über 58 Studien zählte 61 verschiedene Instrumente, meist ohne belegte Zuverlässigkeit (Bollen, 2014).",
          "Das Gedächtnis: Im Tagebuch standen deutlich mehr Übungen, als ein versteckter Sensor erfasste, im Median 220 gegenüber 176 in 12 Wochen (Nicolson, 2018).",
        ],
      },
      {
        heading: "Was hängt mit mehr Therapietreue zusammen?",
        paragraphs: ["Das sind statistische Zusammenhänge, keine Beweise für Ursache und Wirkung."],
        bullets: [
          "Geklärte Zweifel durch die Therapeutin oder den Therapeuten (Odds Ratio 4,1 für die eingehaltene Häufigkeit, Medina-Mirapeix, 2009).",
          "Angeleitetes Lernen der Übungen (Odds Ratio 3,3 für die eingehaltene Dauer, dieselbe Studie).",
          "Weniger Therapietreue bei zunehmendem Schmerz während der Übung, Angst, Depression und fehlender Unterstützung (Übersicht, 20 Studien, Jack, 2010).",
        ],
      },
      {
        heading: "Helfen Apps?",
        paragraphs: ["Zwei Meta-Analysen widersprechen sich: 2021 kein belegter Effekt, 2022 (11 Studien) ein Effekt nur mittelfristig. Keine dieser Studien untersucht EasyPhysio."],
      },
    ],
    faq: [
      { q: "Wie viel Prozent der Patienten üben nicht?", a: "Das lässt sich nicht allgemein sagen. In einer Studie mit 184 Patienten hielten etwa 39 % die verlangte Häufigkeit einen Monat nach Behandlungsende nicht ein (Medina-Mirapeix, 2009)." },
      { q: "Kann man dem Übungstagebuch glauben?", a: "Nur mit Vorsicht, siehe den Vergleich mit dem Sensor oben." },
    ],
    sources: [
      { label: "Simek et al., Preventive Medicine, 2012 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/22813920/" },
      { label: "Yalew et al., Patient Preference and Adherence, 2022 (Artikel gelesen am 22.12.2026)", url: "https://doi.org/10.2147/PPA.S346680" },
      { label: "Medina-Mirapeix et al., BMC Musculoskeletal Disorders, 2009 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
      { label: "Mannion et al., European Spine Journal, 2009 (Artikel gelesen am 22.12.2026)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2899434/" },
      { label: "Bollen et al., BMJ Open, 2014 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/24972606/" },
      { label: "Nicolson et al., JOSPT, 2018 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
      { label: "Jack et al., Manual Therapy, 2010 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/20163979/" },
      { label: "Bunting et al., Physiotherapy, 2021 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/33316865/" },
      { label: "Zhang et al., JOSPT, 2022 (Zusammenfassung gelesen am 22.12.2026)", url: "https://pubmed.ncbi.nlm.nih.gov/35960507/" },
    ],
  },
  {
    slug: "cloud-physiotherapie-393-sgb-v",
    checked: "2026-12-25",
    country: "Deutschland",
    metaTitle: "Cloud in der Physiopraxis: § 393 SGB V und C5 erklärt",
    description: "Cloud in der Physiopraxis: wen § 393 SGB V betrifft, was ein C5-Testat ist, welche Nachweise gleichgestellt sind und was Sie einen Anbieter fragen sollten.",
    title: "Cloud in der Physiopraxis: Was § 393 SGB V verlangt",
    answer: "§ 393 SGB V stellt Bedingungen, wenn Leistungserbringer, Kassen oder ihre Auftragsverarbeiter Sozial- oder Gesundheitsdaten in der Cloud verarbeiten: Ort in Deutschland, EU oder gleichgestellten Staaten, Niederlassung in Deutschland, C5-Testat (seit Juli 2025 Typ 2) und Sicherheitsmaßnahmen.",
    note: "Zusammenfassung zum Verständnis, keine Rechtsberatung.",
    sections: [
      {
        heading: "Was steht im Gesetz?",
        bullets: [
          "Verarbeitung nur in Deutschland, der EU, einem gleichgestellten Staat oder einem Staat mit Angemessenheitsbeschluss, und nur mit einer Niederlassung in Deutschland.",
          "Ein C5-Testat. Seit dem 1. Juli 2025 in der Regel Typ 2; neue Systeme dürfen in den ersten 18 Monaten auch mit Typ 1 arbeiten.",
          "Die Vorgaben, die der Testatsbericht dem Kunden auferlegt, müssen auch Sie umsetzen.",
        ],
      },
      {
        heading: "Gibt es gleichgestellte Nachweise?",
        paragraphs: ["Die Gleichwertigkeitsverordnung vom 19. März 2025 erkennt unter Bedingungen ISO 27001, ISO 27001 auf Basis von IT-Grundschutz und die Cloud Controls Matrix 4.0 an, mit einem Plan für die Lücken und Fristen. Die französische Zertifizierung HDS ist dort nicht genannt."],
      },
      {
        heading: "Offene Fragen, die Sie klären sollten",
        bullets: [
          "Gilt § 393 für Privatleistungen und Selbstzahler, wenn Sie auch eine Kassenzulassung haben?",
          "Reicht eine EU-Niederlassung, oder braucht der Anbieter eine in Deutschland?",
          "Ist ein reines Heimprogramm mit Schmerzangaben eine Verarbeitung im Sinne der Vorschrift?",
        ],
      },
      {
        heading: "Fragen an jeden Anbieter",
        bullets: ["Haben Sie ein C5-Testat, und welchen Typ?", "Wo werden die Daten gespeichert, auch Sicherungen und Protokolle?", "Gibt es eine Niederlassung in Deutschland?", "Welche Unterauftragsverarbeiter gibt es, auch außerhalb der EU?", "Schicken Sie mir den AVV und die Liste der Kundenpflichten."],
      },
      {
        heading: "Und EasyPhysio?",
        paragraphs: ["Kein C5-Testat, keine Niederlassung in Deutschland. Die Gesundheitsdaten liegen in Frankreich bei einem HDS-zertifizierten Anbieter. Wenn § 393 auf Ihren Einsatz zutrifft, ist EasyPhysio derzeit nicht geeignet."],
      },
    ],
    faq: [
      { q: "Gilt § 393 SGB V auch für Physiotherapiepraxen?", a: "Die Vorschrift nennt die Leistungserbringer des vierten Kapitels des SGB V, dazu gehören Heilmittelerbringer. Im Einzelfall bitte prüfen lassen." },
      { q: "Was bedeutet C5?", a: "Cloud Computing Compliance Criteria Catalogue, ein Prüfkatalog des BSI. Ein Testat bescheinigt die Prüfung durch eine Wirtschaftsprüfung; Typ 2 prüft die Wirksamkeit über einen Zeitraum." },
    ],
    sources: [
      { label: `§ 393 SGB V (${READ})`, url: "https://www.gesetze-im-internet.de/sgb_5/__393.html" },
      { label: `C5-Gleichwertigkeitsverordnung (${READ})`, url: "https://www.gesetze-im-internet.de/c5gleichwv/BJNR05B0A0025.html" },
      { label: `BMG: Fragen und Antworten zu den Digitalgesetzen (${READ})`, url: "https://www.bundesgesundheitsministerium.de/ministerium/gesetze-und-verordnungen/guv-20-lp/digig/faq-digital-gesetz" },
      GDPR,
    ],
  },
  {
    slug: "uebungsvideos-an-patienten-schicken",
    checked: "2026-12-25",
    country: "Deutschland, Österreich, Schweiz",
    metaTitle: "Übungsvideos an Patienten schicken: Wege im Vergleich",
    description: "Übungsvideos an Patienten schicken per Messenger, E-Mail, QR-Code oder App: was jeder Weg zurückmeldet und worauf Sie beim Datenschutz achten sollten.",
    title: "Wie schicke ich Patienten Übungsvideos? Die Wege im Vergleich",
    answer: "Am einfachsten ist ein Link: per QR-Code auf dem Übungsblatt, per Nachricht oder in einer App. Nur eine App oder Plattform meldet zurück, ob geübt wurde. Bei allen Wegen gilt: Gesundheitsdaten sind besonders geschützt, und ein Video mit einem erkennbaren Patienten ist ebenfalls sensibel.",
    note: "Ob ein Messenger für Ihre Praxis zulässig ist, prüfen Sie mit Ihrer Datenschutzberatung.",
    sections: [
      {
        heading: "Vier Wege",
        table: {
          columns: ["Weg", "Was der Patient bekommt", "Rückmeldung", "Zu prüfen"],
          rows: [
            ["Messenger", "Video im Chat", "nur wenn er schreibt", "Datenschutz des Dienstes, private Handys"],
            ["E-Mail", "Link oder Anhang", "keine", "Verschlüsselung, falsche Adresse"],
            ["QR-Code auf Papier", "Video über den Link", "keine", "Was der Link verrät"],
            ["App oder Plattform", "Programm mit Videos", "erledigte Einheiten, Schmerz", "Speicherort, AVV, Kosten"],
          ],
        },
      },
      {
        heading: "Gute Videos mit dem Handy",
        bullets: [
          "Handy ablegen, nicht in der Hand halten, ganzer Körper im Bild.",
          "Eine Übung pro Video, kurz.",
          "Filmen Sie sich selbst oder jemanden, der zugestimmt hat, nicht den Patienten.",
        ],
      },
      {
        heading: "So geht es mit EasyPhysio",
        paragraphs: ["Sie wählen Übungen aus der Bibliothek oder laden Ihr eigenes Video hoch und weisen ein Programm zu. Der Patient öffnet Ihren Link oder QR-Code im Browser. Die Videos haben keinen Ton. " + PATIENT_MONEY],
      },
    ],
    faq: [
      { q: "Darf ich Videos per WhatsApp schicken?", a: "Das lässt sich nicht pauschal beantworten. Prüfen Sie Art. 9 DSGVO, den Vertrag mit dem Anbieter und Ihre Berufsordnung." },
      { q: "Kann ich eigene Videos verwenden?", a: "Ja, in EasyPhysio können Sie Videos hochladen, mit Zustimmung der gefilmten Person." },
    ],
    sources: [GDPR],
  },
];
