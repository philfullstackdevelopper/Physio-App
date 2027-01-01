import type { LocalPage } from "./index";

// Pages en néerlandais pour les Pays-Bas et la Flandre (25/12/2026), écrites
// directement en néerlandais à partir des sources citées. BROUILLONS : à faire
// relire par un locuteur natif, et par un juriste pour tout ce qui touche au
// droit, à la facturation et au remboursement. Invisibles tant que « nl » n'est
// pas dans READY_LOCALES. La page anglaise /en/home-exercise-software/netherlands
// reste : elle vise les recherches en anglais, celles-ci les recherches en
// néerlandais (hreflang les relie).

const CHECKED = "gecontroleerd 25-12-2026";
const DATE = "2026-12-25";

const S = {
  rijk: { label: `Rijksoverheid: zit fysiotherapie in het basispakket? (${CHECKED})`, url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zorgverzekering/is-fysiotherapie-opgenomen-in-het-basispakket" },
  kngf: { label: `KNGF: toegang tot fysiotherapie (${CHECKED})`, url: "https://www.kngf.nl/themas/toegang-tot-fysiotherapie/" },
  nza: { label: `Radar (AVROTROS), 14-04-2023: de NZa over eigen bijdragen (${CHECKED})`, url: "https://radar.avrotros.nl/artikel/zorgaanbieders-hengelen-naar-eigen-bijdrage-patint-mag-dit-wel-54416" },
  tarief: { label: `Ondernemersplein: tarieven van zelfstandige zorgverleners (${CHECKED})`, url: "https://ondernemersplein.overheid.nl/wetten-en-regels/tarieven-voor-vrije-beroepsbeoefenaren-in-de-zorg/" },
  zorggroep: { label: `De Zorggroep: tarieflijst 2026 (${CHECKED})`, url: "https://www.dezorggroep.nl/assets/over-de-zorggroep/tarieven-pez-privaat-2026-1.pdf" },
  abn: { label: `ABN AMRO: brancherapport fysiotherapie 2026 (${CHECKED})`, url: "https://assets.abnamro.com/api/public/content/brancherapport-fysiotherapie.pdf" },
  apZorg: { label: `Autoriteit Persoonsgegevens: beveiliging van gezondheidsgegevens (Engels, ${CHECKED})`, url: "https://www.autoriteitpersoonsgegevens.nl/en/themes/health/using-and-sharing-health-data/securing-health-data" },
  apVerwerker: { label: `Autoriteit Persoonsgegevens: verwerkersovereenkomst (${CHECKED})`, url: "https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst" },
  igj: { label: `IGJ: vragen over NEN 7510 (${CHECKED})`, url: "https://www.igj.nl/documenten/vraag-en-antwoord/vragen-over-nen-7510" },
  big: { label: `BIG-register: beschermde titels (${CHECKED})`, url: "https://www.bigregister.nl/over-het-big-register" },
  telemonitoring: { label: `RIZIV: verstrekkingen voor telemonitoring door kinesitherapeuten (${CHECKED})`, url: "https://www.inami.fgov.be/nl/professionals/individuele-zorgverleners/kinesitherapeuten/kinesitherapeuten-verstrekkingen-voor-telemonitoring" },
  rizivTarief: { label: `RIZIV: tarieven kinesitherapie vanaf 1 januari 2027 (gecontroleerd 01-01-2027)`, url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarief_kinesitherapeuten_20270101.pdf" },
  vrt: { label: `VRT NWS, 20-09-2025: zonder voorschrift naar de kinesist (${CHECKED})`, url: "https://www.vrt.be/vrtnws/nl/2025/09/20/kinesist-rugpijn-voorschrift-vandenbroucke/" },
  vlaanderen: { label: `Vlaanderen.be: aan de slag als kinesitherapeut (${CHECKED})`, url: "https://www.vlaanderen.be/werken/werken-in-de-zorgsector/aan-de-slag-als-kinesitherapeut" },
  software: { label: `Bedrijfssoftwaregids: software voor fysiotherapeuten 2026 (${CHECKED})`, url: "https://bedrijfssoftwaregids.nl/blog/beste-software-fysiotherapeuten-2026/" },
  physitrack: { label: `Physitrack: prijzen (${CHECKED})`, url: "https://www.physitrack.com/nl/pricing" },
  exorlive: { label: `ExorLive: webshop (${CHECKED})`, url: "https://exorlive.com/nl/" },
};

export const nl: LocalPage[] = [
  {
    slug: "fysiotherapeuten-nederland",
    hreflang: "nl-NL",
    checked: DATE,
    country: "Nederland",
    metaTitle: "Oefenprogramma-app voor fysiotherapeuten, gratis voor jou",
    description: "Huiswerkoefeningen met video voor je patiënten. Gratis voor de fysiotherapeut. Wat de patiënt betaalt, wat NEN 7510 vraagt en wanneer het niet past.",
    title: "Oefenprogramma-app voor fysiotherapeuten in Nederland",
    answer: "EasyPhysio is gratis voor de fysiotherapeut. Je stelt een oefenprogramma met video's samen, je patiënt volgt het op de telefoon en jij ziet welke sessies zijn gedaan en hoeveel pijn er is gemeld. De patiënt betaalt voor de toegang, en de app koppelt niet met een EPD.",
    sections: [
      {
        heading: "Hoe werkt het?",
        paragraphs: ["Je nodigt een patiënt uit met een link of QR-code. De patiënt opent die in de browser van de telefoon, doet de oefeningen en beantwoordt na de sessie één vraag over pijn. Jij ziet de therapietrouw en kunt een bericht sturen. Je kunt een sessie per patiënt aanpassen en eigen oefeningen met eigen video toevoegen. De oefeningen hebben Engelse namen."],
      },
      {
        heading: "Wat kost oefenprogramma-software?",
        paragraphs: ["Prijzen per fysiotherapeut, zoals de aanbieders of een softwaregids ze publiceren. Controleer zelf of er btw bij komt. [Bekijk de volledige vergelijking](/nl/oefenprogramma-software-vergelijken)."],
        table: {
          columns: ["Software", "Prijs voor de fysiotherapeut", "Voorwaarden"],
          rows: [
            ["ExorLive", "€ 302 per jaar", "Eén gebruiker, 12 maanden vooruit betaald"],
            ["Physitrack", "€ 22,95 per maand excl. btw", "Europrijs op de prijspagina"],
            ["EasyPhysio (van ons)", "€ 0, geen abonnement", "Onbeperkt aantal patiënten. De patiënt betaalt de toegang: zie [prijzen](/tarifs)"],
          ],
        },
      },
      {
        heading: "Wat betaalt de patiënt?",
        paragraphs: [
          "De eerste maand is gratis voor patiënten die starten tot en met {pilot} (daarna {trial} dagen gratis), altijd opzegbaar. Vervolgens € {low} tot € {high} per maand voor de toegang. In de app kun je ook zelf een prijs voor het programma instellen (standaard € {kine}). Zet die in Nederland voorlopig op € 0: geen Nederlandse jurist heeft ons bevestigd dat een fysiotherapeut die mag rekenen. Betalen gaat met een bankpas of creditcard.",
          "Zie dit als aparte kosten buiten de vergoede zorg. EasyPhysio heeft geen afspraken met Nederlandse zorgverzekeraars en is geen manier om behandelingen te declareren.",
          "In april 2023 stelde de Nederlandse Zorgautoriteit (NZa) dat zorgaanbieders voor verzekerde zorg geen extra bijdrage mogen vragen, ook niet vrijwillig. Over apps heeft de NZa zich niet uitgesproken. Ga bij de NZa of je beroepsvereniging na of de toegangsprijs van de app naast je behandeling kan.",
        ],
      },
      {
        heading: "AVG en NEN 7510: wat controleer je?",
        paragraphs: ["Gezondheidsgegevens worden in Frankrijk opgeslagen bij een hostingpartij met de Franse certificering voor gezondheidsdata (HDS). Inloggen (naam en e-mailadres) loopt via een Amerikaanse dienst. We hebben geen kant-en-klare verwerkersovereenkomst en geen NEN 7510-certificaat. Lees [wat je moet nakijken voor je een patiënt uitnodigt](/nl/huiswerkoefeningen-app-privacy)."],
      },
      {
        heading: "Wanneer is EasyPhysio niet de juiste keuze?",
        paragraphs: [],
        bullets: [
          "Je wilt programma's die gekoppeld zijn aan je EPD: EasyPhysio koppelt met geen enkel EPD.",
          "Je praktijk of je contract met een verzekeraar vraagt een leverancier met NEN 7510-certificering.",
          "Je hebt een heel grote oefenbibliotheek nodig: die van ons is klein naast de gevestigde programma's.",
          "Je patiënten kunnen niet met een bankpas of creditcard betalen (na de pilot).",
        ],
      },
      {
        heading: "Hoe meld je je aan?",
        paragraphs: ["Kies Nederland en vul je BIG-nummer in als beroepsnummer. Fysiotherapeut is een beschermde titel: alleen wie in het BIG-register staat, mag die titel gebruiken."],
      },
    ],
    faq: [
      { q: "Is er een gratis app voor huiswerkoefeningen voor fysiotherapeuten?", a: "Ja. EasyPhysio kost de fysiotherapeut niets. Voor patiënten die starten tot en met {pilot} is de eerste maand gratis. Daarna betaalt de patiënt € {low} tot € {high} per maand voor de toegang." },
      { q: "Moet de patiënt iets installeren?", a: "Nee. De patiënt opent jouw link of QR-code in de browser van de telefoon." },
      { q: "Koppelt EasyPhysio met mijn EPD?", a: "Nee. Er is geen koppeling met Intramed, SpotOnMedics, Fysiomanager of een ander EPD." },
    ],
    sources: [S.nza, S.apZorg, S.apVerwerker, S.igj, S.big, S.physitrack, S.exorlive],
  },
  {
    slug: "kinesitherapeuten-vlaanderen",
    hreflang: "nl-BE",
    checked: DATE,
    country: "Vlaanderen",
    metaTitle: "Oefenapp voor kinesitherapeuten in Vlaanderen, gratis",
    description: "Huisoefeningen met video voor je patiënten. Gratis voor de kinesitherapeut. Wat de RIZIV-regels over telemonitoring zeggen en wat de patiënt betaalt.",
    title: "Oefenapp voor kinesitherapeuten in Vlaanderen",
    answer: "EasyPhysio is gratis voor de kinesitherapeut. Je stelt huisoefeningen met video samen, je patiënt volgt ze op de telefoon en jij ziet de uitgevoerde sessies en de gemelde pijn. Het is geen RIZIV-verstrekking: het telt niet als zitting en het ziekenfonds betaalt het niet terug.",
    sections: [
      {
        heading: "Is dit telemonitoring volgens het RIZIV?",
        paragraphs: ["Nee, ga daar niet van uit. Sinds 1 juli 2026 kan telemonitoring door een kinesitherapeut aangerekend worden, maar onder voorwaarden. Een app voor huisoefeningen voldoet daar niet vanzelf aan. EasyPhysio heeft geen videogesprek, terwijl de RIZIV-regels dat in principe vragen."],
        bullets: [
          "Per periode van 7 dagen (maandag tot zondag) gebruiken kinesitherapeut en patiënt de technologie op minstens 3 verschillende dagen.",
          "Minstens één synchroon videocontact, tenzij er in die week een fysieke zitting was.",
          "De behandeling valt onder een voorschrift van een arts of tandarts en er was eerst minstens één fysieke zitting.",
          "De opvolging gebeurt met gevalideerde vragenlijsten en/of metingen die digitaal worden doorgestuurd.",
        ],
      },
      {
        heading: "Kan de patiënt zonder voorschrift komen?",
        paragraphs: ["Voor terugbetaalde kinesitherapie is een voorschrift nodig. In september 2025 kondigde de federale minister van Volksgezondheid aan dat mensen met bepaalde milde klachten, zoals lagerugpijn, waarschijnlijk vanaf 2026 rechtstreeks naar de kinesist zouden kunnen gaan. Wij hebben geen bron gevonden dat dit al geldt: controleer het voor je erop rekent."],
      },
      {
        heading: "Wat betaalt de patiënt voor de app?",
        paragraphs: [
          "De eerste maand is gratis voor patiënten die starten tot en met {pilot} (daarna {trial} dagen gratis), altijd opzegbaar. Vervolgens € {low} tot € {high} per maand voor de toegang. In de app kun je zelf een prijs voor het programma instellen (standaard € {kine}). Zet die in België voorlopig op € 0: geen Belgische jurist heeft ons bevestigd dat je die mag aanrekenen, zeker als je geconventioneerd bent.",
        ],
      },
      {
        heading: "Gegevens en privacy",
        paragraphs: ["Gezondheidsgegevens worden in Frankrijk opgeslagen bij een hostingpartij met de Franse certificering voor gezondheidsdata (HDS). Inloggen (naam en e-mailadres) loopt via een Amerikaanse dienst. Onder de AVG (GDPR) heb je een verwerkersovereenkomst nodig met een leverancier die voor jou patiëntgegevens verwerkt. We hebben er nog geen klaar: schrijf eerst naar contact@easyphysio.fr. [Meer over privacy](/nl/huiswerkoefeningen-app-privacy)."],
      },
      {
        heading: "Hoe meld je je aan?",
        paragraphs: ["Kies België en vul je beroepsnummer in. Om als kinesitherapeut te werken heb je in Vlaanderen een erkenning van de Vlaamse overheid nodig en een visum van de federale overheid."],
      },
    ],
    faq: [
      { q: "Kan ik EasyPhysio aanrekenen als zitting of telemonitoring?", a: "Nee. Ga ervan uit dat het geen RIZIV-verstrekking is. Het is een hulpmiddel naast je behandeling." },
      { q: "Is het een erkende mHealth-toepassing?", a: "Nee. EasyPhysio staat niet in het Belgische mHealth-overzicht en er is geen terugbetaling." },
      { q: "Wat kost het de kinesitherapeut?", a: "Niets. Er is geen abonnement en geen limiet op het aantal patiënten." },
    ],
    sources: [S.telemonitoring, S.vrt, S.vlaanderen, S.rizivTarief],
  },
  {
    slug: "oefenprogramma-software-vergelijken",
    checked: DATE,
    country: "Nederland en Vlaanderen",
    metaTitle: "Oefenprogramma-software fysiotherapie vergelijken 2026",
    description: "Oefenprogramma-software voor fysiotherapie vergelijken: prijzen 2026 van ExorLive, Physitrack, Intramed, Crossuite en EasyPhysio, en vragen voor je kiest.",
    title: "Oefenprogramma-software voor fysiotherapie vergelijken (2026)",
    answer: "De bekende losse oefenprogramma's ExorLive en Physitrack kosten in 2026 ongeveer € 23 tot € 25 per maand per therapeut; er bestaan ook goedkopere en gratis hulpmiddelen. Zit het in je EPD-pakket, dan betaal je voor het hele pakket. EasyPhysio kost de therapeut niets; daar betaalt de patiënt de toegang.",
    sections: [
      {
        heading: "Wat kost het?",
        paragraphs: ["Wij maken EasyPhysio, dus houd daar rekening mee als je onze regel leest. Controleer de actuele prijs en de btw bij de aanbieder."],
        table: {
          columns: ["Software", "Gepubliceerde prijs", "Goed om te weten"],
          rows: [
            ["ExorLive", "€ 302 per jaar (ongeveer € 25 per maand)", "Eén gebruiker, vooruit betaald"],
            ["Physitrack", "€ 22,95 per maand excl. btw", "Vraag de aanbieder met welke Nederlandse EPD's het koppelt"],
            ["Intramed, met HealthTrain", "€ 21,45 per praktijk plus € 66,89 per behandelaar per maand, en € 582,49 eenmalig (excl. btw)", "Compleet EPD, niet alleen oefeningen"],
            ["Crossuite", "€ 25 tot € 65 per maand", "Praktijksoftware"],
            ["Huiswerkoefeningen.nl", "Geen openbare prijs gevonden", "Video's en eigen uploads, licentie per behandelaar"],
            ["EasyPhysio (van ons)", "€ 0 voor de therapeut", "Patiënt betaalt € {low} tot € {high} per maand na de pilot; geen EPD-koppeling, geen NEN 7510-certificaat"],
          ],
        },
      },
      {
        heading: "Welke vragen stel je voor je kiest?",
        paragraphs: [],
        bullets: [
          "Koppelt het met je EPD, of typ je patiëntgegevens twee keer?",
          "Krijg je een verwerkersovereenkomst, en welke beveiligingsnorm kan de leverancier aantonen?",
          "Wie betaalt: de praktijk of de patiënt? En wat gebeurt er als de patiënt niet wil betalen?",
          "Werkt het op de telefoon van je patiënt zonder installatie of sms-code?",
          "Kun je eigen video's gebruiken, en staan ze er nog als je opzegt?",
        ],
      },
      {
        heading: "Wanneer kies je beter iets anders dan EasyPhysio?",
        paragraphs: ["Als je één programma voor dossier, agenda en oefeningen wilt, kies je een EPD met oefenmodule. Mogen je patiënten niets betalen, kies dan software waarvan de praktijk het abonnement betaalt."],
      },
    ],
    faq: [
      { q: "Wat is de goedkoopste oefensoftware voor een fysiotherapeut?", a: "Voor de therapeut kost EasyPhysio niets, omdat de patiënt de toegang betaalt. Er bestaan ook gratis en goedkope hulpmiddelen met minder functies; controleer bij elk wat er met de patiëntgegevens gebeurt." },
      { q: "Zit een oefenmodule in mijn EPD?", a: "Vaak wel, of er is een koppeling. HealthTrain hoort bij Intramed; vraag je eigen EPD-leverancier wat er inbegrepen is." },
    ],
    sources: [S.software, S.physitrack, S.exorlive],
  },
  {
    slug: "vergoeding-fysiotherapie-en-app",
    checked: DATE,
    country: "Nederland en België",
    metaTitle: "Vergoeding fysiotherapie 2026 en kosten van een oefenapp",
    description: "Vergoeding van fysiotherapie in 2026: wat de basisverzekering in Nederland en het RIZIV in België betalen, en waarom een oefenapp daar meestal buiten valt.",
    title: "Vergoeding van fysiotherapie in 2026, en waar een oefenapp onder valt",
    answer: "In Nederland vergoedt de basisverzekering fysiotherapie maar in beperkte gevallen. In België is een voorschrift nodig en betaalt de patiënt remgeld. Een oefenapp zoals EasyPhysio is in geen van beide landen een vergoede behandeling.",
    sections: [
      {
        heading: "Nederland: wat zit in het basispakket?",
        paragraphs: ["Onder de 18 jaar worden de eerste 9 behandelingen per aandoening vergoed, met zo nodig nog eens 9. Staat de aandoening op de chronische lijst, dan worden onder de 18 alle behandelingen vergoed. Vanaf 18 jaar is dat alleen het geval bij aandoeningen op de chronische lijst, en dan betaal je de eerste 20 behandelingen zelf. Voor een paar aandoeningen gelden aparte regels. Een aanvullende verzekering kan meer vergoeden. Je kunt ook zonder verwijzing naar de fysiotherapeut."],
      },
      {
        heading: "België: hoe zit het met het RIZIV?",
        paragraphs: [
          "Voor terugbetaalde kinesitherapie heb je een voorschrift van een arts nodig. Voor een individuele zitting M 24 in de praktijk (code 567011) is het honorarium vanaf 1 januari 2027 € 32,27. Een gewone verzekerde krijgt bij een geconventioneerde kinesitherapeut € 26,02 terug en betaalt dus € 6,25 zelf. Andere codes en statuten hebben andere bedragen.",
          "Sinds 1 juli 2026 bestaan er ook verstrekkingen op afstand en telemonitoring, met eigen voorwaarden.",
        ],
      },
      {
        heading: "Mag je de app aan de patiënt laten betalen?",
        paragraphs: ["Bij EasyPhysio betaalt de patiënt de toegang aan ons (€ {low} tot € {high} per maand, na een gratis proefperiode). Of dat naast een vergoede behandeling mag, is niet bevestigd. In Nederland stelde de NZa in april 2023 dat voor verzekerde zorg geen extra bijdrage gevraagd mag worden. Zeg je patiënt altijd vooraf wat iets kost, en dat het niet verplicht is voor de behandeling."],
      },
    ],
    faq: [
      { q: "Vergoedt de zorgverzekering een oefenapp?", a: "Ga daar niet van uit. Voor EasyPhysio is er geen vergoeding in Nederland of België." },
      { q: "Is het meegeven van huiswerkoefeningen een aparte behandeling?", a: "De oefeningen die je meegeeft horen bij je behandeling. Een betaalde app ernaast is iets anders en niet automatisch declareerbaar." },
    ],
    sources: [S.rijk, S.kngf, S.nza, S.rizivTarief, S.telemonitoring],
  },
  {
    slug: "tarief-fysiotherapie-zitting",
    checked: DATE,
    country: "Nederland en België",
    metaTitle: "Wat kost een zitting fysiotherapie in 2026? NL en BE",
    description: "Wat kost een zitting fysiotherapie in 2026? Voorbeeldtarieven en het gemiddelde gecontracteerde tarief in Nederland, RIZIV-honorarium in België, met bronnen.",
    title: "Wat kost een zitting fysiotherapie in 2026?",
    answer: "In Nederland bepaalt elke praktijk zelf het tarief voor wie niet verzekerd is; De Zorggroep rekent in 2026 € 46,20 voor 30 minuten. In België is het honorarium voor een gewone zitting bij een geconventioneerde kinesitherapeut € 32,27 vanaf 1 januari 2027.",
    sections: [
      {
        heading: "Nederland",
        paragraphs: ["Er is geen vast maximumtarief voor fysiotherapie. Praktijken moeten vooraf duidelijk zijn over de kosten. Een landelijk gemiddeld tarief voor zelfbetalers hebben wij niet gevonden."],
        table: {
          columns: ["Bedrag", "Wat het is"],
          rows: [
            ["€ 46,20", "De Zorggroep, tarieflijst 2026: individuele zitting reguliere fysiotherapie, 30 minuten"],
            ["€ 70,10", "Dezelfde lijst: lange zitting van 45 minuten voor enkele specifieke aandoeningen"],
            ["€ 36,53", "Gemiddeld tarief per zitting in 2025 volgens ABN AMRO: wat verzekeraars gemiddeld betalen, niet wat een zelfbetaler betaalt"],
          ],
        },
      },
      {
        heading: "België",
        paragraphs: ["Het honorarium van een geconventioneerde kinesitherapeut ligt vast. Voor een individuele zitting M 24 in de praktijk (code 567011) is dat € 32,27 vanaf 1 januari 2027, waarvan een gewone verzekerde € 6,25 zelf betaalt. Een niet-geconventioneerde kinesitherapeut kan meer vragen: vraag vooraf naar de prijs."],
      },
      {
        heading: "En de oefeningen thuis?",
        paragraphs: ["Huisoefeningen kun je meegeven op gratis printbladen, of met video via software die de praktijk betaalt of via een app zoals EasyPhysio waarvan de patiënt de toegang betaalt. Zie de [vergelijking van oefensoftware](/nl/oefenprogramma-software-vergelijken)."],
      },
    ],
    faq: [
      { q: "Wat kost fysiotherapie zonder aanvullende verzekering?", a: "Dat verschilt per praktijk. Vraag vooraf de tarieflijst; De Zorggroep vraagt in 2026 bijvoorbeeld € 46,20 voor een zitting van 30 minuten." },
      { q: "Wat betaal je in België bij de kinesist?", a: "Bij een geconventioneerde kinesitherapeut betaalt een gewone verzekerde voor een standaardzitting van € 32,27 zelf € 6,25, met een voorschrift." },
    ],
    sources: [S.tarief, S.zorggroep, S.abn, S.rizivTarief],
  },
  {
    slug: "huiswerkoefeningen-app-privacy",
    checked: DATE,
    country: "Nederland en België",
    metaTitle: "Oefenapp en privacy: AVG, NEN 7510, verwerkersovereenkomst",
    description: "Wat je als fysiotherapeut of kinesitherapeut nakijkt voor je patiëntgegevens in een oefenapp zet, en wat EasyPhysio daarvan wel en niet kan aantonen.",
    title: "Oefenapp en privacy: wat kijk je na voor je een patiënt uitnodigt?",
    answer: "Pijnscores en oefengeschiedenis zijn gezondheidsgegevens. Je hebt een verwerkersovereenkomst met de leverancier nodig en je moet weten waar de gegevens staan en hoe ze beveiligd zijn. In Nederland verwacht de Autoriteit Persoonsgegevens daarbij NEN 7510.",
    sections: [
      {
        heading: "Zes punten om na te kijken",
        paragraphs: [],
        bullets: [
          "Verwerkersovereenkomst: verplicht onder de AVG (artikel 28) als een leverancier voor jou patiëntgegevens verwerkt.",
          "Bijzondere gegevens: gegevens over gezondheid vallen onder artikel 9 van de AVG.",
          "Beveiligingsnorm (Nederland): de Autoriteit Persoonsgegevens stelt dat een zorgaanbieder NEN 7510, 7512 en 7513 moet volgen bij een zorginformatiesysteem met elektronische uitwisseling.",
          "Opslaglocatie: in welk land staan de gegevens, en welke onderleveranciers zien ze?",
          "Toegang: heeft elke therapeut een eigen account, en wat ziet een collega?",
          "Stoppen: kan de patiënt gegevens exporteren en het account verwijderen?",
        ],
      },
      {
        heading: "Hoe zit het bij EasyPhysio?",
        paragraphs: [],
        table: {
          columns: ["Punt", "Stand op 25-12-2026"],
          rows: [
            ["Opslag van gezondheidsgegevens", "In Frankrijk, bij een host met HDS-certificering (Frans schema)"],
            ["Inloggen", "Naam en e-mailadres via een Amerikaanse dienst"],
            ["Verwerkersovereenkomst", "Nog geen kant-en-klare versie: schrijf eerst naar contact@easyphysio.fr"],
            ["NEN 7510", "Niet beoordeeld en geen certificaat. HDS is niet hetzelfde"],
            ["Export en verwijderen", "De patiënt kan de eigen gegevens exporteren en het account verwijderen"],
          ],
        },
      },
      {
        heading: "Conclusie voor je praktijk",
        paragraphs: ["Vraagt je kwaliteitsregister, verzekeraar of praktijkbeleid een NEN 7510-certificaat, gebruik EasyPhysio dan niet voor echte patiënten. Je kunt de app wel bekijken met de [demo](/demo), zonder gegevens van patiënten."],
      },
    ],
    faq: [
      { q: "Is een oefenapp zonder NEN 7510-certificaat verboden?", a: "De norm geldt voor zorgaanbieders; een certificaat is niet in alle gevallen verplicht. Je moet wel kunnen laten zien dat de beveiliging op orde is. Vraag bij twijfel advies aan een privacyjurist." },
      { q: "Is de Franse HDS-certificering genoeg voor Nederland?", a: "Niet automatisch. HDS gaat over de hosting in Frankrijk en vervangt NEN 7510 niet." },
    ],
    sources: [S.apVerwerker, S.apZorg, S.igj],
  },
  {
    slug: "huiswerkoefeningen-logboek-printen",
    checked: DATE,
    country: "Nederland en Vlaanderen",
    metaTitle: "Logboek huiswerkoefeningen om te printen (gratis)",
    description: "Gratis logboek voor huiswerkoefeningen: per dag afvinken, pijn noteren en vragen voor de fysio opschrijven. Print de pagina of neem de tabel over in Word.",
    title: "Logboek voor huiswerkoefeningen om te printen",
    answer: "Gebruik de tabel hieronder als leeg weekblad. De therapeut vult de oefeningen, sets en herhalingen in; de patiënt vinkt elke dag af en noteert de pijn van 0 tot 10. Er staat bewust geen oefenschema in: dat bepaalt je behandelaar.",
    sections: [
      {
        heading: "Weekblad",
        paragraphs: ["Naam: ............  Week van: ............  Behandelaar: ............"],
        table: {
          columns: ["Oefening, sets en herhalingen", "Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
          rows: [
            ["1.", "", "", "", "", "", "", ""],
            ["2.", "", "", "", "", "", "", ""],
            ["3.", "", "", "", "", "", "", ""],
            ["4.", "", "", "", "", "", "", ""],
            ["5.", "", "", "", "", "", "", ""],
            ["Pijn na de sessie (0 tot 10)", "", "", "", "", "", "", ""],
          ],
        },
      },
      {
        heading: "Hoe vul je het in?",
        paragraphs: [],
        bullets: [
          "Zet een vinkje als je de oefening hebt gedaan, ook als je minder herhalingen haalde.",
          "Noteer na de sessie één cijfer voor pijn: 0 is geen pijn, 10 de ergste die je je kunt voorstellen.",
          "Schrijf vragen op de achterkant en neem het blad mee naar je afspraak.",
          "Neem bij nieuwe of toenemende klachten contact op met je behandelaar, en wacht niet tot de volgende afspraak.",
        ],
      },
      {
        heading: "Liever op de telefoon?",
        paragraphs: ["In [EasyPhysio](/fonctionnalites) ziet de patiënt de oefeningen met video en houdt de app de sessies en pijn bij, zodat de therapeut ze kan bekijken. De app is gratis voor de therapeut; wat de patiënt betaalt staat bij de [prijzen](/tarifs)."],
      },
    ],
    faq: [
      { q: "Mag ik dit logboek gebruiken in mijn praktijk?", a: "Ja. Je mag het vrij printen en aan patiënten geven." },
      { q: "Waarom staan er geen oefeningen op?", a: "Welke oefeningen passen hangt af van het onderzoek. De behandelaar vult ze zelf in." },
    ],
    sources: [S.kngf],
  },
];
