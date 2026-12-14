import type { ZonaFaq } from "@/lib/zone-lombardia";

export interface ZonaSituazione {
  titolo: string;
  testo: string;
}

export interface ZonaDettagli {
  /** Casi concreti ricorrenti in quella zona. */
  situazioni: ZonaSituazione[];
  /** Comuni e quartieri serviti intorno alla citta, per la coda lunga. */
  comuniServiti: string[];
  /** Note aggiuntive sulla consegna, specifiche della zona. */
  consegnaExtra: string;
  /** Domande ulteriori, specifiche della zona. */
  faqExtra: ZonaFaq[];
}

export const zoneDettagli: Record<string, ZonaDettagli> = {
  milano: {
    situazioni: [
      {
        titolo: "Il trilocale con l'ascensore piccolo",
        testo:
          "È il caso più frequente in città. Il divano scelto entrerebbe benissimo in soggiorno, ma non arriva al quarto piano. Lo costruiamo in moduli che salgono separati e si uniscono in casa: dall'esterno non si vede alcuna differenza rispetto a un pezzo unico.",
      },
      {
        titolo: "Il soggiorno che è anche ufficio",
        testo:
          "Da quando si lavora da casa, molti soggiorni milanesi devono contenere anche una scrivania. Riducendo la profondità del divano di una decina di centimetri e scegliendo una composizione lineare invece di un angolare si libera la parete necessaria senza perdere posti a sedere.",
      },
      {
        titolo: "Il divano che deve fare anche da letto",
        testo:
          "In un bilocale il posto per gli ospiti è il divano. Il punto critico non è l'apertura ma l'ingombro da aperto: va verificato che resti passaggio. In showroom il meccanismo si prova aperto, con le misure del tuo soggiorno davanti.",
      },
    ],
    comuniServiti: [
      "Isola",
      "Porta Romana",
      "Navigli",
      "Città Studi",
      "Brera",
      "Porta Venezia",
      "NoLo",
      "Bicocca",
      "Lambrate",
      "Niguarda",
      "Affori",
      "San Siro",
    ],
    consegnaExtra:
      "Nelle zone a traffico limitato organizziamo la consegna negli orari consentiti e, dove il cortile non permette l'accesso del mezzo, scarichiamo su strada e saliamo a mano. Sono eventualità che valutiamo prima, non il giorno stesso.",
    faqExtra: [
      {
        domanda: "Quanto costa un divano su misura a Milano?",
        risposta:
          "Il prezzo dipende da dimensioni, tipo di imbottitura, categoria del rivestimento ed eventuali meccanismi. Acquistando direttamente da BeMade non si paga il margine del rivenditore, quindi a parità di materiali il costo è inferiore a quello di un negozio di arredamento. Il preventivo è gratuito.",
      },
      {
        domanda: "BeMade ritira il vecchio divano?",
        risposta:
          "Va concordato al momento dell'ordine, così la consegna viene organizzata di conseguenza. Segnalarlo in anticipo è importante soprattutto negli appartamenti milanesi, dove spazio e accessi sono limitati.",
      },
      {
        domanda: "Si può avere un divano su misura per un soggiorno piccolo?",
        risposta:
          "Sì, è proprio il caso in cui la misura su progetto rende di più. Si interviene sulla profondità della seduta, sullo spessore dei braccioli e sulla composizione, recuperando centimetri che un modello di serie non permette di guadagnare.",
      },
    ],
  },

  monza: {
    situazioni: [
      {
        titolo: "Il salone doppio della villetta",
        testo:
          "Nelle case con giardino il soggiorno è spesso lungo e diviso in due zone. Una composizione con penisola orientata verso il televisore separa l'area conversazione dal passaggio verso la sala da pranzo, senza bisogno di aggiungere mobili divisori.",
      },
      {
        titolo: "L'appartamento in centro",
        testo:
          "Nei palazzi del centro gli spazi sono più contenuti e spesso vincolati da porte e corridoi stretti. Qui lavoriamo per sottrazione: profondità ridotta, braccioli sottili, piedi che alzano il divano da terra e fanno sembrare la stanza più ampia.",
      },
      {
        titolo: "La casa nuova con open space",
        testo:
          "Nelle costruzioni recenti il divano è spesso l'unico elemento che separa cucina e zona giorno. Lo rifiniamo sul retro come sul fronte, così può stare al centro della stanza senza che lo schienale risulti una parte nascosta.",
      },
    ],
    comuniServiti: [
      "San Fruttuoso",
      "Triante",
      "San Rocco",
      "Cederna",
      "Sant'Albino",
      "Villasanta",
      "Brugherio",
      "Muggiò",
      "Vedano al Lambro",
      "Biassono",
      "Concorezzo",
      "Agrate Brianza",
    ],
    consegnaExtra:
      "Essendo il laboratorio a pochi chilometri, su Monza riusciamo spesso a essere flessibili sulla data e a gestire senza difficoltà eventuali regolazioni nei giorni successivi alla consegna.",
    faqExtra: [
      {
        domanda: "Quanto costa un divano su misura a Monza?",
        risposta:
          "Il costo dipende da misure, imbottitura, categoria del rivestimento ed eventuali meccanismi relax. Comprando direttamente dal produttore non si paga il ricarico del rivenditore. Il preventivo in showroom è gratuito e senza impegno.",
      },
      {
        domanda: "Si può ordinare un divano uguale a uno visto altrove?",
        risposta:
          "Non copiamo modelli di altri marchi, ma partendo da una fotografia possiamo capire quale caratteristica ti interessa — la seduta profonda, lo schienale basso, un certo tipo di bracciolo — e proporti la soluzione BeMade più vicina a quella esigenza.",
      },
      {
        domanda: "Quanto tempo serve per ricevere il divano a Monza?",
        risposta:
          "I tempi vengono confermati all'ordine e dipendono dal modello e dal rivestimento. Alcuni modelli sono disponibili in pronta consegna; per gli altri la vicinanza del laboratorio di Meda permette tempi più prevedibili rispetto a chi dipende da fornitori esterni.",
      },
    ],
  },

  lissone: {
    situazioni: [
      {
        titolo: "Sostituire un divano di qualità",
        testo:
          "Chi a Lissone cambia divano spesso ne aveva uno buono, durato vent'anni, e teme di non trovare più quella solidità. Partiamo da lì: si guarda insieme com'era fatto il precedente e si ricostruisce lo stesso livello di struttura con materiali attuali.",
      },
      {
        titolo: "Abbinare il divano a mobili già presenti",
        testo:
          "Quando in casa ci sono pezzi di valore, il divano non deve competere. Portando una foto dell'ambiente e, se possibile, un campione del legno o del tessuto esistente, scegliamo tonalità e finiture che si inseriscono invece di stonare.",
      },
      {
        titolo: "Il divano per la taverna",
        testo:
          "Molte case della zona hanno un piano interrato usato come seconda zona giorno. Lì contano robustezza e facilità di pulizia più dell'estetica: orientiamo su rivestimenti resistenti e, dove serve, sfoderabili, e su una struttura che regga un uso intenso.",
      },
    ],
    comuniServiti: [
      "Monza",
      "Desio",
      "Muggiò",
      "Macherio",
      "Sovico",
      "Biassono",
      "Vedano al Lambro",
      "Albiate",
      "Seregno",
      "Bovisio Masciago",
    ],
    consegnaExtra:
      "La distanza minima dal laboratorio permette di fissare la consegna con poco preavviso e di tornare rapidamente in caso di messe a punto, senza che diventi una pratica da programmare a settimane.",
    faqExtra: [
      {
        domanda: "Quanto dura un divano artigianale?",
        risposta:
          "Dipende dalla struttura e dall'uso, ma un telaio in legno con cinghie elastiche ben montate e imbottiture di densità adeguata mantiene la forma per molti anni. BeMade copre la struttura con 10 anni di garanzia.",
      },
      {
        domanda: "Si può rifoderare un divano BeMade in futuro?",
        risposta:
          "Sì. Essendo la produzione interna, è possibile realizzare nuove fodere mantenendo la struttura esistente: una soluzione che allunga la vita del divano e costa meno di un acquisto nuovo.",
      },
      {
        domanda: "BeMade restaura divani già esistenti?",
        risposta:
          "Sì, BeMade si occupa anche del restauro di divani. È una valutazione che si fa caso per caso, a seconda dello stato della struttura e del tipo di intervento necessario.",
      },
    ],
  },

  seregno: {
    situazioni: [
      {
        titolo: "La prima casa",
        testo:
          "Per una giovane coppia il divano è spesso il primo acquisto importante dopo la cucina. Qui il lavoro utile è dimensionare bene: meglio un divano giusto per la stanza di oggi che uno grande comprato pensando a una casa futura.",
      },
      {
        titolo: "La famiglia con bambini piccoli",
        testo:
          "Con i bambini il divano prende macchie, salti e briciole. Orientiamo su rivestimenti sfoderabili e lavabili e su sedute sostenute, che reggono meglio l'uso disordinato di tutti i giorni senza cedere nel giro di due anni.",
      },
      {
        titolo: "La seduta per chi fa fatica ad alzarsi",
        testo:
          "Quando in casa c'è una persona anziana, la seduta troppo bassa o troppo morbida diventa un problema quotidiano. Alziamo l'altezza da terra di qualche centimetro e aumentiamo la densità dell'imbottitura: due modifiche semplici che cambiano l'uso del divano.",
      },
    ],
    comuniServiti: [
      "Meda",
      "Seveso",
      "Barlassina",
      "Giussano",
      "Carate Brianza",
      "Albiate",
      "Verano Brianza",
      "Desio",
      "Lissone",
      "Cesano Maderno",
      "Bovisio Masciago",
      "Macherio",
    ],
    consegnaExtra:
      "Da Seregno il laboratorio è a dieci minuti: la consegna si organizza con facilità anche in tempi stretti e, se dopo qualche giorno qualcosa va regolato, si risolve rapidamente.",
    faqExtra: [
      {
        domanda: "Quale altezza di seduta scegliere?",
        risposta:
          "Dipende da chi usa il divano. Una seduta più alta da terra e più sostenuta facilita l'alzarsi ed è consigliata quando in casa ci sono persone anziane; una più bassa e morbida è adatta a chi sul divano preferisce sdraiarsi.",
      },
      {
        domanda: "Conviene un divano sfoderabile con i bambini?",
        risposta:
          "Sì. La possibilità di sfilare e lavare le fodere evita l'intervento di un tappezziere alla prima macchia importante e, nell'uso quotidiano di una famiglia, si ripaga rapidamente.",
      },
      {
        domanda: "Si possono aggiungere moduli al divano in futuro?",
        risposta:
          "Nelle composizioni modulari è generalmente possibile. Va previsto in fase di progetto, segnalando l'intenzione al momento dell'ordine, così da scegliere un modello che lo consenta e annotare il rivestimento utilizzato.",
      },
    ],
  },

  desio: {
    situazioni: [
      {
        titolo: "Non riuscire a scegliere tra due modelli",
        testo:
          "Succede spesso di restare indecisi fra due sedute che sulla carta sembrano simili. Essendo a dieci minuti, si può tornare a distanza di qualche giorno e riprovarle: la seconda prova, a mente fredda, scioglie quasi sempre il dubbio.",
      },
      {
        titolo: "Il divano davanti alla televisione",
        testo:
          "Se il divano è quello su cui si passano le serate, contano l'inclinazione dello schienale e il poggiatesta. Una regolazione sbagliata costringe il collo in posizione innaturale: va provata di persona, perché nessuna scheda tecnica la descrive.",
      },
      {
        titolo: "Il salotto stretto per l'angolare",
        testo:
          "Molti vorrebbero un angolare ma la stanza non lo permette. Spesso la soluzione è una penisola più corta del previsto, che dà la stessa possibilità di allungare le gambe occupando una trentina di centimetri in meno.",
      },
    ],
    comuniServiti: [
      "Seregno",
      "Lissone",
      "Muggiò",
      "Nova Milanese",
      "Bovisio Masciago",
      "Cesano Maderno",
      "Varedo",
      "Limbiate",
      "Monza",
    ],
    consegnaExtra:
      "Concordiamo giorno e fascia oraria in anticipo e, trattandosi di pochi chilometri, riusciamo a essere puntuali senza le finestre di consegna di mezza giornata tipiche dei corrieri.",
    faqExtra: [
      {
        domanda: "Meglio una seduta morbida o sostenuta?",
        risposta:
          "Una seduta morbida è piacevole per sdraiarsi ma cede prima; una sostenuta mantiene la forma più a lungo e facilita l'alzarsi. In showroom si possono provare entrambe una dopo l'altra, che è l'unico modo per capire quale si preferisce davvero.",
      },
      {
        domanda: "Si può scegliere l'inclinazione dello schienale?",
        risposta:
          "Sì, è una delle personalizzazioni possibili lavorando su misura. Uno schienale più inclinato aumenta il comfort di chi guarda la televisione, mentre uno più verticale è adatto a chi sta seduto composto.",
      },
      {
        domanda: "Quanto spazio serve per un divano angolare?",
        risposta:
          "Dipende dalla composizione: dove l'angolare completo non entra, spesso funziona una penisola più corta, che offre lo stesso appoggio per le gambe occupando meno spazio. La verifica si fa sulle misure reali della stanza.",
      },
    ],
  },

  cantu: {
    situazioni: [
      {
        titolo: "Il dettaglio che non si trova a catalogo",
        testo:
          "Una cucitura a contrasto, un piede in legno di una certa forma, un bracciolo più sottile di due centimetri. Sono richieste che un rivenditore deve inoltrare al fornitore e che qui si decidono parlando con chi costruisce il divano.",
      },
      {
        titolo: "Il divano in una casa d'arredo importante",
        testo:
          "Quando in casa ci sono mobili di pregio, il divano deve dialogare con loro. Si parte dalle essenze e dalle tonalità già presenti e si sceglie un rivestimento che le accompagni, evitando che il pezzo nuovo sembri appoggiato lì per caso.",
      },
      {
        titolo: "Valutare la struttura, non solo l'aspetto",
        testo:
          "Chi lavora o ha lavorato nel settore vuole vedere come è fatto dentro. In showroom mostriamo telaio, cinghie e densità delle imbottiture: è un confronto tecnico che facciamo volentieri, perché è dove la differenza si vede davvero.",
      },
    ],
    comuniServiti: [
      "Cermenate",
      "Figino Serenza",
      "Novedrate",
      "Carimate",
      "Mariano Comense",
      "Carugo",
      "Arosio",
      "Brenna",
      "Alzate Brianza",
      "Capiago Intimiano",
      "Inverigo",
    ],
    consegnaExtra:
      "Nelle case con scale interne strette o rampe esterne valutiamo in anticipo il percorso. Dove il pezzo unico non passa, la costruzione in moduli risolve senza compromessi sull'aspetto finale.",
    faqExtra: [
      {
        domanda: "Che tipo di legno viene usato per i telai?",
        risposta:
          "I telai BeMade sono in legno e vengono realizzati nel laboratorio di Meda sulle misure concordate. In showroom è possibile vedere direttamente la struttura e i materiali impiegati.",
      },
      {
        domanda: "Si possono scegliere i piedi del divano?",
        risposta:
          "Sì. Forma, altezza e finitura dei piedi rientrano fra le personalizzazioni possibili e incidono parecchio sull'aspetto finale: piedi più alti alleggeriscono visivamente il divano, quelli bassi lo rendono più compatto.",
      },
      {
        domanda: "Si possono fare cuciture a vista o a contrasto?",
        risposta:
          "Sì, le fodere vengono cucite internamente, quindi dettagli come cuciture a vista, profili a contrasto o trapuntature particolari sono realizzabili senza passare da un fornitore esterno.",
      },
    ],
  },

  como: {
    situazioni: [
      {
        titolo: "La casa sul lago usata nei weekend",
        testo:
          "Una casa vissuta a tratti mette alla prova i rivestimenti: umidità nei mesi freddi, luce diretta d'estate, nessuno che arieggia durante la settimana. Qui la scelta del tessuto conta più del modello, e va fatta sapendo come verrà usata la casa.",
      },
      {
        titolo: "La villa con il soggiorno affacciato sull'acqua",
        testo:
          "Quando una parete è quasi tutta vetrata, il divano va orientato verso la vista e lo schienale resta esposto. Lo rifiniamo come il fronte, e scegliamo tonalità che reggano la luce intensa senza scolorire in modo evidente.",
      },
      {
        titolo: "Il rivestimento che deve durare",
        testo:
          "In una zona dove il tessuto è cultura, la domanda ricorrente è quanto reggerà. Mostriamo le differenze concrete fra le categorie: resistenza all'abrasione, comportamento con le macchie, possibilità di sfoderare e lavare.",
      },
    ],
    comuniServiti: [
      "Cernobbio",
      "Camerlata",
      "Rebbio",
      "Albate",
      "Breccia",
      "Tavernerio",
      "Grandate",
      "Montano Lucino",
      "San Fermo della Battaglia",
      "Casnate con Bernate",
      "Blevio",
    ],
    consegnaExtra:
      "Per le abitazioni sul lago con accessi pedonali, scale esterne o strade strette concordiamo in anticipo come arrivare: sono situazioni che vanno previste prima, non risolte davanti al cancello.",
    faqExtra: [
      {
        domanda: "Quale tessuto resiste meglio all'umidità?",
        risposta:
          "Nelle case umide o usate a intermittenza conviene evitare fibre che trattengono umidità e privilegiare rivestimenti più tecnici o sfoderabili, che permettono il lavaggio. La scelta viene fatta in showroom in base all'esposizione e all'uso reale della casa.",
      },
      {
        domanda: "Il sole scolorisce il divano?",
        risposta:
          "La luce diretta prolungata altera nel tempo qualsiasi rivestimento, con intensità diversa a seconda del colore e del materiale. Nelle stanze molto esposte si orienta su tonalità e tessuti meno sensibili, e si valuta l'orientamento del divano.",
      },
      {
        domanda: "BeMade consegna anche nelle seconde case?",
        risposta:
          "Sì, in tutta la Lombardia. Per le seconde case è sufficiente concordare una data in cui qualcuno possa essere presente, dato che consegna e montaggio vengono eseguiti dal nostro personale.",
      },
    ],
  },

  vimercate: {
    situazioni: [
      {
        titolo: "Il divano relax da provare davvero",
        testo:
          "Un meccanismo relax si giudica azionandolo più volte: la fluidità del movimento, il rumore del motore, il punto in cui si ferma il poggiagambe. Sono differenze che si colgono in due minuti di prova e che nessuna descrizione restituisce.",
      },
      {
        titolo: "La ristrutturazione ancora in corso",
        testo:
          "Capita spesso di arrivare con la planimetria e i muri non ancora finiti. È il momento migliore: si decide la composizione prima che le prese e i punti luce siano fissati, evitando di scoprire dopo che il divano copre una presa.",
      },
      {
        titolo: "Due persone con esigenze diverse",
        testo:
          "Chi preferisce la seduta rigida e chi quella morbida possono convivere: in una composizione modulare si possono differenziare le sedute, oppure prevedere un posto relax indipendente dal resto del divano.",
      },
    ],
    comuniServiti: [
      "Arcore",
      "Concorezzo",
      "Agrate Brianza",
      "Burago di Molgora",
      "Bellusco",
      "Ornago",
      "Ronco Briantino",
      "Usmate Velate",
      "Carnate",
      "Bernareggio",
      "Sulbiate",
    ],
    consegnaExtra:
      "Per i divani con meccanismi elettrici verifichiamo in anticipo la posizione della presa di corrente, così alla consegna il collegamento è immediato e non restano cavi in vista.",
    faqExtra: [
      {
        domanda: "I divani relax sono elettrici o manuali?",
        risposta:
          "Esistono entrambe le soluzioni. I meccanismi elettrici offrono una regolazione più graduale e richiedono una presa di corrente vicina; quelli manuali sono più semplici e non hanno bisogno di alimentazione. In showroom si possono provare tutti e due.",
      },
      {
        domanda: "Si possono avere sedute con rigidità diverse nello stesso divano?",
        risposta:
          "Sì, nelle composizioni modulari è possibile differenziare le sedute, utile quando chi usa il divano ha preferenze opposte sulla morbidezza.",
      },
      {
        domanda: "Conviene venire prima o dopo la ristrutturazione?",
        risposta:
          "Prima. Decidere la composizione mentre i lavori sono in corso permette di posizionare prese e punti luce in funzione del divano, invece di adattare il divano a impianti già realizzati.",
      },
    ],
  },

  "cesano-maderno": {
    situazioni: [
      {
        titolo: "Arredare divano e camera insieme",
        testo:
          "Molti arrivano per il divano e scoprono che produciamo anche letti e materassi. Affrontare le due cose nello stesso progetto permette di coordinare tessuti e tempi di consegna, invece di gestire due fornitori e due appuntamenti.",
      },
      {
        titolo: "Il trasloco con date da rispettare",
        testo:
          "Quando c'è una data di consegna delle chiavi, i tempi contano più di tutto. Non dipendendo da fornitori esterni possiamo dire con precisione quando il divano sarà pronto e, se la data slitta, riprogrammare senza passare da intermediari.",
      },
      {
        titolo: "La messa a punto dopo la consegna",
        testo:
          "Capita che un cuscino vada ricalibrato o un piede registrato dopo i primi giorni di utilizzo. Con il laboratorio a dieci minuti è un intervento breve, non una pratica di assistenza da aprire e seguire.",
      },
    ],
    comuniServiti: [
      "Seveso",
      "Barlassina",
      "Bovisio Masciago",
      "Varedo",
      "Limbiate",
      "Desio",
      "Meda",
      "Lentate sul Seveso",
      "Solaro",
      "Ceriano Laghetto",
    ],
    consegnaExtra:
      "Trattandosi di pochi chilometri, possiamo adattarci con facilità a date legate a traslochi o fine lavori, anche quando vengono spostate con poco preavviso.",
    faqExtra: [
      {
        domanda: "BeMade produce anche letti e materassi?",
        risposta:
          "Sì. Oltre ai divani, BeMade realizza letti e materassi, visibili in showroom. Affrontare divano e zona notte nello stesso progetto permette di coordinare rivestimenti e tempi di consegna.",
      },
      {
        domanda: "Si può fissare la consegna in una data precisa?",
        risposta:
          "Sì, la data si concorda e, non dipendendo da fornitori esterni per la produzione, può essere riprogrammata con flessibilità se cambiano i tempi di un trasloco o di una ristrutturazione.",
      },
      {
        domanda: "Cosa copre la garanzia di 10 anni?",
        risposta:
          "La garanzia decennale riguarda la struttura del divano. Le condizioni complete, comprese le parti soggette a usura normale, vengono illustrate in showroom prima dell'acquisto.",
      },
    ],
  },

  giussano: {
    situazioni: [
      {
        titolo: "Scegliere il rivestimento con calma",
        testo:
          "La differenza fra due tessuti non si coglie da un campione di dieci centimetri. In showroom si vedono applicati su divani interi, sotto la stessa luce, ed è lì che si capisce quale regge il confronto con la propria casa.",
      },
      {
        titolo: "Il divano che deve durare vent'anni",
        testo:
          "Chi in Brianza compra un divano spesso non pensa di cambiarlo a breve. Questo sposta l'attenzione dalla moda alla costruzione: telaio, cinghie, densità delle imbottiture, e la possibilità di rifoderarlo fra qualche anno invece di sostituirlo.",
      },
      {
        titolo: "La misura che non esiste a catalogo",
        testo:
          "Una parete di due metri e settanta non è servita bene né da un tre posti né da un due posti. Costruendo su misura si riempie esattamente quello spazio, senza i dieci centimetri vuoti che si notano ogni volta che si entra.",
      },
    ],
    comuniServiti: [
      "Carate Brianza",
      "Verano Brianza",
      "Briosco",
      "Arosio",
      "Mariano Comense",
      "Seregno",
      "Albiate",
      "Besana in Brianza",
      "Inverigo",
    ],
    consegnaExtra:
      "La vicinanza al laboratorio rende semplice fissare la consegna e, se serve, intervenire nei giorni successivi senza attese.",
    faqExtra: [
      {
        domanda: "Quanti campioni di tessuto si possono vedere?",
        risposta:
          "In showroom è disponibile una gamma ampia di rivestimenti, divisi per categoria e caratteristiche. Si possono confrontare direttamente sui divani esposti, che è il modo più affidabile per capire come renderà un tessuto su un pezzo intero.",
      },
      {
        domanda: "Si può portare a casa un campione prima di decidere?",
        risposta:
          "È una richiesta frequente, perché la luce di casa cambia la resa di un colore. Va concordata in showroom con chi segue il progetto.",
      },
      {
        domanda: "Qual è la differenza fra divano su misura e divano componibile?",
        risposta:
          "Un componibile si costruisce accostando moduli standard; un divano su misura viene realizzato sulle dimensioni richieste, con la possibilità di intervenire su profondità, altezza e proporzioni. BeMade lavora su misura nel laboratorio di Meda.",
      },
    ],
  },

  lecco: {
    situazioni: [
      {
        titolo: "Il soggiorno stretto e lungo",
        testo:
          "È la forma ricorrente nelle case di ringhiera e nei condomini anni Sessanta della zona. Un divano lineare lungo e poco profondo libera il passaggio, dove un angolare chiuderebbe la stanza rendendola inutilizzabile.",
      },
      {
        titolo: "La casa in montagna o sul lago",
        testo:
          "Seconde case e abitazioni in quota restano chiuse per settimane. Conta la resistenza all'umidità e la facilità di manutenzione più della morbidezza: si sceglie un rivestimento che regga le condizioni reali di quella casa.",
      },
      {
        titolo: "Le scale strette dei palazzi vecchi",
        testo:
          "Nei centri storici la rampa è spesso il vero vincolo. Verifichiamo il percorso prima della consegna e, dove il pezzo unico non sale, costruiamo il divano in moduli assemblabili sul posto.",
      },
    ],
    comuniServiti: [
      "Valmadrera",
      "Malgrate",
      "Civate",
      "Garlate",
      "Pescate",
      "Olginate",
      "Calolziocorte",
      "Ballabio",
      "Oggiono",
      "Merate",
    ],
    consegnaExtra:
      "Per le abitazioni in zone con accessi difficili o parcheggio limitato concordiamo in anticipo orario e modalità, così il mezzo trova spazio e la consegna non si blocca sul posto.",
    faqExtra: [
      {
        domanda: "Cosa fare se le scale sono troppo strette?",
        risposta:
          "Si verifica il percorso prima dell'ordine. Quando un divano montato non passa, lo realizziamo in moduli che salgono separatamente e vengono uniti in casa: il risultato finale è identico a un pezzo unico.",
      },
      {
        domanda: "Quali misure servono per il preventivo?",
        risposta:
          "Larghezza della parete, profondità disponibile e posizione di porte, finestre e termosifoni. Utile anche una fotografia della stanza: insieme bastano per capire cosa entra davvero e cosa no.",
      },
      {
        domanda: "BeMade consegna anche in zone collinari o di montagna?",
        risposta:
          "Sì, la consegna copre tutta la Lombardia. Per le abitazioni con accessi stretti o strade in pendenza concordiamo prima le modalità, così da arrivare preparati.",
      },
    ],
  },

  bergamo: {
    situazioni: [
      {
        titolo: "Decidere tutto in una sola visita",
        testo:
          "Da Bergamo non si torna tre volte. Conviene arrivare con le misure della stanza e una fotografia: in un unico appuntamento si vedono i modelli, si confrontano i rivestimenti e si esce con un preventivo completo.",
      },
      {
        titolo: "La casa in Città Alta",
        testo:
          "Nei palazzi storici gli accessi sono il punto critico: androni stretti, scale in pietra, nessun ascensore. Sono situazioni che vanno verificate prima dell'ordine, e che la costruzione in moduli risolve quasi sempre.",
      },
      {
        titolo: "Il confronto con il negozio sotto casa",
        testo:
          "Molti arrivano avendo già un preventivo locale. Il confronto utile non è solo sul prezzo: conviene chiedere a entrambi chi costruisce il divano, con quali materiali e chi interviene se fra tre anni serve assistenza.",
      },
    ],
    comuniServiti: [
      "Città Alta",
      "Longuelo",
      "Colognola",
      "Valtesse",
      "Redona",
      "Dalmine",
      "Treviolo",
      "Seriate",
      "Curno",
      "Ponte San Pietro",
      "Stezzano",
      "Azzano San Paolo",
    ],
    consegnaExtra:
      "La distanza non cambia le condizioni: consegna e montaggio sono eseguiti dal personale BeMade anche a Bergamo, con data concordata in anticipo.",
    faqExtra: [
      {
        domanda: "Vale la pena spostarsi da Bergamo per comprare un divano in Brianza?",
        risposta:
          "Dipende dalla spesa. Su un divano importante la differenza fra acquisto diretto dal produttore e acquisto in negozio si misura in centinaia di euro, a fronte di un viaggio di circa 40 minuti da fare una volta sola.",
      },
      {
        domanda: "Cosa portare alla prima visita?",
        risposta:
          "Le misure della parete e della stanza, una fotografia dell'ambiente e, se c'è, la planimetria. Con questi elementi si può arrivare a una proposta concreta già durante il primo appuntamento.",
      },
      {
        domanda: "Serve un appuntamento o si può passare liberamente?",
        risposta:
          "Si può passare negli orari di apertura, ma per chi arriva da lontano conviene prenotare: così c'è una persona dedicata per tutta la visita, senza attese.",
      },
    ],
  },

  varese: {
    situazioni: [
      {
        titolo: "Il salone grande da riempire bene",
        testo:
          "Nelle ville della zona il rischio opposto a quello milanese: stanze ampie dove un divano standard sembra piccolo e isolato. Una composizione su misura, eventualmente con due elementi affacciati, dà proporzione all'ambiente.",
      },
      {
        titolo: "Il divano relax per la sera",
        testo:
          "Chi passa la sera sul divano chiede spesso una seduta reclinabile. Vale la pena provarla di persona: fra un meccanismo e l'altro cambiano la corsa, il punto di arresto e il rumore, e sono differenze che si notano ogni giorno.",
      },
      {
        titolo: "Coordinare divano e poltrone",
        testo:
          "Spesso il progetto non riguarda solo il divano. Realizzando tutto nello stesso laboratorio, rivestimenti e proporzioni restano coerenti, cosa difficile quando i pezzi arrivano da fornitori diversi.",
      },
    ],
    comuniServiti: [
      "Masnago",
      "Biumo",
      "Casbeno",
      "Bizzozero",
      "Gazzada Schianno",
      "Malnate",
      "Induno Olona",
      "Azzate",
      "Buguggiate",
      "Castiglione Olona",
      "Tradate",
    ],
    consegnaExtra:
      "Anche da Varese consegna e montaggio sono inclusi e vengono eseguiti dal nostro personale, con data concordata in anticipo.",
    faqExtra: [
      {
        domanda: "Si possono realizzare anche poltrone coordinate?",
        risposta:
          "Sì. Lavorando nello stesso laboratorio è possibile coordinare divano e poltrone per rivestimento, altezza di seduta e proporzioni, mantenendo coerenza fra i pezzi.",
      },
      {
        domanda: "Quanto occupa un divano relax quando è aperto?",
        risposta:
          "Dipende dal meccanismo: la corsa del poggiagambe può richiedere parecchi centimetri in avanti o indietro. In showroom si misura con il divano aperto, così si verifica che in casa resti spazio sufficiente.",
      },
      {
        domanda: "Come si arreda un soggiorno molto grande?",
        risposta:
          "In una stanza ampia un divano singolo rischia di sembrare sottodimensionato. Si lavora sulle proporzioni, valutando composizioni più lunghe o due elementi affacciati, in modo che l'arredo regga la scala dell'ambiente.",
      },
    ],
  },

  saronno: {
    situazioni: [
      {
        titolo: "Arrivare con un preventivo già in mano",
        testo:
          "Capita spesso, e va benissimo. La cosa utile è confrontare voce per voce: che struttura, che imbottitura, che categoria di tessuto. Due preventivi simili nel totale possono descrivere divani molto diversi.",
      },
      {
        titolo: "Capire cosa si paga davvero",
        testo:
          "Nel prezzo di un divano da rivenditore una parte è margine commerciale. Comprando dal produttore quella voce non c'è: a parità di spesa si ottengono materiali migliori, oppure lo stesso divano costa meno.",
      },
      {
        titolo: "Il divano per il monolocale o la casa in affitto",
        testo:
          "Quando la casa è provvisoria si cerca qualcosa di dimensionato bene e non eccessivo. Si privilegiano misure contenute e una struttura che regga un eventuale trasloco senza rovinarsi.",
      },
    ],
    comuniServiti: [
      "Caronno Pertusella",
      "Origgio",
      "Uboldo",
      "Gerenzano",
      "Cislago",
      "Solaro",
      "Ceriano Laghetto",
      "Cogliate",
      "Misinto",
      "Rovello Porro",
      "Turate",
      "Garbagnate Milanese",
    ],
    consegnaExtra:
      "La consegna è concordata su appuntamento e il montaggio è eseguito dal nostro personale, senza costi aggiuntivi a sorpresa in fattura.",
    faqExtra: [
      {
        domanda: "Il prezzo comprende consegna e montaggio?",
        risposta:
          "Consegna e montaggio in tutta la Lombardia sono eseguiti dal personale BeMade. Le condizioni esatte vengono indicate nel preventivo, così non ci sono voci che compaiono solo alla fine.",
      },
      {
        domanda: "Come si confrontano due preventivi per un divano?",
        risposta:
          "Guardando le voci, non il totale: tipo di struttura, densità delle imbottiture, categoria del rivestimento, se consegna e montaggio sono inclusi e quale garanzia copre la struttura. È lì che due cifre simili rivelano divani diversi.",
      },
      {
        domanda: "Si può pagare a rate?",
        risposta:
          "Le modalità di pagamento disponibili vengono illustrate in showroom al momento del preventivo, insieme alle condizioni applicabili.",
      },
    ],
  },

  "busto-arsizio": {
    situazioni: [
      {
        titolo: "Il divano con bambini e animali",
        testo:
          "Unghie, briciole e macchie sono la norma, non l'eccezione. La scelta ricade su rivestimenti resistenti all'abrasione e preferibilmente sfoderabili, perché poter lavare una fodera evita di convivere con un segno per anni.",
      },
      {
        titolo: "Il tessuto che non deve pelucchiare",
        testo:
          "È una preoccupazione ricorrente in una zona di tradizione tessile. In showroom si vedono le differenze fra le categorie e si capisce quali reggono meglio l'uso quotidiano e quali vanno trattati con più riguardo.",
      },
      {
        titolo: "Il divano della sala grande",
        testo:
          "Molte case della zona hanno una sala ampia usata anche per ospitare. Una composizione con penisola o un divano più lungo del consueto sfrutta lo spazio, invece di lasciare l'impressione di una stanza arredata a metà.",
      },
    ],
    comuniServiti: [
      "Sacconago",
      "Borsano",
      "Castellanza",
      "Olgiate Olona",
      "Gallarate",
      "Samarate",
      "Cassano Magnago",
      "Fagnano Olona",
      "Marnate",
      "Solbiate Olona",
      "Legnano",
    ],
    consegnaExtra:
      "La consegna avviene su appuntamento con montaggio incluso, anche per le composizioni più grandi che richiedono assemblaggio in casa.",
    faqExtra: [
      {
        domanda: "Qual è il tessuto più resistente per un divano?",
        risposta:
          "Dipende dall'uso. Per famiglie con bambini o animali si orientano le scelte su rivestimenti ad alta resistenza all'abrasione e sfoderabili. In showroom si confrontano le categorie e le rispettive caratteristiche.",
      },
      {
        domanda: "I divani BeMade sono sfoderabili?",
        risposta:
          "Molti modelli lo sono, a seconda del rivestimento scelto. È una caratteristica da indicare fin dall'inizio, perché incide sulla scelta del tessuto e sulla costruzione delle fodere.",
      },
      {
        domanda: "Come si pulisce un divano in tessuto?",
        risposta:
          "Le indicazioni cambiano in base al rivestimento e vengono fornite insieme al divano. Nei modelli sfoderabili la fodera si sfila e si lava seguendo le istruzioni specifiche del tessuto scelto.",
      },
    ],
  },

  legnano: {
    situazioni: [
      {
        titolo: "Il divano letto usato davvero",
        testo:
          "Se gli ospiti dormono lì più volte all'anno, il materasso conta quanto la seduta. Un divano letto scelto solo per l'estetica diventa un problema alla seconda notte: va provato aperto, non solo guardato chiuso.",
      },
      {
        titolo: "La stanza che cambia funzione",
        testo:
          "Uno studio che la sera diventa camera per gli ospiti richiede un divano che faccia bene entrambe le cose. Si lavora sull'ingombro da aperto e sulla facilità del meccanismo, perché un'apertura faticosa non viene usata.",
      },
      {
        titolo: "Una visita sola, ben organizzata",
        testo:
          "Da Legnano a Meda c'è circa un'ora. Prenotando l'appuntamento si trova una persona dedicata per tutta la visita e si riesce a vedere, provare e preventivare senza doverci tornare.",
      },
    ],
    comuniServiti: [
      "San Giorgio su Legnano",
      "San Vittore Olona",
      "Cerro Maggiore",
      "Rescaldina",
      "Parabiago",
      "Canegrate",
      "Villa Cortese",
      "Dairago",
      "Nerviano",
      "Castellanza",
      "Busto Arsizio",
    ],
    consegnaExtra:
      "Anche a un'ora dal laboratorio consegna e montaggio restano a carico del nostro personale, con data concordata in anticipo.",
    faqExtra: [
      {
        domanda: "I divani letto BeMade hanno un materasso vero?",
        risposta:
          "Le caratteristiche del materasso dipendono dal meccanismo scelto e si valutano in showroom. Se il divano letto viene usato spesso, è l'elemento su cui vale la pena soffermarsi più che sull'aspetto esterno.",
      },
      {
        domanda: "Quanto spazio serve per aprire un divano letto?",
        risposta:
          "Va considerato l'ingombro da aperto, non solo quello da chiuso. In showroom si apre il meccanismo e si misura, così si verifica in anticipo che in casa resti spazio per passare.",
      },
      {
        domanda: "Conviene prenotare la visita?",
        risposta:
          "Per chi arriva da lontano sì: con l'appuntamento c'è una persona dedicata per tutta la visita e si riesce a concludere in un solo viaggio.",
      },
    ],
  },

  "sesto-san-giovanni": {
    situazioni: [
      {
        titolo: "Il palazzo anni Sessanta",
        testo:
          "Ascensori piccoli, pianerottoli stretti, porte che non girano. È la situazione tipica dei condomini della zona, e il motivo per cui costruiamo spesso in moduli: salgono separati e si montano in casa.",
      },
      {
        titolo: "Il soggiorno da rivedere",
        testo:
          "Molti appartamenti hanno una zona giorno che funziona male più per disposizione che per metratura. Spostando l'orientamento del divano e scegliendo una profondità diversa si recupera spazio senza toccare un muro.",
      },
      {
        titolo: "Cambiare senza rifare tutto",
        testo:
          "Quando il resto dell'arredo resta, il divano nuovo deve inserirsi. Si parte dai colori e dai materiali già presenti, per evitare l'effetto del pezzo nuovo che stona con quello che c'era prima.",
      },
    ],
    comuniServiti: [
      "Rondò",
      "Marelli",
      "Cascina Gatti",
      "Villaggio Falck",
      "Cinisello Balsamo",
      "Cologno Monzese",
      "Bresso",
      "Brugherio",
      "Monza",
      "Milano",
    ],
    consegnaExtra:
      "Nei condomini con ascensori piccoli o cortili stretti verifichiamo il percorso prima della consegna, così alla data stabilita il divano entra senza imprevisti.",
    faqExtra: [
      {
        domanda: "Cosa succede se il divano non entra in ascensore?",
        risposta:
          "Si verifica prima dell'ordine. Dove l'ascensore o le scale non bastano, il divano viene costruito in moduli che salgono separatamente e vengono assemblati in casa, senza differenze nel risultato finale.",
      },
      {
        domanda: "Serve misurare l'ascensore prima di ordinare?",
        risposta:
          "Sì, è uno dei dati più utili insieme alla larghezza delle porte e del pianerottolo. Bastano misure indicative per capire se il divano può salire montato o se conviene realizzarlo in moduli.",
      },
      {
        domanda: "Si può vedere il divano prima della consegna?",
        risposta:
          "I modelli e i rivestimenti si vedono e si provano in showroom prima dell'ordine. Per lo stato di avanzamento della produzione è sufficiente contattare lo showroom di riferimento.",
      },
    ],
  },

  "cinisello-balsamo": {
    situazioni: [
      {
        titolo: "Vedere i divani montati, non a catalogo",
        testo:
          "Una fotografia non dice quanto è profonda una seduta né quanto è rigido uno schienale. In showroom i divani si provano montati, uno accanto all'altro, ed è il confronto diretto a far capire quale funziona.",
      },
      {
        titolo: "Parlare con chi costruisce",
        testo:
          "In un negozio di arredamento la richiesta particolare va inoltrata al fornitore e torna indietro giorni dopo. Qui la risposta su una modifica arriva subito, perché il laboratorio è lo stesso che realizzerà il divano.",
      },
      {
        titolo: "Il salotto del condominio tipo",
        testo:
          "Zona giorno rettangolare, finestra su un lato, televisione sull'altro. È la configurazione più frequente, e quella in cui qualche centimetro di profondità in meno cambia davvero la vivibilità della stanza.",
      },
    ],
    comuniServiti: [
      "Balsamo",
      "Crocetta",
      "Sant'Eusebio",
      "Robecco",
      "Bellaria",
      "Sesto San Giovanni",
      "Bresso",
      "Cormano",
      "Paderno Dugnano",
      "Nova Milanese",
      "Cusano Milanino",
      "Muggiò",
    ],
    consegnaExtra:
      "La consegna è su appuntamento con montaggio incluso; nei condomini con accessi stretti il percorso viene verificato in anticipo.",
    faqExtra: [
      {
        domanda: "Quanti divani si possono vedere in showroom?",
        risposta:
          "Gli showroom di Meda e Arcore espongono i modelli montati, con rivestimenti diversi, così da poterli confrontare direttamente invece di valutarli su fotografia.",
      },
      {
        domanda: "Si può parlare con chi costruisce il divano?",
        risposta:
          "Sì, ed è una differenza concreta rispetto a un rivenditore: la produzione è interna, quindi le richieste di modifica vengono valutate direttamente, senza passare da un fornitore esterno.",
      },
      {
        domanda: "Serve un progetto o bastano le misure?",
        risposta:
          "Bastano le misure della stanza e una fotografia. Dove c'è una planimetria è ancora più semplice, ma non è indispensabile per arrivare a una prima proposta concreta.",
      },
    ],
  },
};

export const getDettagli = (slug: string): ZonaDettagli | undefined =>
  zoneDettagli[slug];
