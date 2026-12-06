import type { Dictionary } from "./types";

export const it: Dictionary = {
  brand: "KSAG Insurance",
  nav: {
    home: "Home",
    about: "Chi siamo",
    healthCompare: "Confronto casse malati",
    private: "Privati",
    business: "Aziende",
    accounting: "Contabilità",
    credit: "Credito privato",
    tax: "Consulenza fiscale",
    recommend: "Consiglia",
    sponsoring: "Sponsorizzazioni",
    jobs: "Lavoro e carriera",
    contact: "Contatto",
    cta: "Richiedi consulenza",
    more: "Altro",
  },
  common: {
    more: "Di più",
    contactUs: "Contattaci",
    hoursLabel: "Orari",
    hours: "Lunedì – venerdì: 08:00 – 18:00\nSabato: 10:00 – 14:00",
    address: "KSAG Insurance GmbH\nIndustriestrasse 14\n8305 Dietlikon\nSvizzera",
    phone: "+41 79 138 53 36",
    phones: [
      { label: "Cellulare", number: "+41 79 138 53 36" },
      { label: "Fisso", number: "+41 43 819 19 91" },
      { label: "Cellulare", number: "+41 79 759 73 14" },
    ],
    email: "info@ksaggmbh.ch",
    send: "Invia",
    success: "Grazie — richiesta inviata (demo).",
    required: "Obbligatorio",
    back: "Indietro",
    mockNote: "Contenuto demo a scopo illustrativo.",
  },
  home: {
    heroBrand: "KSAG Insurance",
    heroTitle: "Consulenza indipendente per una copertura chiara.",
    heroSub:
      "Come broker indipendenti confrontiamo le principali compagnie svizzere e troviamo la soluzione adatta a voi o alla vostra azienda.",
    heroPrimary: "Confronta la cassa malati",
    heroSecondary: "Scopri i privati",
    welcomeEyebrow: "Benvenuti",
    welcomeTitle: "Benvenuti da KSAG",
    portraitName: "Adem Delija",
    portraitRole: "Direttore · Dietlikon",
    portraitAlt: "Adem Delija, direttore di KSAG Insurance GmbH, nell'ufficio di Dietlikon",
    welcomeBody: [
      "Siamo un consulente indipendente per assicurazioni e finanza. Consigliamo e seguiamo assicurazioni, previdenza e pianificazione finanziaria.",
      "La collaborazione stretta con le principali società di assicurazione e finanza produce una soluzione complessiva secondo i vostri bisogni e obiettivi, come privati o come azienda.",
      "Il primo colloquio è gratuito. L’ufficio è in Industriestrasse 14 a Dietlikon.",
    ],
    servicesTitle: "Servizi per la tranquillità della vostra vita",
    privateCardTitle: "Privati?",
    privateCardBody: "Insieme affrontiamo la giungla assicurativa.",
    businessCardTitle: "Aziende?",
    businessCardBody: "Soluzioni su misura per la vostra impresa a premi interessanti.",
    contactCardTitle: "Contatto",
    contactCardBody: "Domande o consulenza personale? Siamo volentieri a disposizione.",
    staffTitle: "Solo il meglio per il personale",
    staffBody:
      "La soddisfazione dei collaboratori è centrale. Insieme costruiamo un futuro sicuro per il vostro personale.",
    staffItems: [
      "Previdenza professionale (LPP)",
      "Assicurazione infortuni",
      "Indennità giornaliera malattia collettiva",
    ],
    visitEyebrow: "Ufficio",
    visitTitle: "Di persona a Dietlikon",
    visitLead:
      "Consulenza in Industriestrasse 14. La mappa indica la sede di KSAG Insurance GmbH.",
    reasonsTitle: "Perché KSAG",
    reasons: [
      {
        title: "La decisione giusta",
        text: "Mettiamo l’esperienza al servizio dell’assicurazione adatta a voi e ci occupiamo della copertura di cui avete bisogno.",
      },
      {
        title: "Un buon rapporto qualità-prezzo",
        text: "Dopo il colloquio, e secondo i vostri desideri, ricevete un’offerta adatta al bisogno.",
      },
      {
        title: "Tutte le prestazioni",
        text: "Consigliamo privati e aziende. Un appuntamento basta per guardare insieme la situazione.",
      },
      {
        title: "Vi teniamo aggiornati",
        text: "Seguiamo le condizioni di mercato e vi avvisiamo quando qualcosa cambia per voi.",
      },
      {
        title: "Un servizio di cui fidarsi",
        text: "La raccomandazione poggia sulla vostra situazione. Il seguito è costruito intorno a essa.",
      },
      {
        title: "Al sicuro, ovunque siate",
        text: "Componiamo la copertura che desiderate e restiamo raggiungibili.",
      },
    ],
  },
  about: {
    title: "Chi siamo",
    lead: "Consulenza indipendente su assicurazioni e previdenza nella regione di Zurigo.",
    body: [
      "Siamo un consulente indipendente per assicurazioni e finanza. Consigliamo e seguiamo assicurazioni, previdenza e pianificazione finanziaria.",
      "Grazie alla collaborazione stretta con le principali società di assicurazione e finanza, ricevete una soluzione complessiva secondo i vostri bisogni e obiettivi, come privati o come azienda.",
      "Confrontiamo i prodotti e spieghiamo vantaggi e svantaggi. Una persona resta il referente per tutti i contratti. L’ufficio è in Industriestrasse 14 a Dietlikon e il primo colloquio è gratuito.",
    ],
    valuesTitle: "I nostri valori",
    values: [
      {
        title: "Professionalità",
        text: "Coltiviamo la professionalità con l’esempio, un atteggiamento costruttivo e standard etici alti.",
      },
      {
        title: "Integrità",
        text: "Manteniamo un alto grado di integrità in ogni parte della consulenza.",
      },
      {
        title: "Qualità del servizio",
        text: "La soddisfazione nasce da un servizio accurato e da una soluzione adatta all’obiettivo.",
      },
      {
        title: "Impegno",
        text: "Ci impegniamo per un servizio costruito sul bisogno del cliente.",
      },
    ],
    topicsTitle: "Altri temi",
    topicsLead:
      "Anche questi temi fanno parte della consulenza. Chiedeteci pure.",
    topics: [
      { label: "Contabilità", to: "/buchhaltung" },
      { label: "Consulenza legale", to: "/buchhaltung#rechtsberatung" },
      { label: "Consulenza aziendale", to: "/buchhaltung#unternehmensberatung" },
      { label: "Immobili", to: "/buchhaltung#liegenschaften" },
      { label: "Sponsorizzazioni", to: "/sponsoring" },
      { label: "Lavoro e carriera", to: "/jobs" },
    ],
    partnersTitle: "Cosa dicono i clienti",
    quotes: [
      {
        quote:
          "Grazie per la consulenza eccellente e competente. La consulenza finanziaria e previdenziale di KSAG Insurance ci ha fatto risparmiare molto.",
        name: "Cliente",
        role: "Finanza e previdenza",
      },
      {
        quote:
          "Il mio consulente Adem è il migliore. È professionale, ha sempre una risposta e reagisce in fretta a e-mail e telefonate. Per questo resto cliente. Anche i prezzi della copertura sono giusti.",
        name: "Cliente",
        role: "Assicurazione",
      },
      {
        quote: "Non avremmo mai pensato che una consulenza competente facesse risparmiare così tanto.",
        name: "Cliente",
        role: "Consulenza",
      },
      {
        quote:
          "Siamo passati a KSAG Insurance molti anni fa, e Adem si è sempre occupato di tutto. È stato onesto, corretto e aggiornato a ogni richiesta. Lo consigliamo vivamente.",
        name: "Cliente",
        role: "Clientela di lunga data",
      },
      {
        quote: "Il signor Adem Delija c’è sempre per noi, anche in vacanza.",
        name: "Cliente",
        role: "Reperibilità",
      },
      {
        quote:
          "Lavoro con KSAG Insurance in privato e per l’azienda. Ricevo sempre un servizio e risposte rapide, anche a ufficio chiuso. Il signor Adem prende il lavoro sul serio, e così il suo team.",
        name: "Cliente",
        role: "Privato e professionale",
      },
    ],
  },
  healthCompare: {
    title: "Confronto casse malati",
    lead: "In pochi passi verso una copertura di base conveniente — poi consulenza personale.",
    stepsTitle: "Come funziona",
    steps: [
      "Inserire luogo, età e franchigia",
      "Scegliere modello e cassa attuale",
      "Vedere il confronto e richiedere consulenza",
    ],
    formTitle: "Calcola il premio (demo)",
    zip: "NPA o località",
    year: "Anno di nascita",
    franchise: "Franchigia",
    accident: "Copertura infortuni",
    accidentYes: "Con infortuni",
    accidentNo: "Senza infortuni",
    currentInsurer: "Cassa attuale",
    model: "Modello desiderato",
    models: ["Standard", "Medico di famiglia", "HMO", "Altro"],
    submit: "Calcola premio",
    resultTitle: "Il confronto demo è pronto",
    resultBody:
      "In versione live qui apparirebbero premi approvati. Questa è una demo KSAG — prepariamo volentieri un confronto reale.",
  },
  private: {
    title: "Privati",
    lead: "Dalla cassa malati alla previdenza — confrontato, spiegato, seguito.",
    products: [
      {
        slug: "krankenversicherung",
        title: "Assicurazione malattia",
        short: "Confrontare la base e pagare meno per le stesse prestazioni.",
        lead: "Chi soggiorna in Svizzera deve stipulare l’assicurazione obbligatoria delle cure. Le condizioni cambiano da cantone a cantone.",
        sections: [
          {
            title: "Cambiare cassa e risparmiare",
            body: "Le prestazioni di base sono uguali. Cambiano il servizio e il premio. Cambiare l’assicurazione di base può comprare le stesse prestazioni a meno. Una franchigia più alta abbassa il premio. Chi lavora è di regola coperto contro gli infortuni dal datore di lavoro.",
          },
          {
            title: "Termini",
            body: "L’assicurazione di base obbligatoria si può cambiare ogni anno al 31 dicembre. La disdetta deve arrivare all’assicuratore attuale al più tardi il 30 novembre. Con la franchigia ordinaria la base si può cambiare anche al 30 giugno.",
            note: "L’assicurazione complementare volontaria si disdice secondo il contratto. Dopo la disdetta non è garantito di poterla stipulare di nuovo più tardi.",
          },
        ],
      },
      {
        slug: "fahrzeugversicherung",
        title: "Assicurazione veicolo",
        short: "Quattro forme di assicurazione auto, con uno sconto fino al 20 percento.",
        lead: "Ogni veicolo immatricolato ha bisogno di un’assicurazione di responsabilità civile. Le prestazioni si assomigliano. I premi no. Un confronto conviene.",
        sections: [
          {
            title: "Quattro forme",
            bullets: [
              "Responsabilità civile, richiesta dalla legge",
              "Casco parziale, volontaria",
              "Casco collisione, volontaria",
              "Assicurazione infortuni degli occupanti, volontaria",
            ],
            note: "Casco parziale, casco collisione e copertura occupanti differiscono molto per prestazioni, premi e sistemi bonus. Cerchiamo il pacchetto adatto alle vostre esigenze.",
          },
        ],
      },
      {
        slug: "hausratversicherung",
        title: "Assicurazione economia domestica",
        short: "Protezione quando in casa ci sono oggetti di valore.",
        lead: "Se in casa ci sono molti oggetti di valore, una polizza economia domestica può essere utile. Paga per esempio un danno d’acqua dopo un temporale, un incendio o un’effrazione.",
        sections: [
          {
            title: "Cosa si può includere",
            body: "Oltre ai pericoli di base si possono aggiungere il furto semplice fuori casa, una casco e altri moduli. Il premio dipende dalla somma assicurata.",
            note: "La somma dovrebbe corrispondere circa a quanto serve per sostituire l’economia domestica dopo un danno totale.",
          },
        ],
      },
      {
        slug: "privathaftpflichtversicherung",
        title: "Responsabilità civile privata",
        short: "Protezione dalle pretese di terzi, spesso fino a 10 milioni di franchi.",
        lead: "Chi causa un danno illecito a un’altra persona, di proposito o per negligenza, deve risarcirlo. Senza assicurazione si risponde con tutto il patrimonio.",
        sections: [
          {
            title: "Cosa fa la polizza",
            body: "Copre i danni a persone e cose giustificati verso terzi e respinge le pretese ingiustificate. In questo senso agisce anche come protezione giuridica indiretta. Si assicura una persona o una famiglia.",
            note: "A seconda dell’assicuratore e del premio, i danni sono di regola assicurati fino a 10 milioni di franchi. Somma e premio variano molto. Un confronto conviene.",
          },
        ],
      },
      {
        slug: "rechtsschutzversicherung",
        title: "Protezione giuridica",
        short: "Supporto in controversie — privato e circolazione.",
        lead: "Copertura di costi processuali e assistenza legale.",
        sections: [
          {
            title: "Protezione privata (esempi)",
            bullets: ["Diritto del lavoro", "Vicini e locazione", "Diritti dei pazienti", "Contratti e assicurazioni", "Risarcimento"],
          },
          {
            title: "Protezione circolazione",
            body: "Come detentore, conducente, passeggero o pedone — a seconda della polizza.",
          },
        ],
      },
      {
        slug: "lebensversicherung",
        title: "Assicurazione sulla vita",
        short: "Costituire un capitale per l’età e restare assicurati.",
        lead: "L’assicurazione sulla vita nella previdenza privata costituisce un capitale e può offrire un vantaggio fiscale. Risparmiate per dopo e restate assicurati.",
        sections: [
          {
            title: "Quando la situazione cambia",
            body: "Dopo l’apprendistato, gli studi, il matrimonio o un altro cambiamento, adattiamo i prodotti esistenti e mostriamo nuove soluzioni di previdenza per voi e la vostra famiglia.",
          },
          {
            title: "Previdenza vincolata (pilastro 3a)",
            body: "Con il pilastro 3a costruite un patrimonio in modo mirato e con un vantaggio fiscale. Stabilite voi i versamenti e il modo in cui il capitale è investito.",
          },
          {
            title: "Previdenza libera (pilastro 3b)",
            body: "L’assicurazione sulla vita a capitale del pilastro 3b permette di risparmiare per l’età. In parallelo siete assicurati voi e le persone vicine. La durata è libera, con un minimo di cinque anni.",
            bullets: [
              "Risparmiare per la previdenza privata con un vantaggio fiscale",
              "Un tasso preferenziale per rendimenti più alti",
              "Le persone designate sono coperte in caso di decesso fin dall’inizio",
              "Con certe polizze la somma assicurata è garantita a scadenza o in caso di decesso",
              "Una soluzione per ogni età e ogni reddito",
              "Un complemento al 1° e al 2° pilastro per la famiglia, l’età o l’invalidità",
              "Il pilastro 3a è deducibile dalle imposte",
              "Copertura di impegni finanziari o ammortamento indiretto dell’abitazione",
            ],
          },
        ],
      },
      {
        slug: "vorsorge",
        title: "Previdenza",
        short: "Tre pilastri, perché il tenore di vita regga in pensione.",
        lead: "AVS, AI e il resto della previdenza poggiano su tre pilastri. Il terzo è volontario e si finanzia con mezzi propri. Lo Stato lo favorisce con sgravi fiscali.",
        sections: [
          {
            title: "Tre pilastri",
            bullets: [
              "1° pilastro, AVS e AI: previdenza statale per il fabbisogno vitale",
              "2° pilastro, previdenza professionale: insieme al primo deve permettere di continuare il tenore di vita raggiunto dopo il pensionamento",
              "3° pilastro, previdenza privata: stabilite voi il tenore di vita desiderato",
            ],
          },
          {
            title: "Pilastro 3a",
            body: "Questa previdenza è aperta a chi lavora e può continuare fino a 70 anni. Le autorità fissano il massimo annuo. I versamenti si possono dedurre dalle imposte e l’avere non è soggetto all’imposta sulla sostanza.",
            note: "Il denaro si può prelevare al più presto cinque anni prima dell’età AVS ordinaria. Se continuate a lavorare, il prelievo si può rinviare fino a cinque anni. Un prelievo anticipato è possibile, per esempio, per un’abitazione, un riscatto nella cassa pensione, l’inizio di un’attività indipendente, l’emigrazione, o una rendita AI se non c’è un’assicurazione complementare per il rischio d’invalidità.",
          },
        ],
      },
      {
        slug: "kredite-und-hypotheken",
        title: "Crediti e ipoteche",
        short: "Credito privato, auto e di costruzione, oltre alle ipoteche.",
        lead: "Con un credito presso KSAG Insurance avete un partner di finanziamento indipendente. Conosciamo il mercato svizzero del credito e cerchiamo l’offerta adatta al budget.",
        linkTo: "/privatkredit",
        linkLabel: "Al credito privato",
        sections: [
          {
            title: "Quali finanziamenti",
            bullets: [
              "Credito privato",
              "Credito auto",
              "Credito di costruzione",
              "Ipoteche",
              "Credito con assicurazione delle rate",
            ],
          },
          {
            title: "Requisiti abituali",
            bullets: [
              "Reddito mensile regolare",
              "Età tra 18 e 65 anni",
              "Domicilio in Svizzera, cittadinanza svizzera o permesso B o C",
              "Nessuna esecuzione, pignoramento o attestato di carenza beni",
            ],
          },
        ],
      },
    ],
  },
  business: {
    title: "Aziende",
    lead: "Protezione per patrimonio, reputazione e clienti. L’assicurazione aziendale limita rischi che possono colpire duramente il risultato.",
    products: [
      {
        slug: "motorfahrzeugflotte",
        title: "Flotta veicoli",
        short: "La flotta si discute di persona.",
        lead: "La pagina dettagliata è ancora in preparazione. Se assicurate più veicoli, prendiamo la flotta insieme.",
        sections: [
          {
            title: "Consulenza personale",
            body: "Confrontiamo responsabilità civile e casco per i veicoli dell’azienda e teniamo la copertura adatta all’uso.",
          },
        ],
      },
      {
        slug: "betriebshaftpflicht-berufshaftpflicht",
        title: "RC aziendale / RC professionale",
        short: "Protezione quando l’attività danneggia un terzo.",
        lead: "La RC aziendale e la RC professionale respingono le pretese ingiustificate e coprono quelle giustificate.",
        sections: [
          {
            title: "Cosa confrontiamo",
            body: "Copertura e somma dipendono dall’attività e dal rischio. Componiamo la polizza così che azienda e professione restino chiaramente separate.",
          },
        ],
      },
      {
        slug: "sach-transportversicherung",
        title: "Assicurazione cose e trasporti",
        short: "Inventario, attività e trasporti.",
        lead: "Quando arredi, merci o un trasporto vengono meno, l’assicurazione cose e trasporti copre la perdita finanziaria.",
        sections: [
          {
            title: "Temi tipici",
            bullets: ["Inventario e arredi", "Merci e scorte", "Assicurazione trasporti"],
          },
        ],
      },
      {
        slug: "kollektive-krankentaggeldversicherung",
        title: "Indennità giornaliera per malattia",
        short: "Protezione del reddito quando il team è malato.",
        lead: "Completa la protezione del personale e assicura la continuazione del salario in caso di malattia, adattata all’azienda.",
        sections: [
          {
            title: "Utilità",
            body: "Confrontiamo soluzioni collettive e troviamo una copertura adatta a dimensione e rischio.",
          },
        ],
      },
      {
        slug: "unfallversicherung",
        title: "Assicurazione infortuni / complemento LAINF",
        short: "Protezione LAINF obbligatoria, più un complemento.",
        lead: "Tutti i lavoratori in Svizzera devono essere assicurati, compresi praticanti e apprendisti.",
        sections: [
          {
            title: "Da 8 ore alla settimana",
            bullets: ["Infortuni professionali", "Malattie professionali", "Infortuni non professionali"],
          },
          {
            title: "Sotto le 8 ore alla settimana",
            bullets: ["Infortuni professionali", "Malattie professionali"],
          },
          {
            title: "Prestazioni, in sintesi",
            bullets: ["Indennità giornaliera", "Costi di cura", "Degenza ospedaliera", "Rendite d’invalidità e per i superstiti", "Complemento LAINF"],
          },
        ],
      },
      {
        slug: "berufliche-vorsorge-bvg",
        title: "Previdenza professionale / LPP",
        short: "2° pilastro per i collaboratori.",
        lead: "La previdenza professionale integra il 1° pilastro e deve permettere di mantenere il tenore di vita abituale.",
        sections: [
          {
            title: "Minimo legale e oltre",
            body: "I collaboratori sopra la soglia d’entrata LPP devono essere assicurati. Come datore di lavoro potete prevedere prestazioni sopra il minimo.",
          },
          {
            title: "Rischi assicurati",
            bullets: ["18–24: invalidità", "Da 25 anni fino al pensionamento: invalidità, vecchiaia, decesso"],
          },
        ],
      },
      {
        slug: "finanzierungen-kredite",
        title: "Finanziamenti / crediti",
        short: "Il finanziamento aziendale si discute di persona.",
        lead: "La pagina dettagliata è ancora in preparazione. Il credito privato ha un’offerta a parte, con le condizioni pubblicate.",
        linkTo: "/privatkredit",
        linkLabel: "Al credito privato",
        sections: [
          {
            title: "Consulenza personale",
            body: "Per il finanziamento di un’azienda prendiamo la situazione e confrontiamo offerte adatte. Un credito privato non si chiede su questa pagina. Si discute sulla pagina del credito privato.",
          },
        ],
      },
    ],
  },
  tax: {
    title: "Consulenza fiscale",
    lead: "Un prezzo contenuto: CHF 50 per i privati e CHF 100 per le aziende.",
    body: [
      "Ogni anno la dichiarazione fiscale è di nuovo sul tavolo. Per questo ci siamo: la compiliamo noi per voi.",
      "Esaminiamo i documenti, calcoliamo gli importi rilevanti e compiliamo la dichiarazione in forma elettronica, comprese le deduzioni di legge.",
    ],
    pricingTitle: "Costi",
    pricing: [
      { label: "Privati", price: "CHF 50.00" },
      { label: "Aziende", price: "CHF 100.00" },
    ],
    pricingNote:
      "La consulenza fiscale più ampia per i clienti della contabilità, compresa la dichiarazione delle persone giuridiche, sta sotto Contabilità.",
    exclusion: "",
    stepsTitle: "I nostri servizi",
    steps: [
      "Esame e ordinamento dei documenti fiscali",
      "Lettura dei documenti e calcolo degli importi rilevanti",
      "Compilazione elettronica della dichiarazione, con le deduzioni di legge",
      "Ricevete il formulario pronto da firmare",
      "Consulenza fiscale individuale",
    ],
  },
  recommend: {
    title: "Consiglia",
    lead: "Condividete la fiducia in KSAG con familiari e amici — e ricevete un premio.",
    reward:
      "Dopo una conclusione riuscita di assicurazione malattia o vita: CHF 50.00 per persona (offerta demo).",
    stepsTitle: "Come procedere",
    steps: [
      "Compilare il modulo di raccomandazione",
      "Inviare i vostri dati e quelli della persona raccomandata",
      "La contattiamo per una consulenza",
      "In caso di conclusione riuscita ricevete il premio",
      "Accredito sul conto bancario indicato",
    ],
    important:
      "Importante: valgono le condizioni di partecipazione (nuovo cliente, 18+, ecc.). Offerta demo.",
    formTitle: "Invia una raccomandazione",
    yourName: "Il vostro nome",
    yourEmail: "La vostra e-mail",
    yourPhone: "Il vostro telefono",
    friendName: "Nome della persona raccomandata",
    friendPhone: "Telefono della persona raccomandata",
    friendEmail: "E-mail della persona raccomandata",
    submit: "Invia",
  },
  contact: {
    title: "Contatto",
    lead: "Domande o consulenza personale? Scriveteci.",
    formTitle: "Modulo di contatto",
    name: "Nome",
    email: "E-mail",
    phone: "Telefono",
    topic: "Tema",
    topics: [
      "Cassa malati",
      "Assicurazione privata",
      "Assicurazione aziendale",
      "Consulenza fiscale",
      "Sinistro",
      "Generale",
    ],
    message: "Messaggio",
    infoTitle: "Dati di contatto",
    mapTitle: "Ufficio a Dietlikon",
    mapOpen: "Apri in Google Maps",
    mapNote: "La mappa indica Industriestrasse 14 ed è caricata da Google Maps.",
  },
  footer: {
    tagline: "Broker assicurativo svizzero indipendente.",
    privateTitle: "Privati",
    legal: "Legale",
    privacy: "Privacy",
    terms: "CG",
    imprint: "Impressum",
    rights: "© 2026 KSAG Insurance GmbH. Tutti i diritti riservati.",
    madeBy: "Vuoi un sito così?",
  },
  privacy: {
    title: "Informativa sulla privacy",
    lead:
      "Proteggiamo i dati personali secondo la LPD svizzera e, se applicabile, il GDPR dell’UE.",
    updated: "Aggiornato: novembre 2026",
    disclaimer:
      "Questo testo descrive il trattamento dei dati di KSAG Insurance GmbH e non sostituisce una consulenza legale.",
    sections: [
      {
        title: "1. Titolare",
        body:
          "Il titolare del trattamento è KSAG Insurance GmbH, Industriestrasse 14, 8305 Dietlikon, Svizzera. Contatto: info@ksaggmbh.ch, tel. +41 79 138 53 36.",
      },
      {
        title: "2. Dati trattati",
        body: "A seconda dell’uso del sito possiamo trattare:",
        bullets: [
          "Dati di contatto dai moduli",
          "Dettagli delle richieste di consulenza",
          "Dati tecnici (IP, browser, dispositivo, orario)",
          "Preferenze cookie / consenso",
          "Via WhatsApp: contenuti inviati secondo i termini Meta/WhatsApp",
          "Al caricamento della mappa nella pagina contatti: dati tecnici ricevuti da Google Maps (ad es. indirizzo IP)",
        ],
      },
      {
        title: "3. Finalità",
        bullets: [
          "Rispondere alle richieste e preparare consulenze",
          "Gestire e proteggere il sito",
          "Migliorare l’offerta (con consenso o base legale)",
          "Adempiere obblighi di legge",
        ],
      },
      {
        title: "4. Basi giuridiche",
        body:
          "Il trattamento può basarsi su contratto / misure precontrattuali, interesse legittimo, consenso o obblighi di legge. Vale la LPD; il GDPR può applicarsi per UE/SEE.",
      },
      {
        title: "5. Destinatari",
        body:
          "Comunicazione solo se necessaria, con consenso o obbligo di legge. Destinatari possibili: hosting/IT, assicuratori in caso di intermediazione, WhatsApp/Meta e Google al caricamento della mappa.",
      },
      {
        title: "6. Conservazione",
        body:
          "Conserviamo i dati solo per il tempo necessario o richiesto dalla legge.",
      },
      {
        title: "7. Cookie",
        body:
          "Cookie necessari per il funzionamento. Cookie opzionali solo con il vostro consenso.",
      },
      {
        title: "8. I vostri diritti",
        body: "A seconda del diritto applicabile potete:",
        bullets: [
          "Accedere ai dati",
          "Rettificarli",
          "Chiederne la cancellazione",
          "Limitare il trattamento",
          "Opporvi a certi trattamenti",
          "Portabilità (se GDPR)",
          "Revocare il consenso per il futuro",
        ],
      },
      {
        title: "9. Reclamo",
        body:
          "Potete rivolgervi all’IFPDT in Svizzera e, se del caso, all’autorità UE/SEE.",
      },
      {
        title: "10. Sicurezza",
        body:
          "Adottiamo misure tecniche e organizzative adeguate. Nessuna sicurezza assoluta in Internet.",
      },
      {
        title: "11. Contatto privacy",
        body:
          "Scrivete a info@ksaggmbh.ch o usate il modulo di contatto.",
      },
    ],
  },
  imprint: {
    title: "Impressum",
    lead: "Informazioni su KSAG Insurance GmbH.",
    sections: [
      {
        title: "Azienda",
        bullets: [
          "KSAG Insurance GmbH",
          "Società a garanzia limitata (GmbH)",
          "Industriestrasse 14",
          "8305 Dietlikon",
          "Svizzera",
        ],
      },
      {
        title: "Registro di commercio",
        bullets: [
          "IDI: CHE-470.839.062",
          "N. RC: CH-020.4.060.855-4",
          "Registro di commercio del Cantone di Zurigo",
          "Iscrizione: 1° marzo 2017",
          "Capitale sociale: CHF 20'000",
        ],
      },
      {
        title: "Direzione",
        bullets: [
          "Granit Delija, socio e presidente della direzione, firma individuale",
          "Adem Delija, direttore, firma individuale",
        ],
      },
      {
        title: "Contatto",
        bullets: [
          "E-mail: info@ksaggmbh.ch",
          "Cellulare: +41 79 138 53 36",
          "Fisso: +41 43 819 19 91",
          "Cellulare: +41 79 759 73 14",
          "Lunedì–venerdì: 08:00–18:00",
          "Sabato: 10:00–14:00",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie",
    body:
      "Usiamo cookie necessari per funzionamento e lingua. «Accetta» consente anche cookie demo opzionali. Dettagli nell’informativa privacy.",
    accept: "Accetta",
    essential: "Solo necessari",
    link: "Privacy",
  },
  whatsappLabel: "Chat su WhatsApp",
  accounting: {
    title: "Contabilità",
    lead: "Due pacchetti: Basis per l’attività corrente e Premium quando servono strategia, immobili o una contabilità più ampia.",
    products: [
      {
        slug: "allgemein",
        title: "Generale",
        short: "Quattro incontri e risposte senza limite.",
        lead: "Nel pacchetto Basis l’accompagnamento generale è la cornice di tutto il resto.",
        sections: [
          {
            title: "Incluso",
            bullets: [
              "Quattro incontri sulla situazione di partenza, sull’analisi intermedia e finale e sulla consegna dei documenti",
              "Informazioni per telefono, Skype o e-mail senza limite",
            ],
          },
        ],
      },
      {
        slug: "buchhaltung",
        title: "Contabilità",
        short: "Contabilità finanziaria, debitori, creditori e salari.",
        lead: "La contabilità fa parte di Basis e anche di Premium.",
        sections: [
          {
            title: "Incluso",
            bullets: [
              "Tenuta del libro mastro",
              "Tenuta dei libri ausiliari (debitori e creditori)",
              "Salari, compresi i conteggi mensili e il certificato di salario",
              "Chiusura al 31.12. secondo il CO, con ammortamenti e accantonamenti secondo il diritto fiscale cantonale",
              "Indicatori di bilancio e conto economico",
              "Conteggi AVS e LAINF",
              "Conteggi dell’imposta alla fonte",
              "Licenza software «Vendita» e «Debitori» del partner informatico Comatic AG, per offerte e fatture ai clienti",
            ],
          },
        ],
      },
      {
        slug: "steuerberatung",
        title: "Consulenza fiscale",
        short: "Dichiarazione tratta dalla contabilità, per persone e società.",
        lead: "Questa consulenza fiscale appartiene al pacchetto Basis ed è per i clienti con contabilità. Le tariffe forfettarie di CHF 50 e CHF 100 stanno sulla pagina Consulenza fiscale.",
        sections: [
          {
            title: "Ditte individuali e società di persone",
            body: "Riporto delle cifre della contabilità nella dichiarazione delle persone fisiche del socio. La preparazione di quella dichiarazione non è inclusa.",
          },
          {
            title: "Sagl e SA",
            body: "Preparazione della dichiarazione delle persone giuridiche con le cifre della contabilità.",
          },
          {
            title: "Dichiarazione del titolare",
            bullets: [
              "Formulario principale, compresi gli allegati",
              "Elenco titoli e crediti fino a 10 posizioni",
              "Elenco immobili fino a 6 immobili, compresi i costi di manutenzione",
              "Riepilogo delle spese professionali",
            ],
          },
          {
            title: "Autorità e lavoro supplementare",
            bullets: [
              "Consulenza su IVA, imposta sugli utili immobiliari e imposte su successioni e donazioni",
              "Rappresentanza presso le autorità fiscali",
              "A tempo: procedura di tassazione e di ricorso, utile immobiliare, successioni e donazioni, dichiarazione dell’imposta sugli utili immobiliari",
            ],
          },
        ],
      },
      {
        slug: "rechtsberatung",
        title: "Consulenza legale",
        short: "Diritto del lavoro e assicurazioni sociali.",
        lead: "Nel pacchetto Basis rispondiamo a domande di diritto del lavoro e di diritto delle assicurazioni sociali.",
        sections: [
          {
            title: "Diritto del lavoro",
            body: "Consulenza secondo il CO e la legge sul lavoro: informazioni, e nei casi complessi dopo un confronto con un giurista, oltre a contratti di lavoro e disdette.",
          },
          {
            title: "Assicurazioni sociali",
            body: "Consulenza secondo LAVS, LADI, LPP, LAINF e LCA: informazioni, e nei casi complessi dopo un confronto con un giurista, oltre alla corrispondenza con le autorità su procura.",
          },
        ],
      },
      {
        slug: "unternehmensberatung",
        title: "Consulenza aziendale",
        short: "Finanza, strategia, organizzazione e processi.",
        lead: "La consulenza aziendale fa parte del pacchetto Premium.",
        sections: [
          {
            title: "Incluso",
            bullets: [
              "Consulenza finanziaria: indicatori, piani di liquidità e di finanziamento, budget, valutazione",
              "Strategia: strategie di azienda, di mercato e di crescita, modello di business",
              "Organizzazione: sviluppo, ristrutturazione, risanamento",
              "Processi: ottimizzazione, gestione dei processi, efficienza",
            ],
          },
        ],
      },
      {
        slug: "liegenschaften",
        title: "Immobili",
        short: "Contabilità e gestione di immobili e oggetti in locazione.",
        lead: "Gli immobili fanno parte di Premium e si appoggiano alla contabilità.",
        sections: [
          {
            title: "Incluso",
            bullets: [
              "Libro mastro, libri ausiliari e salari, compreso il certificato di salario",
              "Chiusura al 31.12. secondo il CO",
              "Conteggio periodico delle pigioni e delle spese accessorie",
              "Gestione di immobili e oggetti in locazione",
              "Indirizzi di inquilini, custode e proprietari",
              "Documentazione con piani e foto",
              "Contratti di locazione",
              "Indicatori di bilancio e conto economico",
              "Conteggi AVS, LAINF e imposta alla fonte",
              "Licenza «Vendita» e «Debitori» di Comatic AG per offerte e fatture ai clienti",
            ],
          },
        ],
      },
    ],
    groups: [
      {
        title: "Basis",
        lead: "Generale, contabilità, consulenza fiscale e consulenza legale per l’attività corrente.",
        slugs: ["allgemein", "buchhaltung", "steuerberatung", "rechtsberatung"],
      },
      {
        title: "Premium",
        lead: "Consulenza aziendale, immobili e la stessa contabilità di Basis.",
        slugs: ["unternehmensberatung", "liegenschaften", "buchhaltung"],
      },
    ],
  },
  insurance: {
    title: "Assicurazioni",
    lead: "Malattia, vita, previdenza, veicolo, economia domestica e responsabilità civile privata. I testi stanno nelle pagine dei privati, così ogni polizza ha un solo posto.",
  },
  credit: {
    eyebrow: "Finanziamento",
    heroTitle: "Il credito giusto per i vostri piani",
    title: "Credito privato",
    lead:
      "Consulenza indipendente per credito auto, credito di costruzione e credito privato. Confrontiamo le offerte svizzere e troviamo la rata adatta al vostro budget.",
    facts: [
      { label: "Tasso indicativo", value: "Dal 5.9%" },
      { label: "Durata", value: "6–120 mesi" },
      { label: "Importo", value: "CHF 5'000–250'000" },
      { label: "Condizioni speciali", value: "Dal 3.5%" },
    ],
    rateNote:
      "Tasso indicativo dal 5.9 percento. A seconda del profilo, condizioni speciali dal 3.5 percento possono essere possibili.",
    body: [
      "KSAG Insurance conosce il mercato svizzero del credito e vi accompagna dalla prima valutazione fino all’offerta adatta — anche con assicurazione delle rate.",
      "Questo formulario è una richiesta di consulenza. Non è una domanda vincolante a una banca e qui non si firma alcun contratto.",
    ],
    requirementsTitle: "Requisiti abituali",
    requirements: [
      "Reddito mensile regolare",
      "Età tra 18 e 65 anni",
      "Domicilio in Svizzera, cittadinanza svizzera o permesso B o C",
      "Nessuna esecuzione, pignoramento o attestato di carenza beni",
    ],
    offersTitle: "Quali finanziamenti",
    offers: ["Credito privato", "Credito auto", "Credito di costruzione", "Credito con assicurazione delle rate"],
    formTitle: "Consulenza per un credito privato",
    formNote: "Vi richiamiamo per un colloquio. Qui non si concede un credito e non si firma un contratto.",
  },
  sponsoring: {
    title: "Sponsorizzazioni",
    lead: "Questa pagina è in costruzione.",
    body: "Prendiamo volentieri le richieste di sponsorizzazione di persona. Scriveteci, rispondiamo.",
  },
  jobs: {
    title: "Lavoro e carriera",
    lead: "Questa pagina è in costruzione.",
    body: "Pubblicheremo i posti aperti appena saranno definiti. Fino ad allora raggiungeteci con il formulario di contatto.",
  },
  trust: {
    label: "Consulenza",
    stats: [
      { value: "2009", label: "Con clienti dal" },
      { value: "164", label: "Aziende e partner" },
      { value: "1'700", label: "Clienti e contatti" },
      { value: "1'200", label: "Incontri svolti" },
    ],
    items: [
      "Assicurazione malattia",
      "Previdenza",
      "Veicoli e casa",
      "Crediti e ipoteche",
      "Aziende",
    ],
  },
};
