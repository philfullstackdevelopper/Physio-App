import type { LocalPage } from "./index";

// Pages en italien.
export const it: LocalPage[] = [
  {
    checked: "2026-12-25",
    hreflang: "it-IT",
    slug: "software-esercizi-fisioterapia",
    country: "Italia",
    metaTitle: "Software esercizi fisioterapia, gratis per il fisioterapista",
    description:
      "Programmi di esercizi a casa con video, dolore segnalato e messaggi. EasyPhysio è gratis per il fisioterapista.",
    title: "Un'app per gli esercizi che i pazienti fanno a casa",
    answer:
      "EasyPhysio è un software di esercizi a domicilio per fisioterapisti: tu prepari le sedute, il paziente le segue con esercizi filmati, segna cosa ha fatto, indica il dolore e ti scrive. Per te è gratis.",
    sections: [
      {
        heading: "Cosa fa",
        bullets: [
          "Assegni a ogni paziente una patologia, le sedute e gli esercizi.",
          "Puoi adattare una seduta per un solo paziente senza modificare la seduta di base.",
          "Il paziente segue gli esercizi filmati e segna ciò che ha fatto.",
          "Alla fine indica se ha avuto dolore, quanto e in quale esercizio.",
          "Vedi la sua aderenza e rispondi ai suoi messaggi.",
          "Puoi creare i tuoi esercizi e filmarli con il telefono.",
        ],
      },
      {
        heading: "Cosa non fa",
        paragraphs: [
          "Non fa videochiamate, non gestisce l'agenda né la cartella clinica, non emette fatture, non invia dati al Sistema Tessera Sanitaria e non fa diagnosi. Non è un dispositivo medico. Se cerchi un gestionale per lo studio, ti serve un altro strumento.",
          "Oggi la libreria di esercizi offre circa 100 esercizi tra cui scegliere. Se te ne servono migliaia, guarda il [confronto tra app di esercizi](/it/confronto-app-esercizi-fisioterapia).",
        ],
      },
      {
        heading: "Quanto costa",
        table: {
          columns: ["Chi", "Quanto"],
          rows: [
            ["Fisioterapista", "Gratis"],
            ["Paziente, durante la fase pilota", "Gratis, senza carta"],
            ["Paziente, dopo", "Abbonamento mensile in euro"],
          ],
        },
        paragraphs: [
          "I tuoi pazienti non pagano nulla fino al {pilot}. Dopo, l'accesso costa tra {low} € e {high} € al mese in base al vincolo scelto, con {trial} giorni di prova gratuita al primo abbonamento.",
          "A parte, puoi far pagare il tuo programma: scegli il prezzo, da 0 a 500 € al mese (quello proposto è {kine} €), addebitato solo nei mesi in cui aggiorni il programma del paziente. Con 0 € il paziente non paga nulla per la tua parte. I pagamenti passano da Stripe, disponibile per i fisioterapisti in Italia.",
        ],
      },
      {
        heading: "Dati sanitari",
        paragraphs: [
          "I dati sanitari dei pazienti sono ospitati in Francia, da un fornitore certificato HDS per l'hosting di dati sanitari. È una certificazione francese: da sola non dimostra che rispetti gli obblighi italiani.",
          "Non pubblichiamo ancora un contratto pronto per il trattamento dei dati: prima di invitare un paziente vero, scrivi a contact@easyphysio.fr. Per i tuoi obblighi leggi la guida su [privacy e fisioterapia](/it/privacy-gdpr-fisioterapista).",
        ],
      },
      {
        heading: "Per iniziare",
        paragraphs: [
          "Puoi guardare la [demo senza creare un account](/demo). Trovi i dettagli nelle pagine [funzioni](/fonctionnalites) e [prezzi](/tarifs). Se segui i pazienti a distanza, leggi prima la guida sulla [teleriabilitazione](/it/teleriabilitazione-linee-guida-fisioterapisti).",
        ],
      },
    ],
    faq: [
      {
        q: "È davvero gratis per il fisioterapista?",
        a: "Sì. Non c'è un canone per il fisioterapista né un limite di pazienti. I pazienti non pagano fino al {pilot}, poi pagano il loro accesso mensile.",
      },
      {
        q: "Serve per fare videosedute?",
        a: "No. EasyPhysio serve per programmi di esercizi, monitoraggio e messaggi. Per le videochiamate ti serve un altro strumento.",
      },
      {
        q: "È un gestionale per lo studio?",
        a: "No. Agenda, cartella clinica, fatture e invio al Sistema Tessera Sanitaria restano nel tuo gestionale.",
      },
    ],
    sources: [{ label: "EasyPhysio: demo senza account", url: "https://easyphysio.fr/demo" }],
  },
  {
    checked: "2026-12-25",
    slug: "teleriabilitazione-linee-guida-fisioterapisti",
    country: "Italia",
    metaTitle: "Teleriabilitazione: linee guida per fisioterapisti",
    description:
      "Accordo Stato-Regioni 231/CSR del 2021: progetto riabilitativo, valutazione in presenza, informazione, consenso e autorizzazioni.",
    title: "Teleriabilitazione: cosa prevedono le indicazioni nazionali",
    answer:
      "Il riferimento è l'Accordo Stato-Regioni del 18 novembre 2021 (Rep. atti 231/CSR), con le indicazioni nazionali sulla teleriabilitazione delle professioni sanitarie. L'accordo è costruito intorno al Servizio sanitario nazionale e le Regioni lo attuano. Per le prestazioni pagate dal paziente indica che resta necessaria la corrispondente autorizzazione sanitaria: verifica le regole della tua Regione.",
    sections: [
      {
        heading: "I punti principali",
        table: {
          columns: ["Tema", "Cosa dicono le indicazioni"],
          rows: [
            ["Che cos'è", "Servizi erogati a distanza per abilitare, ripristinare, migliorare o mantenere il funzionamento psicofisico, a tutte le età"],
            ["Rapporto con la seduta in presenza", "Può affiancarla, integrarla o sostituirla"],
            ["Inquadramento", "Dentro il Progetto Riabilitativo Individuale o il piano di assistenza"],
            ["Idoneità del paziente", "Decisa caso per caso; le valutazioni del team multidisciplinare si fanno sempre in presenza"],
            ["Modalità", "Sincrona, asincrona o mista, con obiettivi, frequenza, durata e verifica dei risultati"],
            ["Informazione e consenso", "Il paziente è informato prima, anche sui dati; il consenso si conserva ed è revocabile"],
            ["Strutture", "A carico del SSN solo se accreditate; la struttura privata che eroga in regime privatistico deve avere l'autorizzazione sanitaria"],
            ["Tecnologie", "Rispetto della protezione dei dati e della destinazione d'uso dei dispositivi medici; professionisti formati"],
          ],
        },
        paragraphs: [
          "Per la responsabilità professionale l'accordo richiama la legge 8 marzo 2017, n. 24. Per il SSN indica che le tariffe sono le stesse della prestazione in presenza.",
        ],
      },
      {
        heading: "Prima di seguire un paziente a distanza",
        bullets: [
          "Valuta di persona se quel paziente è adatto e scrivi la decisione.",
          "Definisci obiettivi, frequenza, durata e come verificherai i risultati.",
          "Spiega al paziente come funziona e come vengono trattati i suoi dati, e conserva il consenso con la sua documentazione.",
          "Se revoca il consenso, rivedi il progetto.",
          "Controlla autorizzazioni regionali, assicurazione e contratti con i fornitori.",
        ],
      },
      {
        heading: "Dove si colloca EasyPhysio",
        paragraphs: [
          "EasyPhysio copre solo la parte asincrona degli esercizi a casa: video, aderenza, dolore segnalato e messaggi scritti. Non fa videochiamate, non è la tua cartella clinica e usarlo non dimostra che il tuo servizio segue queste indicazioni. Guarda il [software di esercizi](/it/software-esercizi-fisioterapia) o la [demo](/demo).",
        ],
      },
    ],
    faq: [
      {
        q: "La teleriabilitazione può sostituire le sedute in studio?",
        a: "Le indicazioni la prevedono in continuità, in integrazione o in alternativa ai metodi tradizionali. Si decide paziente per paziente.",
      },
      {
        q: "Serve un consenso specifico?",
        a: "Sì, le indicazioni chiedono di informare il paziente prima di iniziare e di conservare il suo consenso alla teleriabilitazione, che può revocare in ogni momento.",
      },
      {
        q: "Mandare una scheda di esercizi è già teleriabilitazione?",
        a: "L'accordo parla di servizi inseriti in un progetto con obiettivi e verifica dei risultati. Se hai un dubbio sul tuo caso, chiedi al tuo Ordine.",
      },
    ],
    sources: [
      {
        label: "Conferenza Stato-Regioni: Accordo 18 novembre 2021, Rep. atti 231/CSR, teleriabilitazione",
        url: "https://www.statoregioni.it/media/4271/p-1-csr-atto-rep-n-231-18nov2021.pdf",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "fattura-fisioterapista-iva-sistema-ts",
    country: "Italia",
    metaTitle: "Fattura fisioterapista: IVA, Sistema TS, e-fattura",
    description:
      "Prestazioni sanitarie esenti IVA, niente e-fattura via SdI se i dati vanno al Sistema TS, invio entro il 1° febbraio 2027.",
    title: "Fattura del fisioterapista: IVA e Sistema Tessera Sanitaria",
    answer:
      "Le prestazioni sanitarie di diagnosi, cura e riabilitazione alla persona sono esenti IVA. Per le fatture i cui dati vanno al Sistema Tessera Sanitaria non si emette fattura elettronica tramite SdI, e i dati delle spese pagate nel 2026 vanno inviati entro il 1° febbraio 2027.",
    sections: [
      {
        heading: "Le regole in breve",
        table: {
          columns: ["Tema", "Regola", "Fonte"],
          rows: [
            ["IVA fino al 31 dicembre 2026", "Esenzione per le prestazioni sanitarie", "DPR 633/1972, art. 10, n. 18"],
            ["IVA dal 1° gennaio 2027", "La stessa esenzione passa nel nuovo testo unico IVA", "D.Lgs. 10/2026, art. 37, comma 1, lettera t)"],
            ["Fattura elettronica", "Vietata tramite SdI se i dati della fattura vanno al Sistema TS; il divieto non ha più scadenza", "DL 119/2018, art. 10-bis; D.Lgs. 81/2025, art. 2"],
            ["Spese pagate nel 2026", "Invio al Sistema TS entro il 1° febbraio 2027", "Calendario Sistema TS, DM 29/10/2025"],
          ],
        },
        paragraphs: [
          "Dal 2027 controlla il riferimento di legge scritto nei modelli di fattura del tuo gestionale: cambia l'articolo da citare.",
        ],
      },
      {
        heading: "Conta la data del pagamento",
        paragraphs: [
          "Il calendario del Sistema TS per il 2026 riguarda le spese pagate dal 1° gennaio al 31 dicembre 2026. Per le correzioni indica l'8 febbraio 2027. Alcune pagine più vecchie riportano ancora due invii all'anno: controlla sempre il calendario dell'anno in corso.",
        ],
      },
      {
        heading: "Quando chiedere al commercialista",
        bullets: [
          "Vendi prodotti o servizi senza una finalità di diagnosi, cura o riabilitazione: l'esenzione può non valere.",
          "Fatturi a un'azienda, a uno studio o a un ente e non direttamente al paziente.",
          "Hai un dubbio sull'imposta di bollo o sul tuo regime fiscale.",
          "Incassi tramite una piattaforma o da pazienti fuori dall'Italia.",
        ],
      },
      {
        heading: "Se usi EasyPhysio e fai pagare il tuo programma",
        paragraphs: [
          "EasyPhysio produce un documento di riepilogo del tuo compenso, pensato secondo regole francesi: non considerarlo una fattura italiana. EasyPhysio non invia nulla al Sistema TS. Decidi con il commercialista come fatturare quel compenso. L'accesso del paziente all'app è un servizio separato, venduto da EasyPhysio. Vedi il [software di esercizi](/it/software-esercizi-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "Un fisioterapista deve applicare l'IVA?",
        a: "Sulle prestazioni sanitarie di diagnosi, cura e riabilitazione rese alla persona no: sono esenti. Per altre attività chiedi al commercialista.",
      },
      {
        q: "Posso fare la fattura elettronica al paziente?",
        a: "Non tramite SdI, per le fatture i cui dati vanno al Sistema Tessera Sanitaria. Il D.Lgs. 81/2025 ha tolto la scadenza a questo divieto.",
      },
      {
        q: "Entro quando invio le spese del 2026?",
        a: "Entro il 1° febbraio 2027, secondo il calendario pubblicato dal Sistema Tessera Sanitaria.",
      },
    ],
    sources: [
      {
        label: "Gazzetta Ufficiale: D.Lgs. 19 gennaio 2026, n. 10, testo unico IVA (copia pubblicata da Diritto Bancario)",
        url: "https://www.dirittobancario.it/wp-content/uploads/2026/02/Decreto-legislativo-19-gennaio-2026-n.-10-Supplemento-ordinario-n.-4-alla-Gazzetta-Ufficiale-n.-24-del-30-gennaio-2026.pdf",
      },
      {
        label: "Normattiva: D.Lgs. 12 giugno 2025, n. 81, art. 2",
        url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2025-06-12;81~art2",
      },
      {
        label: "Sistema Tessera Sanitaria: calendario spese 2026",
        url: "https://sistemats1.sanita.finanze.it/portale/documents/d/guest/spese_-2026_nota_calendario_2026",
      },
      {
        label: "OFI Umbria (FNOFI): Sistema Tessera Sanitaria per i fisioterapisti",
        url: "https://www.fnofi.it/ofi-umbria/sistema-tessera-sanitaria-per-i-fisioterapisti-liberi-professionisti-aggiornamento/",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "privacy-gdpr-fisioterapista",
    country: "Italia",
    metaTitle: "Privacy e GDPR per il fisioterapista: cosa fare",
    description:
      "Consenso, informativa, registro dei trattamenti, DPO, fornitori e violazioni: cosa dice il Garante per chi lavora in studio.",
    title: "Privacy nello studio di fisioterapia",
    answer:
      "Per i trattamenti necessari alla cura, chi è tenuto al segreto professionale non deve più chiedere il consenso privacy al paziente. Restano l'informativa, il registro dei trattamenti, la sicurezza e i contratti con i fornitori.",
    sections: [
      {
        heading: "In breve",
        table: {
          columns: ["Domanda", "Risposta", "Fonte"],
          rows: [
            ["Serve il consenso per curare?", "No, per i trattamenti necessari alla prestazione sanitaria", "Garante, provv. 55/2019"],
            ["Serve un DPO se lavoro da solo?", "No, per il singolo professionista sulla propria attività", "Garante, provv. 55/2019"],
            ["Serve il registro dei trattamenti?", "Sì, i professionisti sanitari non sono esentati", "Garante, provv. 55/2019"],
            ["Cosa scrivo nell'informativa?", "Informazioni concise, chiare e facilmente accessibili, con tempi di conservazione o criteri", "Garante, provv. 55/2019"],
            ["Cosa firmo con il fornitore del software?", "Un contratto per il trattamento dei dati per tuo conto", "GDPR, art. 28"],
            ["E se c'è una violazione?", "Notifica al Garante, ove possibile entro 72 ore, salvo che un rischio per le persone sia improbabile", "GDPR, art. 33"],
          ],
        },
      },
      {
        heading: "Quando il consenso serve ancora",
        paragraphs: [
          "Il Garante fa l'esempio delle app mediche in cui titolari autonomi raccolgono dati sulla salute per scopi diversi dalla telemedicina, o in cui vi accede chi non è tenuto al segreto professionale, e dei trattamenti a fini commerciali o promozionali. Il consenso privacy è diverso dal consenso informato alla cura, che il codice deontologico continua a chiedere.",
        ],
      },
      {
        heading: "Domande da fare a ogni fornitore di software",
        bullets: [
          "Dove sono i dati e chi altro li tratta?",
          "Mi date un contratto sul trattamento dei dati e l'elenco dei subfornitori?",
          "Ci sono trasferimenti fuori dallo Spazio economico europeo, con quali garanzie?",
          "Come esporto o cancello i dati di un paziente, e cosa succede se smetto?",
          "Quali certificazioni avete e cosa coprono esattamente?",
        ],
      },
      {
        heading: "E con EasyPhysio?",
        paragraphs: [
          "I dati sanitari sono ospitati in Francia da un fornitore certificato HDS, una certificazione francese. Il paziente può esportare i suoi dati o cancellare il suo account. Non pubblichiamo ancora un contratto pronto sul trattamento dei dati: scrivi a contact@easyphysio.fr prima di invitare un paziente vero. Altri dettagli nella pagina [software di esercizi](/it/software-esercizi-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "Devo nominare un DPO?",
        a: "Il Garante indica che il singolo professionista non è tenuto a farlo per la propria attività, perché non è un trattamento su larga scala. Per studi e strutture più grandi valuta il caso.",
      },
      {
        q: "Posso mandare gli esercizi con una chat personale?",
        a: "Meglio evitarlo: quel canale tratta dati sulla salute. Senza sapere dove finiscono e senza un contratto con il fornitore è difficile giustificarlo: usa uno strumento che puoi documentare.",
      },
      {
        q: "L'informativa va data anche se non chiedo il consenso?",
        a: "Sì. Sono due obblighi distinti: anche quando il consenso non serve, l'informativa resta obbligatoria.",
      },
    ],
    sources: [
      {
        label: "Garante privacy: provvedimento 7 marzo 2019, n. 55, chiarimenti in ambito sanitario",
        url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9091942",
      },
      {
        label: "EUR-Lex: Regolamento (UE) 2016/679, GDPR",
        url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32016R0679",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "pubblicita-fisioterapista-regole",
    country: "Italia",
    metaTitle: "Pubblicità del fisioterapista: cosa puoi fare",
    description:
      "Legge 145/2018, comma 525: informazione sì, offerte, sconti e promozioni no. Cosa controllare su sito, social e volantini.",
    title: "Pubblicità del fisioterapista: le regole",
    answer:
      "Puoi informare sulla tua attività, ma senza elementi attrattivi o suggestivi. La legge esclude espressamente offerte, sconti e promozioni che possano portare a un ricorso improprio ai trattamenti sanitari.",
    sections: [
      {
        heading: "Cosa dice la legge",
        paragraphs: [
          "Il comma 525 della legge 145/2018, riscritto dall'art. 6 del DL 69/2023, riguarda le strutture sanitarie private e gli iscritti agli albi delle professioni sanitarie. Le loro comunicazioni possono contenere solo le informazioni previste dall'art. 2, comma 1, del DL 223/2006, utili a una corretta informazione sanitaria.",
          "Se le regole sono violate, il comma 536 prevede che gli Ordini procedano in via disciplinare e segnalino i fatti all'AGCOM.",
        ],
      },
      {
        heading: "Controlla prima di pubblicare",
        table: {
          columns: ["Elemento", "Cosa fare", "Fonte"],
          rows: [
            ["Sconti, offerte, promozioni", "Toglili", "Legge 145/2018, comma 525"],
            ["Promesse di guarigione o risultati", "Non creare false aspettative", "Codice deontologico AIFI, art. 8"],
            ["Titoli, competenze, servizi", "Dati veri e verificabili", "Codice deontologico AIFI, art. 42"],
            ["Prodotti commerciali", "Non dare il tuo patrocinio senza l'approvazione prevista", "Codice deontologico AIFI, art. 43"],
            ["Compenso", "Comunicalo al paziente prima e ottieni il suo consenso", "Codice deontologico AIFI, art. 23"],
          ],
        },
        paragraphs: [
          "Il codice deontologico pubblicato sul sito FNOFI è quello approvato dall'AIFI nel 2011. Controlla se il tuo Ordine ha indicazioni più recenti.",
        ],
      },
      {
        heading: "Se parli di un'app ai tuoi pazienti",
        paragraphs: [
          "Spiega al singolo paziente cos'è, cosa costa e che può scegliere altro, senza presentarla come garanzia di risultato e senza farne pubblicità. Puoi guardare prima la nostra [demo](/demo) e la pagina [software di esercizi](/it/software-esercizi-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "Posso offrire la prima seduta gratis o scontata?",
        a: "Non pubblicizzarla: la legge esclude dalle comunicazioni offerte, sconti e promozioni. Per casi particolari di prestazioni gratuite chiedi al tuo Ordine.",
      },
      {
        q: "Vale anche per i social?",
        a: "Sì: la legge parla di comunicazioni informative, senza distinguere il mezzo. Tratta sito, social e volantini con la stessa prudenza.",
      },
      {
        q: "Posso pubblicare le recensioni dei pazienti?",
        a: "Nelle fonti citate qui non abbiamo trovato una regola specifica sulle recensioni. Chiedi al tuo Ordine, e non pubblicare dati sulla salute di un paziente.",
      },
    ],
    sources: [
      {
        label: "Gazzetta Ufficiale n. 136 del 13 giugno 2023: DL 69/2023, art. 6",
        url: "https://www.gazzettaufficiale.it/eli/gu/2023/06/13/136/sg/pdf",
      },
      {
        label: "OMCeO Reggio Emilia: normativa sull'informazione sanitaria (commi 525 e 536)",
        url: "https://odmeo.re.it/wp-content/uploads/2025/03/Documentazione-normativainformazionesanitaria-agg20-2-2025.pdf",
      },
      { label: "FNOFI: normative e codice deontologico", url: "https://www.fnofi.it/normative" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "confronto-app-esercizi-fisioterapia",
    country: "Italia",
    metaTitle: "App esercizi fisioterapia: confronto prezzi",
    description:
      "Prezzi di app per programmi di esercizi letti sul sito di ogni fornitore il 25 dicembre 2026, e come scegliere per il tuo studio.",
    title: "App di esercizi per fisioterapisti: il confronto",
    answer:
      "Dipende da cosa ti serve. Per programmi di esercizi puoi confrontare Physiopass, che ha un piano gratuito, Corpore, Physitrack, Rehab My Patient ed EasyPhysio, gratis per il fisioterapista ma a pagamento per il paziente dopo la fase pilota.",
    note: "La tabella è pubblicata da EasyPhysio, uno dei prodotti confrontati. Prezzi letti sul sito di ogni fornitore il 25 dicembre 2026; possono essere cambiati.",
    sections: [
      {
        heading: "Prezzi pubblicati",
        table: {
          columns: ["Prodotto", "Prezzo pubblicato", "Prova o piano gratuito", "Da sapere"],
          rows: [
            ["Physiopass", "Pro a 14,99 € al mese", "Piano gratuito con limiti su esercizi, programmi e video personali", "Sito in italiano; il paziente non crea un account"],
            ["Corpore", "Standard 9,99 € e Premium 19,99 € al mese", "14 giorni", "Sito in italiano; agenda e logo nel Premium"],
            ["Physitrack (esercizi a casa)", "23,99 dollari USA al mese, imposte escluse", "2 settimane", "Prezzo per chi è fuori dall'eurozona; quello in euro non compare nella pagina letta"],
            ["Rehab My Patient (individuale)", "11,42 sterline al mese o 123,34 all'anno", "14 giorni", "Lingue indicate: inglese, polacco, spagnolo"],
            ["EasyPhysio", "Gratis per il fisioterapista; il paziente paga dopo la fase pilota", "Il fisioterapista non paga", "Circa 100 esercizi tra cui scegliere"],
          ],
        },
        paragraphs: [
          "La valuta, le imposte e le offerte possono cambiare da un paese all'altro: controlla l'importo finale sul sito del fornitore.",
        ],
      },
      {
        heading: "Come scegliere",
        bullets: [
          "Vuoi provare senza spendere e consegnare una scheda con codice QR: il piano gratuito di Physiopass.",
          "Vuoi anche l'agenda insieme alle schede: guarda il Premium di Corpore.",
          "Vuoi seguire aderenza e dolore e scrivere al paziente, senza pagare tu: EasyPhysio, accettando che il paziente paghi l'accesso e che la libreria sia più piccola.",
          "Ti serve un gestionale con fatture e Sistema TS: questa tabella non confronta gestionali, cercane uno a parte.",
        ],
      },
      {
        heading: "Il costo per il paziente",
        paragraphs: [
          "Con EasyPhysio i pazienti non pagano nulla fino al {pilot}. Dopo, l'accesso costa tra {low} € e {high} € al mese in base al vincolo, con {trial} giorni di prova al primo abbonamento. Se scegli un prezzo per il tuo programma (quello proposto è {kine} €), si paga a parte nei mesi in cui lo aggiorni.",
          "Prima di scegliere, fai a ogni fornitore le domande della guida su [privacy e fisioterapia](/it/privacy-gdpr-fisioterapista). Per vedere la nostra app, apri la [demo](/demo).",
        ],
      },
    ],
    faq: [
      {
        q: "Esiste un'app di esercizi per fisioterapisti gratis?",
        a: "Sì: Physiopass pubblicizza un piano gratuito con dei limiti. EasyPhysio è gratis per il fisioterapista; il paziente non paga nella fase pilota, poi paga il suo accesso.",
      },
      {
        q: "Perché non ci sono altri prodotti?",
        a: "È una selezione: abbiamo messo solo prezzi letti sul sito del fornitore nel giorno del controllo.",
      },
    ],
    sources: [
      { label: "Physiopass", url: "https://www.physiopass.eu/it/" },
      { label: "Corpore", url: "https://corpore.fit/" },
      { label: "Physitrack: prezzi", url: "https://www.physitrack.com/it/physitrack-pricing" },
      { label: "Rehab My Patient: prezzi", url: "https://www.rehabmypatient.com/pricing" },
    ],
  },
];
