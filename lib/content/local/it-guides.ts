import type { LocalPage } from "./index";

// Guide italiane per fisioterapisti. Fonti lette il 2026-12-25.
export const itGuides: LocalPage[] = [
  {
    checked: "2026-12-25",
    slug: "regime-forfettario-fisioterapista",
    country: "Italia",
    metaTitle: "Regime forfettario per fisioterapisti: limiti e calcolo",
    description: "Limite di 85.000 €, soglia dei 100.000 €, aliquota al 15% o 5% e coefficiente del 78%: come funziona il forfettario per un fisioterapista, con le fonti.",
    title: "Regime forfettario per fisioterapisti: limiti, aliquote e calcolo del reddito",
    answer:
      "Un fisioterapista libero professionista può usare il forfettario se l'anno prima non ha superato 85.000 € di compensi. Si paga un'imposta sostitutiva del 15% (5% nei primi cinque anni, a certe condizioni) su un reddito calcolato a percentuale: per le attività sanitarie il coefficiente è il 78%, meno i contributi previdenziali obbligatori versati.",
    sections: [
      {
        heading: "Le soglie da tenere d'occhio",
        table: {
          columns: ["Regola", "Cosa succede", "Fonte"],
          rows: [
            ["Compensi fino a 85.000 €", "Puoi restare nel forfettario l'anno successivo (con più codici ATECO si sommano)", "Agenzia delle Entrate"],
            ["Compensi oltre 100.000 €", "Esci subito, nello stesso anno, e l'IVA diventa dovuta", "Agenzia delle Entrate"],
            ["Spese per collaboratori e dipendenti oltre 20.000 €", "Non puoi usare il regime", "Agenzia delle Entrate"],
            ["Redditi da lavoro dipendente oltre la soglia", "Causa di esclusione (30.000 €, alzata a 35.000 € per il 2025 e il 2026); non conta se il rapporto è cessato", "Agenzia delle Entrate"],
          ],
        },
      },
      {
        heading: "Un esempio di calcolo",
        paragraphs: [
          "Su 30.000 € incassati, il reddito teorico è il 78%, cioè 23.400 €. Da lì si tolgono i contributi previdenziali obbligatori pagati nell'anno; sul risultato si applica il 15% o il 5%. Le spese reali (affitto, attrezzatura, software) non si deducono una per una: sono già comprese nella percentuale.",
          "Questo è il punto che molti confronti saltano: se i tuoi costi veri superano il 22% degli incassi, il forfettario può non essere conveniente. Il conto va fatto con il commercialista.",
        ],
      },
      {
        heading: "Il 5% dei primi cinque anni",
        paragraphs: [
          "L'aliquota ridotta spetta a chi avvia una nuova attività se non ne ha esercitata un'altra nei tre anni precedenti e se non si tratta della semplice continuazione di un lavoro già svolto. Un tirocinio obbligatorio o la pratica professionale seguono regole proprie: verificalo prima di aprire la partita IVA.",
        ],
      },
      {
        heading: "Fattura e marca da bollo",
        paragraphs: [
          "Nel forfettario non addebiti IVA. Per le regole sulla fattura sanitaria e sul Sistema TS leggi [la guida sulla fattura](/it/fattura-fisioterapista-iva-sistema-ts); per il bollo, [la guida sulla marca da bollo](/it/marca-da-bollo-fattura-fisioterapista).",
        ],
      },
    ],
    faq: [
      { q: "Sono dipendente e voglio aprire la partita IVA: posso usare il forfettario?", a: "Dipende dal reddito da lavoro dipendente dell'anno precedente (soglia 35.000 € per il 2025 e il 2026) e dal fatto che non lavori prevalentemente per il tuo datore di lavoro attuale o per uno degli ultimi due anni. Restano poi le regole del tuo contratto sull'incompatibilità." },
      { q: "Il limite di 85.000 € si conta sulle fatture o sugli incassi?", a: "Il forfettario guarda a ricavi e compensi percepiti: per un professionista contano gli incassi dell'anno." },
    ],
    sources: [
      { label: "Agenzia delle Entrate, regime forfetario (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/regime-forfetario-le-regole-2020-/infogen-regime-forfetario-le-regole-2020-" },
      { label: "Legge 190/2014, allegato 4: coefficienti di redditività, sito Agenzia delle Entrate (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/20143/241208/allegato+4.pdf/d69be7fc-b18a-3c73-bd2e-b0f3c1970218" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "contributi-gestione-separata-fisioterapista",
    country: "Italia",
    metaTitle: "Gestione Separata 2026 per fisioterapisti: aliquota e minimale",
    description: "Aliquota 26,07% o 24%, massimale, minimale e anno intero di contributi: i numeri INPS 2026 per il fisioterapista con partita IVA.",
    title: "Contributi INPS 2026 per il fisioterapista con partita IVA",
    answer:
      "Il fisioterapista libero professionista senza altra copertura previdenziale versa alla Gestione Separata INPS il 26,07% del reddito nel 2026. Chi è già pensionato o assicurato altrove versa il 24%. Per avere accreditato l'anno intero serve un reddito di almeno 18.808 €.",
    sections: [
      {
        heading: "I numeri del 2026",
        table: {
          columns: ["Voce", "Importo", "Fonte"],
          rows: [
            ["Aliquota senza altra copertura", "26,07% (25% IVS, 0,72% aggiuntiva, 0,35% ISCRO)", "Circolare INPS n. 8/2026"],
            ["Aliquota per pensionati o assicurati altrove", "24%", "Circolare INPS n. 8/2026"],
            ["Massimale di reddito", "122.295 €", "Circolare INPS n. 8/2026"],
            ["Minimale per l'accredito di 12 mesi", "18.808 € (contributo 4.903,25 € al 26,07%, 4.513,92 € al 24%)", "Circolare INPS n. 8/2026"],
          ],
        },
      },
      {
        heading: "Che cosa significa il minimale",
        paragraphs: [
          "Il minimale non è un contributo fisso da pagare: in Gestione Separata paghi in percentuale su quello che guadagni. Serve però per contare gli anni: con un reddito più basso ti vengono accreditati meno mesi di anzianità contributiva. Un primo anno da 9.000 € di reddito, per esempio, vale circa metà anno.",
        ],
      },
      {
        heading: "Quanto mettere da parte",
        paragraphs: [
          "Nel forfettario il 26,07% si calcola sul reddito, cioè sul 78% degli incassi, non sull'intero incasso. Su 30.000 € incassati il reddito teorico è 23.400 € e il contributo circa 6.100 €, prima dell'imposta. Chiedi al commercialista il calendario di acconti e saldo, soprattutto per il primo anno.",
        ],
      },
    ],
    faq: [
      { q: "Il fisioterapista ha una cassa professionale propria?", a: "La circolare INPS si applica ai professionisti senza una cassa di categoria, come il fisioterapista con partita IVA: per questo versa in Gestione Separata." },
      { q: "I contributi si deducono nel forfettario?", a: "Sì. I contributi previdenziali obbligatori versati si tolgono dal reddito calcolato con il coefficiente, prima di applicare l'imposta sostitutiva." },
    ],
    sources: [
      { label: "INPS, circolare n. 8 del 3 febbraio 2026 (letto il 25/12/2026)", url: "https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/02/Circolare_15153/Allegati/16573_Circolare-numero-8-del-03-02-2026.pdf" },
      { label: "Agenzia delle Entrate, regime forfetario (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/regime-forfetario-le-regole-2020-/infogen-regime-forfetario-le-regole-2020-" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "detrazione-spese-fisioterapia-cosa-serve-al-paziente",
    country: "Italia",
    metaTitle: "Detrazione fisioterapia 19%: ricetta, fattura, pagamento",
    description: "Il paziente chiede se può detrarre la fisioterapia: franchigia di 129,11 €, ricetta non necessaria, pagamento tracciabile. Cosa scrivere in fattura.",
    title: "Detrazione della fisioterapia: cosa serve al tuo paziente",
    answer:
      "La fisioterapia eseguita da un fisioterapista si detrae al 19% sulla parte che supera 129,11 € di spese sanitarie nell'anno, anche senza prescrizione medica. In uno studio privato non convenzionato il paziente deve pagare con un mezzo tracciabile, e la fattura deve far capire che la prestazione è sanitaria.",
    sections: [
      {
        heading: "Che cosa scrivere sulla fattura",
        bullets: [
          "La tua qualifica di fisioterapista e la natura sanitaria della prestazione, per esempio \"seduta di fisioterapia\" o \"rieducazione funzionale\", non una voce generica.",
          "Nome e codice fiscale del paziente e, se chi paga è un'altra persona (un genitore per un figlio), chi ha sostenuto la spesa.",
          "Il metodo di pagamento, per ricordare a te e al paziente che il contante fa perdere la detrazione.",
        ],
      },
      {
        heading: "Tracciabile: che cosa vale",
        paragraphs: [
          "Bonifico, carta, bancomat e assegno sono tracciabili. L'obbligo vale dal 2020 per le prestazioni private; non vale per medicinali, dispositivi medici e prestazioni rese da strutture pubbliche o accreditate con il Servizio sanitario nazionale.",
          "Dillo al paziente prima della prima seduta, non quando ti porge le banconote: a fine anno non si può rimediare.",
        ],
      },
      {
        heading: "Un caso diverso: massofisioterapisti",
        paragraphs: [
          "La guida dell'Agenzia delle Entrate tratta i massofisioterapisti con condizioni particolari. Se lavori con un titolo diverso da quello di fisioterapista, leggi quella parte prima di rassicurare il paziente.",
        ],
      },
      {
        heading: "Che cosa passa al Sistema TS",
        paragraphs: [
          "I dati delle spese sanitarie vanno al Sistema Tessera Sanitaria per la dichiarazione precompilata, salvo opposizione del paziente. Scadenze e IVA sono nella [guida sulla fattura](/it/fattura-fisioterapista-iva-sistema-ts). Dal 2027 le norme fiscali sono riordinate in testi unici: controlla la versione aggiornata della guida dell'Agenzia.",
        ],
      },
    ],
    faq: [
      { q: "Serve la ricetta del medico per detrarre?", a: "No per le prestazioni del fisioterapista, che è tra le professioni sanitarie del DM 29 marzo 2001. La regola fiscale non decide però quando serve una prescrizione per curare: leggi [la guida su prescrizione e accesso diretto](/it/prescrizione-medica-fisioterapista)." },
      { q: "La detrazione vale anche per gli esercizi a casa?", a: "Vale per prestazioni sanitarie fatturate. L'abbonamento a un'app di esercizi non è di per sé una prestazione del fisioterapista: non promettere al paziente che sia detraibile." },
    ],
    sources: [
      { label: "Agenzia delle Entrate, Le agevolazioni fiscali sulle spese sanitarie, dicembre 2024 (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/d/guest/le-agevolazioni_fiscali_sulle_spese_sanitarie" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "preventivo-fisioterapista-compenso",
    country: "Italia",
    metaTitle: "Preventivo del fisioterapista: obbligo e cosa indicare",
    description: "Nessun tariffario obbligatorio, ma il compenso va comunicato prima con un preventivo scritto o digitale. Le voci richieste dalla legge e un modello.",
    title: "Preventivo del fisioterapista: cosa dire al paziente prima di iniziare",
    answer:
      "Le tariffe delle professioni regolamentate sono state abolite nel 2012: il prezzo lo decidi tu. In cambio devi concordarlo quando prendi l'incarico e comunicarlo prima con un preventivo di massima, in forma scritta o digitale, con le voci di costo e i dati della tua polizza.",
    sections: [
      {
        heading: "Che cosa chiede la legge",
        bullets: [
          "Il grado di complessità dell'incarico e le informazioni sugli oneri prevedibili fino alla fine.",
          "Gli estremi della polizza assicurativa per i danni provocati nell'attività.",
          "La misura del compenso, indicata con le singole voci, comprese spese, oneri e contributi.",
        ],
      },
      {
        heading: "Modello di preventivo da copiare",
        table: {
          columns: ["Voce", "Da compilare"],
          rows: [
            ["Professionista", "Nome, partita IVA, iscrizione all'albo"],
            ["Polizza", "Compagnia, numero, scadenza"],
            ["Prestazione", "Valutazione iniziale e numero di sedute previste, rivedibile"],
            ["Compenso", "Prezzo per seduta e totale indicativo"],
            ["Costi aggiuntivi", "Domicilio, materiali, marca da bollo"],
            ["Pagamento", "Mezzi accettati, meglio tracciabili; quando si paga"],
            ["Disdette", "Preavviso richiesto e cosa succede se manca"],
            ["Data e firma del paziente", ""],
          ],
        },
        paragraphs: [
          "È un modello di partenza, non un testo verificato da un avvocato. Il codice deontologico AIFI, che vincola i suoi associati, chiede anche di far conoscere in anticipo l'onorario e di acquisire il consenso.",
        ],
      },
      {
        heading: "Quanto chiedere",
        paragraphs: [
          "Non esiste un prezzo ufficiale per la seduta privata, e i ticket del Servizio sanitario non sono un riferimento per il privato. Parti dai tuoi costi: affitto, contributi al 26,07%, assicurazione, formazione e ore che non fatturi (telefonate, preparazione, programmi a casa). Il tempo dedicato a scrivere e seguire il programma di esercizi va previsto nel prezzo oppure messo come voce a parte, dichiarata nel preventivo.",
        ],
      },
    ],
    faq: [
      { q: "Il preventivo deve essere firmato?", a: "La legge chiede che il compenso sia reso noto prima, in forma scritta o digitale. La firma non è indicata come condizione, ma è il modo più semplice di dimostrare che il paziente lo ha ricevuto." },
      { q: "Posso cambiare il numero di sedute?", a: "Sì, il preventivo è di massima. Se il percorso cambia, aggiornalo e avvisa il paziente prima di superare quanto concordato." },
    ],
    sources: [
      { label: "DL 1/2012, art. 9, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-01-24;1~art9" },
      { label: "AIFI, codice deontologico, art. 23 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "assicurazione-rc-fisioterapista",
    country: "Italia",
    metaTitle: "Assicurazione RC fisioterapista: obbligo e massimali minimi",
    description: "Libero professionista o dipendente: chi deve assicurarsi, 1.000.000 € per sinistro, triplo annuo (DM 232/2023) e il legame con i crediti ECM.",
    title: "Assicurazione RC del fisioterapista: chi deve averla e con quali massimali",
    answer:
      "Il fisioterapista libero professionista deve avere una polizza di responsabilità civile. Per chi non fa chirurgia, ortopedia, anestesia o parto il massimale minimo è 1.000.000 € per sinistro e almeno il triplo per anno. Il dipendente di una struttura paga a proprie spese una copertura per la colpa grave.",
    sections: [
      {
        heading: "Secondo come lavori",
        table: {
          columns: ["Situazione", "Copertura richiesta", "Norma"],
          rows: [
            ["Libera professione, studio proprio o a domicilio", "Polizza RC del professionista, massimale minimo 1.000.000 € per sinistro, triplo per anno", "L. 24/2017 art. 10, c. 2; DM 232/2023 art. 4"],
            ["Dipendente o collaboratore di una struttura", "La struttura è assicurata; tu aggiungi a tue spese la copertura per colpa grave", "L. 24/2017 art. 10, c. 1 e 3"],
            ["Libera professione con contratto diretto con il paziente dentro una struttura", "Vale la tua polizza: leggi bene che cosa copre quella della struttura", "L. 24/2017 art. 10, c. 2"],
          ],
        },
      },
      {
        heading: "Cose da controllare nel contratto",
        bullets: [
          "Il massimale per sinistro e quello annuale, non solo il premio.",
          "Il periodo coperto: fatti precedenti e richieste presentate dopo la fine della polizza.",
          "Le attività dichiarate: domicilio, attività sportiva, sedute a distanza.",
          "La tua regolarità ECM: la FNOFI avverte che per chi non ha almeno il 70% dei crediti del triennio 2023-2025 le compagnie, da aprile 2026, possono non riconoscere la copertura.",
        ],
        paragraphs: ["I massimali sono un minimo di legge e possono essere rivisti con decreto. Si può aderire anche a polizze collettive offerte da ordini o associazioni."],
      },
      {
        heading: "Trasparenza verso il paziente",
        paragraphs: [
          "Gli estremi della polizza vanno indicati nel [preventivo](/it/preventivo-fisioterapista-compenso). Il DM 232/2023 richiama anche gli obblighi di pubblicità e trasparenza previsti per strutture e professionisti.",
        ],
      },
    ],
    faq: [
      { q: "La polizza inclusa nella quota di un'associazione basta?", a: "Solo se rispetta massimali e condizioni richiesti e copre le attività che svolgi. Chiedi il certificato con il tuo nome e leggilo." },
      { q: "Gli esercizi che il paziente fa a casa sono coperti?", a: "Dipende dalla polizza. Chiedi per iscritto se la copertura include i programmi a domicilio e l'eventuale uso di software." },
    ],
    sources: [
      { label: "L. 24/2017, art. 10, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2017-03-08;24~art10" },
      { label: "DM 232/2023, Gazzetta Ufficiale n. 51 del 1° marzo 2024 (letto il 25/12/2026)", url: "https://www.gazzettaufficiale.it/eli/gu/2024/03/01/51/sg/pdf" },
      { label: "FNOFI, FAQ ECM, aprile 2026 (letto il 25/12/2026)", url: "https://www.fnofi.it/ofi-marche/wp-content/uploads/sites/22/2022/10/FAQ_ECM_Referenti_ECM_aprile_2026_def.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "ecm-fisioterapisti-2026-2028",
    country: "Italia",
    metaTitle: "ECM fisioterapisti 2026-2028: crediti, riduzioni, sanzioni",
    description: "150 crediti nel triennio, fino al 20% in autoformazione, riduzioni per chi era in regola e conseguenze sull'assicurazione: le FAQ FNOFI riassunte.",
    title: "ECM per fisioterapisti, triennio 2026-2028: quanti crediti servono davvero",
    answer:
      "Il fabbisogno resta di 150 crediti nel triennio, ma il tuo può essere più basso: ci sono riduzioni per come hai chiuso il 2023-2025, per il dossier formativo e altro. L'autoformazione vale al massimo per il 20%. Controlla la tua posizione sul portale Co.Ge.A.P.S. con SPID o CIE.",
    sections: [
      {
        heading: "Le riduzioni principali per il 2026-2028",
        table: {
          columns: ["Condizione", "Riduzione", "Fonte"],
          rows: [
            ["121-150 crediti nel 2023-2025", "30 crediti", "FAQ FNOFI, aprile 2026"],
            ["80-120 crediti nel 2023-2025", "15 crediti", "FAQ FNOFI, aprile 2026"],
            ["Costruzione del dossier formativo individuale", "40 crediti (non cumulabile con quello di gruppo)", "FAQ FNOFI, aprile 2026"],
            ["Dossier di gruppo", "30 crediti", "FAQ FNOFI, aprile 2026"],
            ["Dossier 2023-2025 soddisfatto", "20 crediti", "FAQ FNOFI, aprile 2026"],
          ],
        },
        paragraphs: ["Esistono altre riduzioni, legate ai trienni precedenti e ai corsi su vaccini e strategie vaccinali, oltre a esoneri ed esenzioni. Il conteggio esatto è quello del portale."],
      },
      {
        heading: "Se sei indietro",
        paragraphs: [
          "La FNOFI scrive che il termine per regolarizzare i trienni dal 2014-2016 al 2023-2025 è stato prorogato al 31 dicembre 2028. Le sanzioni disciplinari possibili vanno dall'avvertimento alla radiazione nei casi più gravi. L'effetto assicurativo invece è già in corso: sotto il 70% del triennio 2023-2025 la compagnia può non far valere la copertura.",
        ],
      },
      {
        heading: "Un piano semplice",
        bullets: [
          "Oggi: scarica la posizione dal portale e controlla che i corsi fatti risultino.",
          "Entro l'anno: compila il dossier formativo individuale, che da solo vale più di ogni altra riduzione.",
          "Poi: distribuisci i corsi nel triennio invece di concentrarli nell'ultimo semestre.",
        ],
      },
    ],
    faq: [
      { q: "Sono iscritto a due Ordini: devo fare il doppio?", a: "No. CoGeAPS ti riconosce dal codice fiscale e il fabbisogno resta 150 crediti, meno eventuali riduzioni." },
      { q: "Un corso fatto non compare: che cosa faccio?", a: "Puoi inserirlo tu nel portale Co.Ge.A.P.S. o chiedere aiuto alla segreteria del tuo Ordine." },
    ],
    sources: [
      { label: "FNOFI, FAQ ECM, aprile 2026 (letto il 25/12/2026)", url: "https://www.fnofi.it/ofi-marche/wp-content/uploads/sites/22/2022/10/FAQ_ECM_Referenti_ECM_aprile_2026_def.pdf" },
      { label: "Ordine Fisioterapisti Umbria, lettera sulla situazione ECM (letto il 25/12/2026)", url: "https://www.fnofi.it/ofi-umbria/wp-content/uploads/sites/38/2025/10/Lettera-ECM_signed_signed.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "prescrizione-medica-fisioterapista",
    country: "Italia",
    metaTitle: "Fisioterapista senza ricetta: che cosa dice il DM 741",
    description: "Il profilo del 1994 parla di diagnosi e prescrizioni del medico e di attività svolta in autonomia. Cosa dire al paziente senza promettere l'accesso diretto.",
    title: "Serve la prescrizione medica per il fisioterapista?",
    answer:
      "Il profilo professionale (DM 741/1994) dice che il fisioterapista opera \"in riferimento alla diagnosi ed alle prescrizioni del medico\" e, nell'ambito delle sue competenze, pratica autonomamente attività terapeutica. Non abbiamo trovato una legge che istituisca in modo esplicito l'accesso diretto, e il tema resta discusso. Ai fini della detrazione fiscale la ricetta invece non serve.",
    sections: [
      {
        heading: "Tre domande diverse che si confondono",
        table: {
          columns: ["Domanda", "Risposta breve", "Fonte"],
          rows: [
            ["Posso curare senza ricetta?", "Il DM 741 cita diagnosi e prescrizioni del medico: per i casi concreti chiedi parere al tuo Ordine", "DM 741/1994, art. 1"],
            ["Il paziente può detrarre senza ricetta?", "Sì, per le prestazioni del fisioterapista", "Agenzia delle Entrate"],
            ["Serve l'impegnativa per il Servizio sanitario o il rimborso assicurativo?", "Sono regole a parte: dipende dalla Regione, dalla struttura o dalla polizza", "Verifica con l'ente"],
          ],
        },
      },
      {
        heading: "Come spiegarlo al paziente",
        paragraphs: [
          "Una frase onesta: \"Per la detrazione non serve la ricetta. Per il percorso di cura mi serve sapere la diagnosi del medico, portami la documentazione che hai.\" Il codice deontologico AIFI prevede del resto che la visita fisioterapica includa l'analisi della documentazione disponibile.",
          "Se in valutazione emergono segni che non quadrano con la richiesta, l'invio al medico va scritto e motivato nella tua documentazione.",
        ],
      },
      {
        heading: "Il profilo in breve",
        paragraphs: ["Secondo il DM 741 il fisioterapista elabora il programma di riabilitazione, pratica in autonomia la rieducazione funzionale, propone protesi e ausili e verifica che il metodo usato corrisponda agli obiettivi. Lavora in strutture pubbliche o private, da dipendente o da libero professionista."],
      },
    ],
    faq: [
      { q: "La FNOFI o l'AIFI sostengono l'accesso diretto?", a: "L'AIFI ha pubblicato nel 2017 una presa di posizione favorevole e la FNOFI documenti sull'autonomia professionale. Sono posizioni delle organizzazioni, non leggi." },
    ],
    sources: [
      { label: "DM 14 settembre 1994 n. 741, copia Università di Firenze (letto il 25/12/2026)", url: "https://www.fisioterapia.unifi.it/upload/sub/corso-di-studio/norme-e-regolamenti-della-professione/decreto-14-settembre-1994.pdf" },
      { label: "Agenzia delle Entrate, guida alle spese sanitarie (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/d/guest/le-agevolazioni_fiscali_sulle_spese_sanitarie" },
      { label: "AIFI, codice deontologico, art. 14 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "iscrizione-albo-fisioterapisti",
    country: "Italia",
    metaTitle: "Albo fisioterapisti: iscrizione obbligatoria per esercitare",
    description: "Senza iscrizione all'albo non si può esercitare, in nessuna forma. Requisiti e cosa verificare prima di aprire lo studio o assumere un collega.",
    title: "Iscrizione all'albo dei fisioterapisti: chi deve farla e quando",
    answer:
      "Per esercitare da fisioterapista, in qualunque forma, serve l'iscrizione all'albo: vale per il libero professionista, il dipendente e il collaboratore. Dal 2022 i fisioterapisti hanno un proprio Ordine (DM 183/2022), con federazione nazionale FNOFI.",
    sections: [
      {
        heading: "I requisiti per iscriversi",
        bullets: [
          "Pieno godimento dei diritti civili.",
          "Titolo richiesto e abilitazione all'esercizio in Italia.",
          "Residenza, domicilio o esercizio della professione nel territorio dell'Ordine a cui ti iscrivi.",
          "Per titoli esteri valgono le norme sul riconoscimento delle qualifiche (D.Lgs. 206/2007).",
        ],
      },
      {
        heading: "Prima di aprire o di assumere",
        paragraphs: [
          "Controlla il numero di iscrizione tuo e di chi lavora con te: comparirà su [preventivo](/it/preventivo-fisioterapista-compenso) e pubblicità, e le assicurazioni lo chiedono. Chi si stabilisce all'estero può chiedere di restare iscritto in Italia.",
          "Nella comunicazione puoi indicare titoli e specializzazioni reali; le regole sulla pubblicità sanitaria sono nella [guida dedicata](/it/pubblicita-fisioterapista-regole).",
        ],
      },
    ],
    faq: [
      { q: "Un laureato in attesa di iscrizione può già visitare pazienti?", a: "La legge richiede l'iscrizione all'albo per l'esercizio della professione. Aspetta che l'iscrizione sia deliberata." },
    ],
    sources: [
      { label: "DLCPS 233/1946, art. 5, come riscritto dalla L. 3/2018 (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo.capo.provvisorio.dello.stato:1946-09-13;233~art5" },
      { label: "DM 8 settembre 2022 n. 183, copia del testo in Gazzetta Ufficiale (letto il 25/12/2026)", url: "https://www.fiscoetasse.com/files/15396/decreto-albo-fisioterapisti.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "partita-iva-fisioterapista-ateco",
    country: "Italia",
    metaTitle: "Partita IVA fisioterapista: codice ATECO 86.95.00 e passi",
    description: "Il codice ATECO del fisioterapista è 86.95.00. Ordine, partita IVA, Gestione Separata, assicurazione e studio: la sequenza da seguire.",
    title: "Aprire la partita IVA da fisioterapista: codice ATECO e passi in ordine",
    answer:
      "Il codice ATECO 2025 per il fisioterapista è 86.95.00, attività di fisioterapia. Prima di aprire la partita IVA serve l'iscrizione all'albo. Poi scegli il regime fiscale, ti iscrivi alla Gestione Separata INPS e ti assicuri prima di vedere il primo paziente.",
    sections: [
      {
        heading: "La sequenza",
        table: {
          columns: ["Passo", "Da sapere", "Approfondisci"],
          rows: [
            ["1. Albo", "Obbligatorio per esercitare in qualunque forma", "[Iscrizione all'albo](/it/iscrizione-albo-fisioterapisti)"],
            ["2. Partita IVA", "Dichiarazione di inizio attività all'Agenzia delle Entrate, con ATECO 86.95.00", "[Regime forfettario](/it/regime-forfettario-fisioterapista)"],
            ["3. INPS", "Iscrizione alla Gestione Separata", "[Contributi 2026](/it/contributi-gestione-separata-fisioterapista)"],
            ["4. Assicurazione", "Polizza RC con massimali di legge", "[Assicurazione RC](/it/assicurazione-rc-fisioterapista)"],
            ["5. Studio o domicilio", "Autorizzazioni e regole locali", "[Aprire uno studio](/it/aprire-studio-fisioterapia-autorizzazione)"],
            ["6. Pazienti", "Informativa privacy, preventivo, fattura", "[Privacy](/it/privacy-gdpr-fisioterapista)"],
          ],
        },
      },
      {
        heading: "Perché il codice conta",
        paragraphs: [
          "Il codice ATECO determina il coefficiente di redditività del forfettario: le attività sanitarie stanno nel gruppo al 78%. Se fai anche altre attività, per esempio corsi o personal training, ognuna ha il suo codice e i ricavi si sommano per la soglia di 85.000 €.",
          "La classificazione ATECO 2025 è in vigore dal 2025: moduli e articoli più vecchi citano codici diversi per la stessa attività.",
        ],
      },
    ],
    faq: [
      { q: "Faccio anche altre attività: quale codice uso?", a: "Puoi avere più codici ATECO, uno per attività, indicando quello prevalente. Nel forfettario i ricavi si sommano per la soglia e ogni attività ha il suo coefficiente." },
    ],
    sources: [
      { label: "ISTAT, struttura ATECO 2025 (letto il 25/12/2026)", url: "https://www.istat.it/wp-content/uploads/2025/03/Struttura-ATECO-2025-italiano.pdf" },
      { label: "Legge 190/2014, allegato 4 (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/20143/241208/allegato+4.pdf/d69be7fc-b18a-3c73-bd2e-b0f3c1970218" },
      { label: "DLCPS 233/1946, art. 5 (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo.capo.provvisorio.dello.stato:1946-09-13;233~art5" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "marca-da-bollo-fattura-fisioterapista",
    country: "Italia",
    metaTitle: "Marca da bollo su fattura fisioterapia: 2 € sopra 77,47 €",
    description: "Quando serve il bollo da 2 € sulla fattura esente IVA del fisioterapista, la soglia di 77,47 €, la quietanza separata e il bollo virtuale.",
    title: "Marca da bollo sulla fattura del fisioterapista: quando serve",
    answer:
      "Su una fattura sanitaria esente IVA serve il bollo da 2 € quando l'importo supera 77,47 €. Sotto quella cifra non serve. Si può usare il contrassegno comprato in tabaccheria oppure il pagamento in modo virtuale, con autorizzazione dell'Agenzia delle Entrate.",
    sections: [
      {
        heading: "Casi pratici",
        table: {
          columns: ["Documento", "Bollo"],
          rows: [
            ["Fattura di 60 € per una seduta", "No"],
            ["Fattura di 300 € per un ciclo", "Sì, 2 €"],
            ["Ricevuta o quietanza stampata sulla fattura già bollata", "No, non serve un secondo bollo"],
            ["Quietanza in un documento separato, oltre 77,47 €", "Sì, è un atto a sé (risposta 129/2024)"],
          ],
        },
        paragraphs: ["La soglia vale per documento. Una fattura di ciclo può superarla anche se ogni seduta costa meno."],
      },
      {
        heading: "Chi paga i 2 €",
        paragraphs: [
          "Puoi addebitarli al paziente indicandoli in fattura o tenerli a tuo carico: decidi prima e scrivilo nel [preventivo](/it/preventivo-fisioterapista-compenso). Se li addebiti, chiedi al commercialista come trattarli nel forfettario.",
          "Il contrassegno va applicato sull'originale consegnato al paziente. Conserva la prova nella tua copia.",
        ],
      },
    ],
    faq: [
      { q: "E le fatture con IVA?", a: "Se la fattura è soggetta a IVA il bollo di norma non si applica. Le prestazioni del fisioterapista rivolte alla cura sono esenti: per le regole di esenzione vedi la guida sulla fattura." },
    ],
    sources: [
      { label: "Agenzia delle Entrate, risposta n. 129/2024 (letto il 25/12/2026)", url: "https://agenziaentrate.gov.it/portale/documents/20143/6193302/Risposta+n.+129_2024.pdf/8bcec98d-1b64-d4d8-1dd8-2d4ee1e9f786" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "libera-professione-fisioterapista-dipendente-ssn",
    country: "Italia",
    metaTitle: "Fisioterapista dipendente SSN: libera professione fino al 2027",
    description: "Il vincolo di esclusività è sospeso fino al 31 dicembre 2027 per le professioni sanitarie del comparto, ma serve l'autorizzazione dell'azienda.",
    title: "Fisioterapista dipendente del Servizio sanitario: posso fare libera professione?",
    answer:
      "Sì, se sei nel comparto sanità: fino al 31 dicembre 2027 le incompatibilità non si applicano fuori dall'orario di servizio. L'incarico va però autorizzato prima dal vertice della tua amministrazione, che verifica che non pesi sul lavoro e sulle liste d'attesa.",
    sections: [
      {
        heading: "Le condizioni",
        bullets: [
          "Attività fuori dall'orario di servizio.",
          "Autorizzazione preventiva del vertice dell'amministrazione di appartenenza, non un semplice avviso.",
          "L'azienda deve attestare che l'autorizzazione non compromette lo smaltimento delle liste d'attesa.",
          "Rispetto delle regole sull'orario di lavoro, comprese le ore di riposo.",
        ],
      },
      {
        heading: "Quello che resta da fare a te",
        paragraphs: [
          "La sospensione del vincolo non sostituisce il resto: [partita IVA](/it/partita-iva-fisioterapista-ateco), previdenza e [assicurazione](/it/assicurazione-rc-fisioterapista) per l'attività privata, che la copertura dell'azienda non include. Nel forfettario conta anche la soglia del reddito da lavoro dipendente.",
          "La data del 31 dicembre 2027 è quella del testo vigente al 25 dicembre 2026. È stata spostata più volte: prima di firmare contratti lunghi, controlla su Normattiva.",
        ],
      },
    ],
    faq: [
      { q: "Vale anche per i dipendenti di una clinica privata?", a: "Questa norma riguarda il personale del comparto sanità. Nel privato contano il tuo contratto collettivo e le clausole di esclusiva o di non concorrenza." },
    ],
    sources: [
      { label: "DL 127/2021, art. 3-quater, testo vigente su Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2021-09-21;127~art3quater" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "aprire-studio-fisioterapia-autorizzazione",
    country: "Italia",
    metaTitle: "Aprire uno studio di fisioterapia: serve l'autorizzazione?",
    description: "La legge nazionale chiede l'autorizzazione agli studi solo per procedure complesse o rischiose. Le regole regionali e comunali vanno controllate prima.",
    title: "Studio di fisioterapia: quando serve l'autorizzazione sanitaria",
    answer:
      "La norma nazionale (art. 8-ter del D.Lgs. 502/1992) chiede l'autorizzazione agli studi di professioni sanitarie quando sono attrezzati per chirurgia ambulatoriale o per procedure diagnostiche e terapeutiche di particolare complessità o rischio. Regioni e Comuni possono prevedere altro: la risposta vera è locale.",
    sections: [
      {
        heading: "Studio o struttura",
        paragraphs: [
          "Uno studio professionale, dove eserciti la tua professione in prima persona, non è la stessa cosa di un ambulatorio o centro organizzato con più operatori e direzione sanitaria, che segue il regime delle strutture. Il confine concreto lo fissano le norme regionali: un nome commerciale come \"centro\" può cambiare la qualificazione.",
        ],
      },
      {
        heading: "Le domande da fare prima di firmare l'affitto",
        bullets: [
          "ASL o Regione: per uno studio di fisioterapia serve autorizzazione, comunicazione o niente? Con quali requisiti minimi?",
          "Comune: la destinazione d'uso dei locali consente uno studio professionale? Servono pratiche edilizie o SCIA?",
          "Condominio: il regolamento vieta attività con pubblico?",
          "Accessibilità e sicurezza: ingresso, bagno, impianti certificati.",
          "Targa e pubblicità: cosa puoi scrivere.",
        ],
        paragraphs: ["Chiedi risposte per iscritto. La frase \"l'ha aperto così un collega\" non tiene davanti a un controllo."],
      },
      {
        heading: "E a domicilio?",
        paragraphs: ["Se lavori solo a casa dei pazienti non hai locali da autorizzare, ma restano albo, assicurazione, preventivo, fattura e privacy."],
      },
    ],
    faq: [
      { q: "Ho un macchinario particolare: cambia qualcosa?", a: "Può cambiare: la norma guarda alle procedure complesse o rischiose per il paziente. Chiedi alla ASL indicando l'apparecchio e la sua destinazione d'uso." },
    ],
    sources: [
      { label: "D.Lgs. 502/1992, art. 8-ter, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1992-12-30;502~art8ter" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "consenso-informato-fisioterapia-minorenni",
    country: "Italia",
    metaTitle: "Consenso informato in fisioterapia: adulti e minorenni",
    description: "Chi firma per un minore, che cosa deve sapere il ragazzo, quando serve lo scritto e come si revoca il consenso: L. 219/2017 e codice AIFI.",
    title: "Consenso informato in fisioterapia: che cosa fare con un paziente minorenne",
    answer:
      "Per un minore il consenso lo esprimono, o lo rifiutano, chi esercita la responsabilità genitoriale o il tutore, tenendo conto della volontà del ragazzo secondo età e maturità. Il minore ha comunque diritto a informazioni adatte a lui. In caso di conflitto decide il giudice tutelare.",
    sections: [
      {
        heading: "In pratica",
        bullets: [
          "Chiedi chi esercita la responsabilità genitoriale; con genitori separati, non dare per scontato che basti uno.",
          "Spiega al ragazzo, con parole sue, che cosa farete e che può dire se qualcosa fa male o lo mette a disagio.",
          "Scrivi nella documentazione chi ha ricevuto le informazioni, quando e che cosa è stato deciso.",
          "Il consenso si può ritirare: se succede, annotalo e interrompi.",
        ],
      },
      {
        heading: "Scritto o orale",
        paragraphs: [
          "Il codice deontologico AIFI prevede un consenso esplicito e informato, scritto quando lo richiede la legge o quando è necessario. La forma scritta resta la più facile da dimostrare, soprattutto con i minori e con le tecniche che possono provocare disagio.",
          "Il consenso alle cure non è il consenso privacy: sul trattamento dei dati leggi [privacy e GDPR](/it/privacy-gdpr-fisioterapista).",
        ],
      },
      {
        heading: "Esercizi a casa",
        paragraphs: ["Se il minore usa un'app o riceve video, di' ai genitori chi vede le risposte, dove stanno i dati e come si chiede la cancellazione. Verifica anche i limiti di età del servizio che usi."],
      },
    ],
    faq: [
      { q: "Un sedicenne può venire da solo?", a: "Può partecipare alle sedute se i genitori hanno dato il consenso al percorso, ma la legge affida a loro la decisione. Organizza il primo incontro con un genitore." },
    ],
    sources: [
      { label: "L. 219/2017, art. 3, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2017-12-22;219~art3" },
      { label: "AIFI, codice deontologico, art. 26 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "documentazione-fisioterapica-cosa-annotare",
    country: "Italia",
    metaTitle: "Scheda di valutazione fisioterapica: che cosa annotare",
    description: "Una traccia di scheda per valutazione e seguito: le voci richiamate dal codice deontologico AIFI, senza protocolli clinici, e quanto conservare.",
    title: "Scheda di valutazione fisioterapica: una traccia delle voci da annotare",
    answer:
      "Il codice deontologico AIFI chiede una documentazione chiara, tempestiva e completa, e una visita che comprenda anamnesi, valutazione clinico-funzionale e analisi della documentazione disponibile. La traccia qui sotto elenca le voci, non i test: quelli li scegli tu per il caso.",
    sections: [
      {
        heading: "Traccia da copiare",
        table: {
          columns: ["Blocco", "Voci"],
          rows: [
            ["Intestazione", "Paziente, data, professionista, inviante se presente"],
            ["Richiesta", "Che cosa vuole tornare a fare, con le sue parole"],
            ["Anamnesi e documenti", "Storia, referti visti, prescrizione o diagnosi ricevuta"],
            ["Valutazione", "Test e misure scelti, con risultato e unità"],
            ["Diagnosi fisioterapica e obiettivi", "Obiettivi concreti e data di rivalutazione"],
            ["Programma", "Sedute, lavoro a casa, chi lo ha ricevuto"],
            ["Consenso", "Informazioni date e consenso raccolto"],
            ["Seguito", "Note brevi per seduta, eventi, cambi di programma e motivo"],
          ],
        },
        paragraphs: ["Il codice chiede anche di misurare i risultati con strumenti validati: annota quale strumento usi e ripetilo nello stesso modo alla rivalutazione, altrimenti i numeri non si confrontano."],
      },
      {
        heading: "Dove tenerla",
        paragraphs: [
          "È un dato sanitario: accesso limitato, copie protette, niente fogli nel bagagliaio. Il codice civile (art. 2220) impone dieci anni per scritture contabili e fatture; i tempi di conservazione della documentazione sanitaria seguono altre regole, che cambiano con la struttura in cui lavori. Scegli una durata, scrivila nell'informativa e rispettala.",
          "EasyPhysio non è una cartella clinica: segue il programma di esercizi a casa, non sostituisce la documentazione.",
        ],
      },
    ],
    faq: [
      { q: "Va fatta una relazione finale?", a: "Il codice AIFI prevede la relazione clinica. È utile al paziente e al medico inviante: obiettivi, che cosa è stato fatto, risultati e indicazioni." },
    ],
    sources: [
      { label: "AIFI, codice deontologico, artt. 14-17 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
      { label: "Codice civile, art. 2220, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2220" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "contratto-software-responsabile-trattamento",
    country: "Italia",
    metaTitle: "Contratto art. 28 con il fornitore di software: cosa controllare",
    description: "App di esercizi, gestionale o cloud: se trattano dati dei pazienti per tuo conto serve un contratto ex art. 28 GDPR. La lista per leggerlo.",
    title: "Software e dati dei pazienti: il contratto da chiedere al fornitore",
    answer:
      "Quando un'app o un gestionale tratta i dati dei tuoi pazienti per tuo conto, il GDPR (art. 28) chiede un contratto che indichi materia, durata, finalità, tipi di dati e obblighi. Il fornitore lavora solo su tue istruzioni documentate e non ricorre ad altri fornitori senza tua autorizzazione scritta.",
    sections: [
      {
        heading: "Lista di controllo",
        table: {
          columns: ["Domanda", "Che cosa cercare"],
          rows: [
            ["Dove stanno i dati?", "Paese del server e basi per eventuali trasferimenti fuori dall'UE"],
            ["Chi altro li tocca?", "Elenco dei sub-responsabili e come ti avvisano dei cambi"],
            ["Che sicurezza?", "Cifratura, accessi, copie, registro degli incidenti"],
            ["In caso di violazione?", "In quanto tempo ti avvisano"],
            ["Quando smetti?", "Esportazione dei dati e cancellazione, con tempi"],
            ["Il paziente chiede i suoi dati?", "Come ti aiutano a rispondere"],
          ],
        },
        paragraphs: ["Se il contratto è online, salvane una copia datata. Se il fornitore non sa rispondere alla prima domanda, è una risposta."],
      },
      {
        heading: "Quando non c'è un responsabile",
        paragraphs: ["Alcuni servizi decidono loro finalità e mezzi e sono titolari autonomi: leggi come si definiscono nella loro informativa, perché cambia che cosa devi dire al paziente. Il quadro generale è in [privacy e GDPR per fisioterapisti](/it/privacy-gdpr-fisioterapista)."],
      },
    ],
    faq: [
      { q: "Vale anche per un foglio Excel nel cloud?", a: "Se contiene nomi e informazioni di salute, sì: il fornitore del cloud tratta dati per te. Le versioni gratuite per privati di molti servizi non offrono un contratto adatto." },
    ],
    sources: [
      { label: "Regolamento UE 2016/679, art. 28, EUR-Lex (letto il 25/12/2026)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32016R0679" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "app-esercizi-dispositivo-medico",
    country: "Italia",
    metaTitle: "Un'app di esercizi è un dispositivo medico? La regola MDR",
    description: "Dipende dalla destinazione d'uso dichiarata dal produttore: che cosa dice il regolamento UE 2017/745 e quali domande fare al fornitore.",
    title: "Un'app di esercizi per i pazienti è un dispositivo medico?",
    answer:
      "Dipende da che cosa dichiara il produttore. Per il regolamento UE 2017/745 un software è un dispositivo medico se il fabbricante lo destina a scopi medici; i software per stile di vita e benessere non lo sono. Il nome \"app di esercizi\" da solo non decide nulla.",
    sections: [
      {
        heading: "Che cosa guardare",
        bullets: [
          "La destinazione d'uso scritta nelle condizioni, nel manuale e nel sito: diagnosi, monitoraggio o trattamento di una malattia pesano diversamente da \"mostrare gli esercizi scelti dal fisioterapista\".",
          "Le funzioni reali: un software che calcola o suggerisce terapie sulla base dei dati del paziente è diverso da un archivio di video.",
          "Se è dichiarato dispositivo medico, chiedi classe, marcatura CE e dichiarazione di conformità.",
          "Se non lo è, chiedi su che base: una risposta scritta.",
        ],
      },
      {
        heading: "Per te, come professionista",
        paragraphs: [
          "La scelta di esercizi e la responsabilità clinica restano tue con qualsiasi strumento. Un'app non valuta il paziente e non sostituisce la seduta. Qui non diamo un giudizio sulla classificazione di un prodotto specifico, incluso il nostro: è un'analisi che va fatta sul testo del produttore.",
        ],
      },
    ],
    faq: [
      { q: "La marcatura CE vuol dire che l'app funziona meglio?", a: "No. Dice che il prodotto rispetta i requisiti della sua categoria, non che produce risultati migliori di un altro strumento." },
    ],
    sources: [
      { label: "Regolamento UE 2017/745, considerando 19 e art. 2, EUR-Lex (letto il 25/12/2026)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32017R0745" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "aderenza-esercizi-domiciliari-dati",
    country: "Italia",
    metaTitle: "Aderenza agli esercizi a casa: che cosa misurano gli studi",
    description: "Frequenza, durata, andamento nel tempo: i numeri di tre studi sull'aderenza agli esercizi domiciliari, con i loro limiti.",
    title: "Quanti pazienti fanno davvero gli esercizi a casa?",
    answer:
      "Non esiste una percentuale unica: dipende da pazienti, patologia, durata e modo di misurare. In uno studio su 184 persone con dolore cronico al collo o alla schiena, a un mese rispettava la frequenza settimanale il 60,7% e la durata della seduta il 70,9%.",
    sections: [
      {
        heading: "Tre studi, tre numeri diversi",
        table: {
          columns: ["Studio", "Chi", "Che cosa ha trovato"],
          rows: [
            ["Medina-Mirapeix 2009", "184 pazienti con dolore cervicale o lombare cronico, cure primarie", "A un mese: frequenza rispettata 60,7%, durata 70,9%"],
            ["Simek 2012", "23 studi randomizzati, programmi anticaduta per anziani", "Pienamente aderente in media il 21% (intervallo 15-29%)"],
            ["Arensman 2023", "208 persone con lombalgia in 58 studi di fisioterapia olandesi, con app di supporto", "Aderenza stabile nel 45%, in aumento nel 43%, in calo nel 12%"],
          ],
        },
        paragraphs: ["Le definizioni di \"aderente\" sono diverse, quindi i numeri non si sommano e non si confrontano. Diffida di chi cita una percentuale senza dire di quale gruppo e di quale studio."],
      },
      {
        heading: "Che cosa puoi usarne in studio",
        bullets: [
          "Nello studio del 2009 rispettare la frequenza era più probabile quando i dubbi erano stati chiariti, e la durata quando il paziente era stato seguito mentre imparava. Il numero totale di esercizi prediceva la frequenza.",
          "Nello studio olandese le caratteristiche iniziali non permettevano di prevedere chi sarebbe calato: l'andamento va guardato nel tempo, non indovinato alla prima seduta.",
          "Nella meta-analisi sugli anziani l'aderenza non risultava associata all'efficacia: non presentare \"più costante\" come garanzia di risultato. Anche un'analisi successiva dei dati olandesi non ha trovato un'associazione con funzione o dolore.",
        ],
      },
      {
        heading: "Il tuo numero vale di più",
        paragraphs: ["Scegli una definizione semplice (per esempio: sedute registrate su sedute concordate in due settimane), usala con tutti e guardala al controllo. Come raccogliere il dato è nella guida su [come sapere se il paziente fa gli esercizi](/it/come-sapere-se-il-paziente-fa-gli-esercizi)."],
      },
    ],
    faq: [
      { q: "Un'app aumenta l'aderenza?", a: "Gli studi citati qui non lo dimostrano: descrivono comportamenti, non confrontano un'app con un foglio. Un'app aiuta a vedere che cosa il paziente dichiara di fare." },
    ],
    sources: [
      { label: "Medina-Mirapeix et al., BMC Musculoskelet Disord 2009, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
      { label: "Simek et al., Prev Med 2012, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/22813920/" },
      { label: "Arensman et al., Phys Ther 2023, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/37669137/" },
      { label: "Arensman et al., BMC Musculoskelet Disord 2024, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/39090661/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "paziente-non-fa-gli-esercizi",
    country: "Italia",
    metaTitle: "Il paziente non fa gli esercizi: le barriere da chiedere",
    description: "Poca attività di partenza, scarsa fiducia, dolore, umore, mancanza di sostegno: le barriere trovate da una revisione e le domande per scoprirle.",
    title: "Il paziente non fa gli esercizi a casa: che cosa chiedere",
    answer:
      "Prima di ripetere la spiegazione, cerca l'ostacolo. Una revisione di 20 studi di buona qualità ha trovato prove solide di minore aderenza con poca attività fisica di partenza, scarsa aderenza già durante la terapia, poca fiducia in sé, depressione, ansia, senso di impotenza, poco sostegno, più barriere percepite e più dolore durante gli esercizi.",
    sections: [
      {
        heading: "Dalla barriera alla domanda",
        table: {
          columns: ["Barriera", "Domanda da fare"],
          rows: [
            ["Dolore durante gli esercizi", "Che cosa succede quando lo fai? Quanto fa male e per quanto?"],
            ["Poca fiducia", "Da 0 a 10, quanto sei sicuro di farlo questa settimana?"],
            ["Tempo e ostacoli pratici", "In quale momento preciso della giornata lo faresti? Che cosa te lo impedisce?"],
            ["Poco sostegno", "C'è qualcuno a casa che può ricordartelo o farlo con te?"],
            ["Umore e ansia", "Come stai in questo periodo? Se serve, proponi di parlarne con il medico"],
          ],
        },
        paragraphs: ["Le domande sono un modo pratico di usare i risultati della revisione: non sono un questionario validato."],
      },
      {
        heading: "Poi cambia una cosa sola",
        paragraphs: [
          "Se l'ostacolo è il tempo, riduci la richiesta. Se è il dolore o un dubbio, rivedi il movimento insieme. Una modifica per volta ti dice che cosa ha funzionato. Quali esercizi e con quale dose è una decisione clinica tua.",
        ],
      },
    ],
    faq: [
      { q: "Rimproverare funziona?", a: "La revisione non studia il rimprovero. In pratica, un paziente che si sente giudicato tende a dire che ha fatto tutto, e tu perdi l'informazione." },
    ],
    sources: [
      { label: "Jack et al., Manual Therapy 2010, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/20163979/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "come-sapere-se-il-paziente-fa-gli-esercizi",
    country: "Italia",
    metaTitle: "Come sapere se il paziente fa gli esercizi: diari e limiti",
    description: "Uno studio con sensore nascosto ha trovato che i diari sovrastimano gli esercizi. Come usare diario, domande e app sapendo che cosa misurano.",
    title: "Come sapere se il paziente fa gli esercizi (e quanto fidarsi del diario)",
    answer:
      "Puoi chiederlo, far compilare un diario o usare un'app: in tutti i casi ottieni ciò che il paziente dichiara. In uno studio su 54 adulti con dolore al ginocchio, i diari riportavano in mediana 220 esercizi contro i 176 rilevati da un sensore nascosto. Usa il dato per parlare, non per certificare.",
    sections: [
      {
        heading: "Che cosa ha visto lo studio",
        paragraphs: [
          "Per 12 settimane i partecipanti, di 45 anni o più, hanno tenuto un diario mentre un accelerometro nella cavigliera contava i movimenti. I diari sovrastimavano in modo significativo e la corrispondenza era moderata (r = 0,52). Anche l'autovalutazione da 0 a 10 ha mostrato una validità limitata.",
        ],
      },
      {
        heading: "Come raccogliere un dato più utile",
        bullets: [
          "Chiedi la registrazione subito dopo la seduta, non il venerdì a memoria.",
          "Domande brevi: fatto o non fatto, dolore, che cosa ha dato problemi.",
          "Dì in anticipo che \"non l'ho fatto\" è una risposta utile.",
          "Alla visita fai eseguire uno o due esercizi: si vede se il movimento è conosciuto.",
          "Nel tuo registro scrivi \"riferito\", non \"eseguito\".",
        ],
      },
      {
        heading: "Con EasyPhysio",
        paragraphs: [
          "Con [EasyPhysio](/it/software-esercizi-fisioterapia) assegni la seduta, il paziente segue i video, segna la seduta come fatta e indica se ha avuto dolore. Resta un dato dichiarato: non c'è telecamera né sensore. L'app è in inglese, francese, tedesco e olandese, non ancora in italiano. [Guarda la demo](/demo).",
        ],
      },
    ],
    faq: [
      { q: "Carta o app?", a: "Lo studio riguarda diari e non confronta carta e app. L'app evita il foglio perso e la compilazione all'ultimo minuto solo se il paziente la usa davvero." },
    ],
    sources: [
      { label: "Nicolson et al., JOSPT 2018, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "questionari-aderenza-esercizi",
    country: "Italia",
    metaTitle: "Questionari di aderenza agli esercizi: quali sono validati?",
    description: "Una revisione di 58 studi ha trovato 61 strumenti di autovalutazione, quasi nessuno ben testato. Che cosa scegliere in pratica.",
    title: "Scale e questionari per l'aderenza agli esercizi: ce n'è uno validato?",
    answer:
      "Una revisione del 2014 ha raccolto 61 strumenti di autovalutazione dell'aderenza in 58 studi: 29 questionari, 29 diari, 2 scale visuo-analogiche e un conteggio. Solo due avevano un risultato positivo su una proprietà psicometrica, la validità di contenuto. La maggior parte non era mai stata testata.",
    sections: [
      {
        heading: "Che cosa fare nel frattempo",
        bullets: [
          "Non presentare al paziente o al medico inviante un punteggio \"di aderenza\" come se fosse una misura validata.",
          "Usa un conteggio semplice e uguale per tutti: sedute riferite su sedute concordate, in un periodo definito.",
          "Se usi un questionario pubblicato, controlla se esiste una validazione nella lingua del paziente e nella popolazione che tratti.",
          "Tieni separati aderenza, dolore e funzione: sono tre cose diverse.",
        ],
        paragraphs: ["La revisione è del 2014: strumenti più recenti possono avere dati migliori, ma vanno verificati uno per uno prima di usarli."],
      },
    ],
    faq: [
      { q: "La scala 0-10 di quanto ha seguito il programma va bene?", a: "È comoda, ma nello studio sul ginocchio che l'ha confrontata con un sensore la sua validità era limitata. Usala come spunto di conversazione." },
    ],
    sources: [
      { label: "Bollen et al., BMJ Open 2014, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/24972606/" },
      { label: "Nicolson et al., JOSPT 2018, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "diario-del-dolore-da-stampare",
    country: "Italia",
    metaTitle: "Diario del dolore da stampare per gli esercizi a casa",
    description: "Una tabella settimanale da copiare: seduta fatta, dolore 0-10 prima e dopo, giorno seguente, note. Con istruzioni per il paziente.",
    title: "Diario del dolore per chi fa esercizi a casa (tabella da stampare)",
    answer:
      "Un diario utile sta in una pagina e si compila in un minuto: giorno, seduta fatta o no, dolore da 0 a 10 prima, dopo e il giorno seguente, e una riga di note. Copia la tabella in un documento, stampala e spiega al paziente quando compilarla.",
    sections: [
      {
        heading: "La tabella",
        table: {
          columns: ["Giorno", "Fatta? (sì/no)", "Dolore prima (0-10)", "Dolore dopo (0-10)", "Il giorno dopo (0-10)", "Note"],
          rows: [
            ["Lunedì", "", "", "", "", ""],
            ["Martedì", "", "", "", "", ""],
            ["Mercoledì", "", "", "", "", ""],
            ["Giovedì", "", "", "", "", ""],
            ["Venerdì", "", "", "", "", ""],
            ["Sabato", "", "", "", "", ""],
            ["Domenica", "", "", "", "", ""],
          ],
        },
        paragraphs: ["0 significa nessun dolore, 10 il peggiore che il paziente riesce a immaginare. Spiegalo a voce con un esempio."],
      },
      {
        heading: "Istruzioni per il paziente",
        bullets: [
          "Compila subito dopo gli esercizi, non a fine settimana.",
          "Se salti un giorno scrivi \"no\" e, se vuoi, perché.",
          "Se compare un dolore insolito o un sintomo che ti preoccupa, chiama senza aspettare la visita: decidi prima tu, fisioterapista, quali segnali indicare.",
        ],
        paragraphs: ["Il diario non è un canale di emergenza e non lo leggi in tempo reale: dillo chiaramente. E ricorda che i diari tendono a [sovrastimare gli esercizi fatti](/it/come-sapere-se-il-paziente-fa-gli-esercizi)."],
      },
    ],
    faq: [
      { q: "Serve anche la zona del dolore?", a: "Se segui più distretti, aggiungi una colonna. Più colonne metti, meno righe verranno compilate." },
    ],
    sources: [
      { label: "Nicolson et al., JOSPT 2018, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "scheda-esercizi-da-stampare-modello",
    country: "Italia",
    metaTitle: "Scheda esercizi da stampare: modello vuoto per fisioterapisti",
    description: "Modello vuoto di scheda per il paziente: che cosa fare, quante volte, quando fermarsi e come contattarti. Senza esercizi preimpostati.",
    title: "Scheda esercizi da stampare: un modello vuoto da compilare tu",
    answer:
      "Una scheda funziona quando il paziente, da solo in cucina, capisce che cosa fare. Il modello qui sotto è vuoto di proposito: gli esercizi e le dosi li scegli tu dopo la valutazione. Ha le righe che di solito mancano, cioè quando fermarsi e chi chiamare.",
    sections: [
      {
        heading: "Intestazione",
        bullets: [
          "Nome del paziente, data, tuo nome e recapito.",
          "Obiettivo in una frase, con le parole del paziente.",
          "Data del prossimo controllo.",
        ],
      },
      {
        heading: "Esercizi",
        table: {
          columns: ["Esercizio (con disegno o link al video)", "Come si fa, in due frasi", "Serie e ripetizioni", "Volte a settimana", "Attenzione a"],
          rows: [
            ["1.", "", "", "", ""],
            ["2.", "", "", "", ""],
            ["3.", "", "", "", ""],
            ["4.", "", "", "", ""],
          ],
        },
        paragraphs: ["In uno studio del 2009 il numero totale di esercizi era legato al rispetto della frequenza settimanale: pensaci prima di riempire la seconda pagina."],
      },
      {
        heading: "In fondo alla scheda",
        bullets: [
          "Fermati e chiamami se: (scrivilo tu).",
          "È normale sentire: (scrivilo tu).",
          "Per urgenze rivolgiti al medico o al 112, non a questa scheda.",
        ],
        paragraphs: ["Se la scheda contiene il nome e il motivo del percorso, è un documento sanitario: consegnala in mano o con un canale protetto."],
      },
    ],
    faq: [
      { q: "Posso usare disegni trovati online?", a: "Solo se la licenza lo permette. Le immagini di manuali, siti e altri software sono in genere protette." },
    ],
    sources: [
      { label: "Medina-Mirapeix et al., BMC Musculoskelet Disord 2009, PubMed (letto il 25/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "inviare-video-esercizi-al-paziente",
    country: "Italia",
    metaTitle: "Inviare video degli esercizi ai pazienti: privacy e consigli",
    description: "Video dimostrativo o video del paziente: cambia tutto. Che cosa chiedere prima di filmare, dove non salvare i file e le alternative.",
    title: "Inviare video degli esercizi al paziente: che cosa controllare",
    answer:
      "Un video di dimostrazione con te o con un modello consenziente è semplice da gestire. Un video in cui si vede il paziente è un dato sulla sua salute: serve sapere perché lo fai, dove finisce, chi lo vede e quando lo cancelli, e il paziente deve saperlo prima.",
    sections: [
      {
        heading: "Due video diversi",
        table: {
          columns: ["Video", "Da fare"],
          rows: [
            ["Dimostrazione generica (tu o un modello)", "Consenso scritto di chi è filmato; niente nomi nel file"],
            ["Il paziente che esegue l'esercizio", "Informativa, motivo, canale protetto, durata di conservazione, cancellazione"],
            ["Video di un altro autore trovato online", "Verifica licenza; un link non ti rende autore né responsabile del contenuto, ma la scelta di consigliarlo è tua"],
          ],
        },
      },
      {
        heading: "Prima di premere registra",
        bullets: [
          "Serve davvero filmare il paziente, o basta un video dimostrativo più due note sue?",
          "Il file resta nella galleria del telefono e nel backup automatico personale?",
          "Il servizio che lo trasporta ti offre un [contratto da responsabile del trattamento](/it/contratto-software-responsabile-trattamento)?",
          "Per un minore, chi ha dato il consenso?",
        ],
        paragraphs: ["Un video fatto bene per la dimostrazione: inquadratura fissa, tutto il corpo interessato visibile, buona luce, un movimento per file, durata breve."],
      },
      {
        heading: "Un'alternativa",
        paragraphs: ["Con [EasyPhysio](/it/software-esercizi-fisioterapia) assegni esercizi già filmati (circa 100) o ne carichi di tuoi senza filmare il paziente; lui li guarda dopo l'accesso. L'app non è ancora in italiano."],
      },
    ],
    faq: [
      { q: "Il paziente può filmarsi e mandarmi il video?", a: "Se glielo chiedi tu, il trattamento è tuo: stesse domande su canale, conservazione e cancellazione. Se decidi di non riceverli, dillo." },
    ],
    sources: [
      { label: "Regolamento UE 2016/679, artt. 9 e 28, EUR-Lex (letto il 25/12/2026)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32016R0679" },
      { label: "AIFI, codice deontologico, art. 30 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "whatsapp-pazienti-fisioterapista",
    country: "Italia",
    metaTitle: "WhatsApp con i pazienti: regole pratiche per il fisioterapista",
    description: "Che cosa mandare e che cosa no: appuntamenti, informazioni di salute, gruppi, numero personale e orari di risposta.",
    title: "WhatsApp con i pazienti: che cosa mandare e che cosa no",
    answer:
      "Per orari e spostamenti un messaggio breve è comodo. Diagnosi, referti, foto e video del paziente sono dati sulla salute: prima di riceverli su una chat devi poter spiegare base del trattamento, fornitore, conservazione e cancellazione. La scelta più semplice è tenere la clinica fuori dalla chat.",
    sections: [
      {
        heading: "Una regola da mettere nell'informativa",
        table: {
          columns: ["Messaggio", "Consiglio"],
          rows: [
            ["\"Confermiamo martedì alle 15?\"", "Va bene, senza motivo della visita"],
            ["\"Come va il ginocchio dopo ieri?\"", "Meglio un canale dedicato e protetto"],
            ["Foto, referti, video", "Non in chat; indica dove inviarli"],
            ["Gruppi di pazienti", "Evitali: mostrano numeri e il fatto di essere pazienti"],
            ["Lista broadcast con promozioni", "Serve una base per l'invio, e le regole sulla pubblicità sanitaria valgono anche qui"],
          ],
        },
      },
      {
        heading: "Organizzazione",
        bullets: [
          "Un numero di lavoro separato da quello privato.",
          "Orari di risposta dichiarati, e una frase chiara: la chat non serve per le urgenze.",
          "Blocco schermo, niente anteprime dei messaggi, attenzione al backup.",
          "Riporta nella documentazione ciò che conta per la cura, poi cancella secondo la tua regola.",
        ],
        paragraphs: ["Il codice deontologico AIFI chiede di proteggere la documentazione, sistemi informatici compresi. Il quadro GDPR è nella [guida privacy](/it/privacy-gdpr-fisioterapista); le regole sui messaggi promozionali in [quella sulla pubblicità](/it/pubblicita-fisioterapista-regole)."],
      },
    ],
    faq: [
      { q: "Basta che il paziente mi scriva per primo?", a: "No. La sua iniziativa non ti toglie gli obblighi di informazione, sicurezza e conservazione su ciò che ricevi." },
    ],
    sources: [
      { label: "Regolamento UE 2016/679, EUR-Lex (letto il 25/12/2026)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32016R0679" },
      { label: "AIFI, codice deontologico, artt. 29-30 (letto il 25/12/2026)", url: "https://aifi.net/wp-content/uploads/2019/06/Codice_Deontologico_AIFI2019.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "scegliere-app-esercizi-pazienti",
    country: "Italia",
    metaTitle: "App di esercizi per i pazienti: 8 domande prima di sceglierla",
    description: "Lingua del paziente, chi paga, video, accesso, dati, esportazione: la griglia per provare un'app di esercizi prima di proporla.",
    title: "App di esercizi per i pazienti: le domande da fare prima di proporla",
    answer:
      "Provala dalla parte del paziente, non solo dalla tua. Le domande decisive sono: è nella sua lingua, deve pagare o inserire una carta, quanti passaggi servono per la prima seduta, che cosa vedi tu dopo, e che cosa succede ai dati se smetti.",
    sections: [
      {
        heading: "La griglia",
        table: {
          columns: ["Domanda", "Come verificarla"],
          rows: [
            ["In che lingua vede tutto il paziente?", "Apri una prova come paziente, comprese e-mail e pagamenti"],
            ["Chi paga, quanto e quando?", "Leggi prezzi e rinnovo, non solo \"gratis\""],
            ["Quanti passaggi fino al primo video?", "Cronometra con un collega non esperto"],
            ["Funziona sul telefono vecchio e con poca rete?", "Prova fuori dal Wi-Fi"],
            ["Che cosa vedi tu?", "Sedute, dolore, messaggi: chiedi se sono dati dichiarati"],
            ["Gli esercizi sono quelli che usi?", "Cerca dieci esercizi che prescrivi spesso"],
            ["Dove stanno i dati?", "Chiedi il contratto art. 28"],
            ["E se smetti?", "Esportazione e cancellazione"],
          ],
        },
      },
      {
        heading: "Le risposte di EasyPhysio",
        paragraphs: [
          "Perché tu possa giudicare: [EasyPhysio](/it/software-esercizi-fisioterapia) è gratuito per il fisioterapista, ha circa 100 esercizi filmati e non è ancora in italiano (inglese, francese, tedesco, olandese). Non fa videochiamate, agenda, cartella clinica né pratiche assicurative.",
          "I tuoi pazienti non pagano nulla fino al {pilot}. Dopo, l'accesso costa tra {low} € e {high} € al mese in base al vincolo scelto, con {trial} giorni di prova gratuita al primo abbonamento. Se il tuo paziente parla solo italiano, oggi scegli un altro strumento: vedi il [confronto](/it/confronto-app-esercizi-fisioterapia).",
        ],
      },
    ],
    faq: [
      { q: "Meglio un'app o i PDF?", a: "Con pochi pazienti e pochi esercizi un foglio chiaro può bastare. L'app serve quando vuoi video, aggiornare il programma a distanza e ricevere un riscontro." },
    ],
    sources: [
      { label: "Regolamento UE 2016/679, art. 28, EUR-Lex (letto il 25/12/2026)", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:32016R0679" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "gestionale-o-software-esercizi",
    country: "Italia",
    metaTitle: "Gestionale per fisioterapisti o software per gli esercizi?",
    description: "Agenda, fatture e cartella da una parte; programmi a casa dall'altra. Come capire di quale hai bisogno e se servono entrambi.",
    title: "Gestionale o software per gli esercizi: quale serve al tuo studio",
    answer:
      "Sono due strumenti con lavori diversi. Il gestionale tiene agenda, anagrafica, fatture e spesso la cartella. Il software per gli esercizi porta a casa del paziente il programma e ti riporta un riscontro. Parti dal problema che ti costa più tempo oggi.",
    sections: [
      {
        heading: "Chi fa che cosa",
        table: {
          columns: ["Bisogno", "Gestionale", "Software esercizi (es. EasyPhysio)"],
          rows: [
            ["Appuntamenti e promemoria", "Di solito sì", "EasyPhysio: no agenda"],
            ["Fatture e Sistema TS", "Da verificare prodotto per prodotto", "EasyPhysio: no"],
            ["Cartella e documentazione", "Spesso sì", "EasyPhysio: no"],
            ["Video degli esercizi a casa", "A volte, come modulo", "Sì"],
            ["Riscontro del paziente sul lavoro a casa", "Raro, da verificare", "Sì: sedute, dolore, messaggi"],
          ],
        },
        paragraphs: ["Le righe \"gestionale\" sono generali: ogni prodotto è diverso, chiedi una prova. Per l'Italia verifica in particolare l'invio al Sistema TS con l'opposizione del paziente e come gestisce il bollo."],
      },
      {
        heading: "Se ne usi due",
        paragraphs: [
          "Decidi dove sta la documentazione ufficiale (una sola), evita di copiare dati clinici da uno all'altro senza motivo e chiedi il [contratto](/it/contratto-software-responsabile-trattamento) a entrambi.",
        ],
      },
    ],
    faq: [
      { q: "Esiste uno strumento che fa tutto?", a: "Alcuni prodotti uniscono le due cose. Il rischio è pagare moduli che non usi o avere video poco adatti: prova le due funzioni che ti servono di più." },
    ],
    sources: [
      { label: "Agenzia delle Entrate, guida alle spese sanitarie (letto il 25/12/2026)", url: "https://www.agenziaentrate.gov.it/portale/documents/d/guest/le-agevolazioni_fiscali_sulle_spese_sanitarie" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "physitrack-prezzo-italia",
    country: "Italia",
    metaTitle: "Physitrack: prezzo per un fisioterapista in Italia",
    description: "Quanto costa Physitrack al mese secondo il listino pubblico in italiano, che cosa è a parte, la prova gratuita e come confrontarlo.",
    title: "Quanto costa Physitrack per un fisioterapista?",
    answer:
      "Sul listino in italiano letto il 25 dicembre 2026, il programma di esercizi (HEP) costa 23,99 dollari al mese per professionista, con 2 settimane di prova. La pagina mostra prezzi in dollari e indica la stessa cifra in euro per l'area euro: controlla l'importo nel carrello prima di confermare.",
    sections: [
      {
        heading: "Il listino",
        table: {
          columns: ["Voce", "Prezzo al mese per professionista", "Prova"],
          rows: [
            ["HEP (esercizi)", "23,99", "2 settimane"],
            ["EMR, prezzo fondatore", "39,99 (listino 59,99), fino al 31/12/2027 per chi si iscrive prima del 2027", "1 mese"],
            ["Telehealth (aggiunta)", "11,99", ""],
          ],
        },
        paragraphs: ["Fonte: pagina prezzi di Physitrack, citata sotto. I prezzi cambiano; guarda anche come vengono trattate le imposte sulla tua fattura."],
      },
      {
        heading: "Come fare il conto",
        bullets: [
          "Moltiplica per il numero di professionisti dello studio e per dodici mesi.",
          "Conta solo i moduli che userai.",
          "Aggiungi il tempo per spiegare l'app ai pazienti.",
        ],
        paragraphs: [
          "Un'alternativa senza costo per il fisioterapista è [EasyPhysio](/it/software-esercizi-fisioterapia), con meno esercizi (circa 100), senza videochiamate e non ancora in italiano; dopo il {pilot} l'accesso lo paga il paziente, tra {low} € e {high} € al mese. Altri prodotti sono nel [confronto](/it/confronto-app-esercizi-fisioterapia).",
        ],
      },
    ],
    faq: [
      { q: "Physitrack è in italiano?", a: "Il sito dei prezzi ha una versione italiana. Verifica con la prova che anche la parte del paziente e gli esercizi che usi siano in italiano." },
    ],
    sources: [
      { label: "Physitrack, pagina prezzi in italiano (letto il 25/12/2026)", url: "https://www.physitrack.com/it/pricing" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "conservazione-fatture-fisioterapista",
    country: "Italia",
    metaTitle: "Quanti anni conservare le fatture del fisioterapista",
    description: "Dieci anni per scritture e fatture secondo il codice civile, anche in copia digitale fedele. La documentazione sanitaria segue un altro discorso.",
    title: "Fatture e documenti del fisioterapista: per quanti anni conservarli",
    answer:
      "Il codice civile chiede di conservare per dieci anni, dall'ultima registrazione, le scritture contabili, e per lo stesso periodo le fatture, le lettere e i telegrammi ricevuti e le copie di quelli spediti. Sono ammesse le copie per immagini, se fedeli e leggibili. La documentazione sanitaria è un'altra cosa.",
    sections: [
      {
        heading: "Tieni separati tre archivi",
        table: {
          columns: ["Archivio", "Riferimento", "Nota"],
          rows: [
            ["Contabilità e fatture", "Codice civile, art. 2220: dieci anni", "Il fisco può avere termini propri: chiedi al commercialista"],
            ["Documentazione del percorso", "Regole della struttura e informativa privacy", "Non è il termine delle fatture: stabiliscilo e scrivilo"],
            ["Messaggi, video, file di appoggio", "Il minimo necessario", "Cancella quando hanno finito il loro scopo"],
          ],
        },
      },
      {
        heading: "Archivio digitale in pratica",
        bullets: [
          "Una copia di sicurezza in un luogo diverso.",
          "Nomi di file senza diagnosi.",
          "Verifica ogni anno che i file si aprano.",
          "Se cambi software, esporta prima di chiudere l'abbonamento.",
        ],
      },
    ],
    faq: [
      { q: "Posso buttare la carta dopo la scansione?", a: "La norma ammette copie per immagini fedeli e leggibili, ma le modalità di conservazione a norma dei documenti fiscali hanno regole specifiche: verificale prima di distruggere gli originali." },
    ],
    sources: [
      { label: "Codice civile, art. 2220, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2220" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "fisioterapia-a-domicilio-cosa-serve",
    country: "Italia",
    metaTitle: "Fisioterapista a domicilio: cosa serve per lavorare in regola",
    description: "Albo, partita IVA, polizza, preventivo, consenso, fattura con pagamento tracciabile e dati in tasca: la lista per chi va a casa dei pazienti.",
    title: "Fisioterapia a domicilio: la lista di ciò che serve",
    answer:
      "A domicilio non hai uno studio da autorizzare, ma tutto il resto vale: iscrizione all'albo, partita IVA, polizza che copra le visite a casa, preventivo prima di cominciare, consenso, fattura e un modo di incassare tracciabile. Ricorda che i documenti viaggiano con te.",
    sections: [
      {
        heading: "La lista",
        table: {
          columns: ["Prima di uscire", "Guida"],
          rows: [
            ["Albo e partita IVA", "[Partita IVA e ATECO](/it/partita-iva-fisioterapista-ateco)"],
            ["Polizza che citi l'attività a domicilio", "[Assicurazione RC](/it/assicurazione-rc-fisioterapista)"],
            ["Preventivo con trasferta indicata a parte", "[Preventivo](/it/preventivo-fisioterapista-compenso)"],
            ["POS o bonifico, per la detrazione del paziente", "[Detrazione](/it/detrazione-spese-fisioterapia-cosa-serve-al-paziente)"],
            ["Consenso, anche dei genitori per i minori", "[Consenso](/it/consenso-informato-fisioterapia-minorenni)"],
            ["Telefono protetto, niente fogli in auto", "[Privacy](/it/privacy-gdpr-fisioterapista)"],
          ],
        },
      },
      {
        heading: "Tra una visita e l'altra",
        paragraphs: [
          "A domicilio le sedute sono spesso più distanziate, quindi il lavoro tra una e l'altra pesa. Lascia una [scheda chiara](/it/scheda-esercizi-da-stampare-modello) e, se c'è un familiare che aiuta, chiedi al paziente il permesso di coinvolgerlo.",
        ],
      },
    ],
    faq: [
      { q: "Posso far pagare la trasferta?", a: "Sì, il compenso lo stabilisci tu: indicala nel preventivo come voce separata e in fattura." },
    ],
    sources: [
      { label: "DL 1/2012, art. 9, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-01-24;1~art9" },
      { label: "DLCPS 233/1946, art. 5, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo.capo.provvisorio.dello.stato:1946-09-13;233~art5" },
      { label: "L. 24/2017, art. 10, Normattiva (letto il 25/12/2026)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2017-03-08;24~art10" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "quanti-fisioterapisti-in-italia",
    country: "Italia",
    metaTitle: "Quanti fisioterapisti ci sono in Italia: i dati FNOFI",
    description: "69.848 iscritti al 31 dicembre 2025, oltre 76.000 a ottobre 2026: i numeri della FNOFI, con date, fonti e quello che non dicono.",
    title: "Quanti fisioterapisti ci sono in Italia",
    answer:
      "La FNOFI, la federazione degli Ordini, indica 69.848 fisioterapisti al 31 dicembre 2025, l'ultimo rilevamento complessivo che pubblica insieme alle altre professioni della riabilitazione. In un documento del 13 ottobre 2026 scrive che gli iscritti sono ormai oltre 76.000.",
    sections: [
      {
        heading: "I numeri e la loro data",
        table: {
          columns: ["Dato", "Valore", "Fonte"],
          rows: [
            ["Fisioterapisti al 31 dicembre 2025", "69.848", "FNOFI, audizione alla Camera del 13/10/2026"],
            ["Iscritti indicati a ottobre 2026", "oltre 76.000", "Stesso documento"],
            ["Indicazione del dossier del 29 luglio 2026", "quasi 80.000", "FNOFI, dossier su fisioterapisti e chinesiologi"],
            ["Peso tra le otto professioni dell'area della riabilitazione", "circa 64,8% (al 31/12/2025)", "FNOFI, audizione"],
          ],
        },
        paragraphs: [
          "Le due cifre del 2026 non coincidono e i documenti letti non spiegano la differenza. Se devi citarne una, scrivi la data accanto: 69.848 al 31 dicembre 2025 è quella con un riferimento temporale preciso.",
        ],
      },
      {
        heading: "Le altre professioni della riabilitazione, per confronto",
        table: {
          columns: ["Profilo", "Iscritti al 31/12/2025"],
          rows: [
            ["Fisioterapista", "69.848"],
            ["Logopedista", "12.500"],
            ["Educatore professionale sanitario", "9.000"],
            ["Terapista della neuro e psicomotricità", "5.761"],
            ["Ortottista e assistente di oftalmologia", "3.182"],
            ["Tecnico della riabilitazione psichiatrica", "3.018"],
            ["Terapista occupazionale", "2.293"],
            ["Podologo", "2.140"],
          ],
        },
      },
      {
        heading: "E per regione?",
        paragraphs: [
          "Non abbiamo trovato una tabella ufficiale e aggiornata per regione, quindi non ne pubblichiamo una. Gli Albi sono tenuti dagli Ordini territoriali, che non coincidono sempre con le regioni. Per un numero locale conviene chiedere all'Ordine: quello di Belluno, Treviso, Vicenza e Verona, per esempio, indica 3.104 iscritti in una notizia sul proprio sito (letta il 25 dicembre 2026).",
          "Per controllare un singolo professionista si usa la [ricerca nell'albo FNOFI](https://fisionet.fnofi.it/albo-professionale), che però non dà conteggi.",
        ],
      },
      {
        heading: "Cosa questi numeri non dicono",
        bullets: [
          "Quanti lavorano come liberi professionisti, nel servizio sanitario o in strutture private.",
          "Quanti sono iscritti ma non esercitano.",
          "Quanti fisioterapisti ci sono per abitante nella tua zona.",
        ],
      },
    ],
    faq: [
      {
        q: "Quanti sono i fisioterapisti iscritti all’albo in Italia?",
        a: "69.848 al 31 dicembre 2025 secondo la FNOFI; in un documento del 13 ottobre 2026 la federazione scrive oltre 76.000.",
      },
      {
        q: "Come si controlla se un fisioterapista è iscritto?",
        a: "Con la ricerca nell’albo sul sito della FNOFI, per nome del professionista.",
      },
    ],
    sources: [
      { label: "FNOFI, intervento in audizione alla Camera, 13 ottobre 2026 (letto il 25/12/2026)", url: "https://www.fnofi.it/documents/d/guest/ddl-malavasi-fisioterapista-di-comunita-audizione-fnofi-camera-1-_signed" },
      { label: "FNOFI, dossier del 29 luglio 2026 su fisioterapisti e chinesiologi (letto il 25/12/2026)", url: "https://www.fnofi.it/documents/d/guest/dossier-29-07-2026-su-fisioterapisti-e-chinesiologi" },
      { label: "OFI Veneto Settentrionale, numero degli iscritti (letto il 25/12/2026)", url: "https://www.fnofi.it/ofi-veneto-settentrionale/il-fisioterapista-una-professione-al-servizio-della-comunita-in-forte-crescita-il-numero-degli-iscritti/" },
    ],
  },
  // fine guide
];
