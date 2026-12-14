import type { ShowroomId } from "@/lib/showrooms";

export interface ZonaFaq {
  domanda: string;
  risposta: string;
}

export interface Zona {
  slug: string;
  nome: string;
  /** "a Milano", "ad Arcore": usata nei titoli. */
  preposizione: string;
  provincia: string;
  showroom: ShowroomId;
  /** Tempo indicativo in auto, espresso come intervallo. */
  tempo: string;
  percorso: string;
  introduzione: string;
  contesto: {
    titolo: string;
    paragrafi: string[];
  };
  punti: string[];
  faq: ZonaFaq[];
  /** Slug di zone vicine, per i collegamenti interni. */
  vicine: string[];
}

export const zoneLombardia: Zona[] = [
  {
    slug: "milano",
    nome: "Milano",
    preposizione: "a Milano",
    provincia: "Milano",
    showroom: "meda",
    tempo: "30-40 minuti",
    percorso:
      "Dalla città si imbocca la Milano-Meda (SS35) e si esce a Meda: il nostro showroom è a pochi minuti dall'uscita, con parcheggio gratuito davanti all'ingresso.",
    introduzione:
      "A Milano il divano deve fare i conti con lo spazio: metrature contenute, corridoi stretti, ascensori piccoli. Per questo lo costruiamo su misura, partendo dalle dimensioni reali del tuo salotto invece che da un catalogo standard.",
    contesto: {
      titolo: "Divani su misura per le case milanesi",
      paragrafi: [
        "Un appartamento in zona Isola, una casa di ringhiera in Porta Romana e un trilocale in periferia hanno vincoli molto diversi, ma un problema in comune: il divano di serie è quasi sempre troppo grande, troppo profondo o impossibile da far entrare. Lavorando su misura possiamo modificare larghezza, profondità di seduta e altezza dello schienale, e in molti casi costruire il divano in moduli separati che passano senza difficoltà da porte e ascensori.",
        "Prima di confermare l'ordine verifichiamo insieme il percorso di consegna: porta d'ingresso, pianerottolo, curve delle scale e luce utile dell'ascensore. È il controllo che evita la sorpresa peggiore, quella del divano che arriva e resta fermo in cortile.",
      ],
    },
    punti: [
      "Misure personalizzate per appartamenti con spazi stretti",
      "Divani costruibili in moduli che passano da scale e ascensori",
      "Consegna e montaggio a Milano gestiti direttamente da noi",
    ],
    faq: [
      {
        domanda: "Quanto dista lo showroom BeMade da Milano?",
        risposta:
          "Lo showroom di Meda si raggiunge in circa 30-40 minuti dal centro di Milano percorrendo la Milano-Meda (SS35). Il parcheggio davanti allo showroom è gratuito.",
      },
      {
        domanda: "Consegnate e montate il divano a Milano?",
        risposta:
          "Sì. Consegniamo e montiamo in tutta la Lombardia, Milano e hinterland compresi, occupandoci anche del trasporto ai piani.",
      },
      {
        domanda: "E se il divano non passa dalle scale o dall'ascensore?",
        risposta:
          "Lo verifichiamo prima di produrre. Dove serve costruiamo il divano in moduli separati che vengono assemblati direttamente in casa, soluzione che risolve la quasi totalità dei casi difficili.",
      },
    ],
    vicine: ["sesto-san-giovanni", "cinisello-balsamo", "monza"],
  },
  {
    slug: "monza",
    nome: "Monza",
    preposizione: "a Monza",
    provincia: "Monza e Brianza",
    showroom: "arcore",
    tempo: "15-20 minuti",
    percorso:
      "Da Monza si arriva ad Arcore in pochi minuti lungo la direttrice per Vimercate; lo showroom di Meda è ugualmente comodo passando dalla Valassina (SS36).",
    introduzione:
      "Da Monza i nostri due showroom sono entrambi a pochi minuti di auto. È la condizione ideale per fare quello che consigliamo sempre: venire a vedere e provare i divani di persona prima di decidere.",
    contesto: {
      titolo: "Due showroom a pochi minuti da Monza",
      paragrafi: [
        "Monza mette insieme case molto diverse: gli appartamenti del centro e di San Fruttuoso, le ville con giardino verso il Parco, le nuove costruzioni con open space dove il divano diventa l'elemento che divide la zona giorno. Costruendo su misura possiamo seguire ciascuna di queste situazioni, dalle misure contenute per un salotto cittadino fino al divano angolare profondo per una zona living ampia.",
        "Essere a pochi minuti da casa tua ha un vantaggio concreto: puoi passare in showroom più volte senza che diventi una spedizione, portare le misure, tornare con il campione di tessuto da provare alla luce del tuo salotto e decidere con calma.",
      ],
    },
    punti: [
      "Showroom di Arcore raggiungibile in circa un quarto d'ora",
      "Possibilità di tornare più volte prima di decidere",
      "Divani su misura per appartamenti del centro e ville con giardino",
    ],
    faq: [
      {
        domanda: "Qual è lo showroom più comodo da Monza?",
        risposta:
          "Quello di Arcore, in Via Felice Matteucci 50, raggiungibile in circa 15-20 minuti. Anche lo showroom di Meda resta comodo passando dalla Valassina.",
      },
      {
        domanda: "Serve prenotare la visita?",
        risposta:
          "Non è obbligatorio, ma è consigliato: prenotando ti dedichiamo un consulente per tutto il tempo della visita, senza attese.",
      },
      {
        domanda: "Siete aperti nel weekend?",
        risposta:
          "Sì, siamo aperti tutti i giorni dalle 10:00 alle 19:00, sabato e domenica compresi.",
      },
    ],
    vicine: ["lissone", "vimercate", "milano"],
  },
  {
    slug: "lissone",
    nome: "Lissone",
    preposizione: "a Lissone",
    provincia: "Monza e Brianza",
    showroom: "meda",
    tempo: "10-15 minuti",
    percorso:
      "Da Lissone si raggiunge Meda in una decina di minuti lungo la Valassina (SS36), uscita Meda.",
    introduzione:
      "Chi vive a Lissone il mobile lo conosce bene: è la città che ha fatto la storia dell'arredamento in Brianza. Proprio per questo sa distinguere un divano costruito davvero da uno solo esposto bene.",
    contesto: {
      titolo: "Dalla città del mobile al laboratorio",
      paragrafi: [
        "A Lissone di negozi di arredamento ce ne sono tanti, e questo è un vantaggio: ti permette di confrontare. Quello che proponiamo è diverso da una sala espositiva, perché il divano che scegli non arriva da un fornitore terzo ma esce dal nostro laboratorio a pochi chilometri, dove costruiamo telai, imbottiture e rivestimenti.",
        "Il risultato pratico è duplice. Da un lato il prezzo non comprende i passaggi di intermediazione. Dall'altro, se vuoi cambiare una misura, la densità di una seduta o il tessuto, parli direttamente con chi quel divano lo produce, senza passare da un ordine da inoltrare altrove.",
      ],
    },
    punti: [
      "Laboratorio e showroom a una decina di minuti da casa",
      "Acquisto diretto dal produttore, senza intermediari",
      "Modifiche di misure, imbottiture e rivestimenti concordate con chi produce",
    ],
    faq: [
      {
        domanda: "Quanto dista lo showroom di Meda da Lissone?",
        risposta:
          "Circa 10-15 minuti di auto percorrendo la Valassina (SS36) fino all'uscita di Meda.",
      },
      {
        domanda: "I divani sono prodotti davvero in Brianza?",
        risposta:
          "Sì, nel nostro laboratorio di Meda. In showroom puoi vedere i materiali e le lavorazioni che utilizziamo.",
      },
      {
        domanda: "Posso far modificare le misure di un modello in esposizione?",
        risposta:
          "Sì. Larghezza, profondità di seduta, altezza dello schienale e composizione si possono adattare allo spazio che hai in casa.",
      },
    ],
    vicine: ["seregno", "desio", "monza"],
  },
  {
    slug: "seregno",
    nome: "Seregno",
    preposizione: "a Seregno",
    provincia: "Monza e Brianza",
    showroom: "meda",
    tempo: "10 minuti",
    percorso:
      "Da Seregno lo showroom di Meda è a una manciata di minuti: si prende la Valassina in direzione nord e si esce a Meda.",
    introduzione:
      "Da Seregno siamo praticamente dietro l'angolo. Dieci minuti di auto e puoi toccare con mano i divani invece di sceglierli da una fotografia.",
    contesto: {
      titolo: "Il vantaggio di avere la fabbrica vicino a casa",
      paragrafi: [
        "La vicinanza cambia il modo di acquistare un divano. Puoi venire una prima volta per vedere i modelli e capire cosa ti piace, tornare con le misure del salotto e, se serve, passare di nuovo con il campione di tessuto per confrontarlo con il resto dell'arredamento. Nessuna fretta e nessun viaggio da programmare.",
        "Vale anche dopo l'acquisto: per una domanda sulla manutenzione, un consiglio sulla pulizia del rivestimento o un intervento in garanzia, hai un riferimento fisico a pochi chilometri e non un numero verde.",
      ],
    },
    punti: [
      "Showroom e laboratorio a circa 10 minuti",
      "Possibilità di visite ripetute, anche solo per confrontare i tessuti",
      "Assistenza e garanzia con un riferimento vicino a casa",
    ],
    faq: [
      {
        domanda: "Quanto tempo ci vuole da Seregno a Meda?",
        risposta: "Circa 10 minuti di auto, con parcheggio gratuito davanti allo showroom.",
      },
      {
        domanda: "Posso portare le misure del mio salotto in showroom?",
        risposta:
          "Sì, anzi è il modo migliore per lavorare. Con le misure alla mano ti diciamo subito quali composizioni funzionano nel tuo spazio.",
      },
      {
        domanda: "Quanto costa la consegna a Seregno?",
        risposta:
          "Consegna e montaggio sono gestiti direttamente da noi in tutta la Lombardia: le condizioni esatte te le confermiamo in fase di preventivo.",
      },
    ],
    vicine: ["desio", "lissone", "giussano"],
  },
  {
    slug: "desio",
    nome: "Desio",
    preposizione: "a Desio",
    provincia: "Monza e Brianza",
    showroom: "meda",
    tempo: "10-15 minuti",
    percorso:
      "Da Desio si arriva a Meda in poco più di dieci minuti lungo la Valassina (SS36) oppure percorrendo la Milano-Meda.",
    introduzione:
      "Da Desio il nostro laboratorio di Meda è a pochi minuti. Abbastanza vicino per venire a vedere come è fatto davvero un divano prima di sceglierlo.",
    contesto: {
      titolo: "Vedere il divano prima di comprarlo",
      paragrafi: [
        "Un divano si giudica sedendosi: la profondità della seduta, la durezza dell'imbottitura e l'altezza dello schienale cambiano completamente il comfort, e sono proprio le cose che una fotografia non trasmette. Da Desio il viaggio è talmente breve che non ha senso rinunciarci.",
        "In showroom puoi provare modelli diversi uno dopo l'altro e capire quale postura ti è più comoda. Da lì partiamo per adattare le misure al tuo salotto, perché il modello giusto nella misura sbagliata resta un acquisto sbagliato.",
      ],
    },
    punti: [
      "Poco più di dieci minuti dal nostro laboratorio di Meda",
      "Prova diretta di sedute, imbottiture e rivestimenti",
      "Misure adattate al salotto dopo la prova in showroom",
    ],
    faq: [
      {
        domanda: "Come arrivo da Desio allo showroom di Meda?",
        risposta:
          "Si percorre la Valassina (SS36) o in alternativa la Milano-Meda: in entrambi i casi servono poco più di dieci minuti.",
      },
      {
        domanda: "Quanto dura una visita in showroom?",
        risposta:
          "In genere tra i 45 e i 60 minuti, il tempo di provare i modelli e ragionare sulle misure. Non c'è alcun obbligo di acquisto.",
      },
      {
        domanda: "Avete divani pronta consegna?",
        risposta:
          "Sì, una parte della collezione è disponibile in pronta consegna. In showroom ti indichiamo quali modelli e in quali rivestimenti.",
      },
    ],
    vicine: ["seregno", "cesano-maderno", "lissone"],
  },
  {
    slug: "cantu",
    nome: "Cantù",
    preposizione: "a Cantù",
    provincia: "Como",
    showroom: "meda",
    tempo: "15-20 minuti",
    percorso:
      "Da Cantù si scende verso Meda lungo la Valassina (SS36): il viaggio richiede un quarto d'ora abbondante.",
    introduzione:
      "Cantù è una delle capitali italiane della lavorazione del legno e del mobile d'autore. Chi ci vive ha l'occhio allenato: sa riconoscere un telaio fatto bene e una cucitura fatta male.",
    contesto: {
      titolo: "Artigianato riconosciuto da chi se ne intende",
      paragrafi: [
        "In una città con questa tradizione non serve raccontare la qualità a parole: si guarda la struttura. I nostri telai sono in legno, le imbottiture sono scelte per densità in base all'uso previsto e i rivestimenti vengono tagliati e cuciti nel laboratorio di Meda. In showroom mostriamo volentieri com'è fatto un divano all'interno, non solo com'è fatto fuori.",
        "È anche il motivo per cui lavoriamo su misura. Chi viene da Cantù raramente cerca un prodotto da catalogo: cerca il divano giusto per quella stanza, con quella profondità e in quel tessuto.",
      ],
    },
    punti: [
      "Telai in legno e lavorazioni visibili in showroom",
      "Rivestimenti tagliati e cuciti nel laboratorio di Meda",
      "Progettazione su misura, non vendita a catalogo",
    ],
    faq: [
      {
        domanda: "Quanto dista Meda da Cantù?",
        risposta:
          "Circa 15-20 minuti di auto percorrendo la Valassina (SS36) in direzione sud.",
      },
      {
        domanda: "Posso vedere com'è costruito il divano all'interno?",
        risposta:
          "Sì. In showroom mostriamo i materiali della struttura e delle imbottiture, così puoi valutare la qualità e non solo l'aspetto.",
      },
      {
        domanda: "Realizzate misure fuori standard?",
        risposta:
          "Sì, è il nostro lavoro abituale: costruiamo il divano sulle dimensioni della tua stanza, non su quelle di un catalogo.",
      },
    ],
    vicine: ["como", "giussano", "seregno"],
  },
  {
    slug: "como",
    nome: "Como",
    preposizione: "a Como",
    provincia: "Como",
    showroom: "meda",
    tempo: "30-35 minuti",
    percorso:
      "Da Como si scende lungo la Milano-Meda (SS35) oppure la Valassina: in entrambi i casi lo showroom di Meda si raggiunge in poco più di mezz'ora.",
    introduzione:
      "A Como il tessuto non è un dettaglio: è una cultura. È la zona giusta per spiegare perché, su un divano, la scelta del rivestimento conta quanto quella della struttura.",
    contesto: {
      titolo: "Rivestimenti: la scelta che decide tutto",
      paragrafi: [
        "Due divani identici rivestiti in modo diverso si comportano in modo diverso: cambiano la resa alla luce, la sensazione al tatto, la resistenza all'uso quotidiano e la facilità di pulizia. In showroom ti facciamo vedere e toccare le alternative, dai tessuti più strutturati alle pelli, spiegando per ciascuna come invecchia e come si mantiene.",
        "Il tema vale ancora di più per le case sul lago e per le seconde case, dove umidità, luce diretta e un utilizzo stagionale mettono i rivestimenti alla prova più che in un appartamento di città.",
      ],
    },
    punti: [
      "Ampia scelta tra tessuti e pelli, da vedere e toccare",
      "Consigli sulla resistenza del rivestimento in base all'uso reale",
      "Consegna e montaggio anche per case sul lago e seconde case",
    ],
    faq: [
      {
        domanda: "Quanto ci vuole da Como allo showroom di Meda?",
        risposta:
          "Poco più di mezz'ora di auto, percorrendo la Milano-Meda (SS35) o la Valassina.",
      },
      {
        domanda: "Consegnate nelle case sul lago di Como?",
        risposta:
          "Sì, consegniamo e montiamo in tutta la Lombardia. Per accessi difficili concordiamo in anticipo come effettuare la consegna.",
      },
      {
        domanda: "Posso portare a casa i campioni di tessuto?",
        risposta:
          "Sì, è il modo migliore per valutare un rivestimento: va visto alla luce della stanza in cui andrà il divano.",
      },
    ],
    vicine: ["cantu", "varese", "lecco"],
  },
  {
    slug: "vimercate",
    nome: "Vimercate",
    preposizione: "a Vimercate",
    provincia: "Monza e Brianza",
    showroom: "arcore",
    tempo: "10 minuti",
    percorso:
      "Da Vimercate lo showroom di Arcore è a pochi minuti lungo la direttrice che collega i due centri.",
    introduzione:
      "Da Vimercate lo showroom di Arcore è a una decina di minuti. Una visita si incastra facilmente anche in un pomeriggio qualsiasi, weekend compreso.",
    contesto: {
      titolo: "Lo showroom di Arcore, a due passi",
      paragrafi: [
        "Nello showroom di Arcore trovi esposta la collezione completa: divani fissi e angolari, modelli con meccanismi relax, versioni in tessuto e in pelle. È lo spazio giusto per confrontare dal vivo soluzioni che online sembrano quasi identiche ma che, una volta provate, non lo sono affatto.",
        "Se stai ristrutturando o ti stai trasferendo, puoi venire anche solo con la planimetria: ragioniamo insieme sulle dimensioni prima ancora di parlare di modelli.",
      ],
    },
    punti: [
      "Showroom di Arcore a circa 10 minuti",
      "Collezione completa, inclusi modelli con meccanismi relax",
      "Consulenza possibile anche solo con la planimetria",
    ],
    faq: [
      {
        domanda: "Dove si trova lo showroom più vicino a Vimercate?",
        risposta:
          "Ad Arcore, in Via Felice Matteucci 50, a circa dieci minuti di auto.",
      },
      {
        domanda: "È possibile venire la domenica?",
        risposta: "Sì, siamo aperti tutti i giorni dalle 10:00 alle 19:00.",
      },
      {
        domanda: "Posso prenotare un appuntamento dedicato?",
        risposta:
          "Sì, prenotando ti assegniamo un consulente per tutta la durata della visita. La consulenza è gratuita e senza impegno.",
      },
    ],
    vicine: ["monza", "lecco", "bergamo"],
  },
  {
    slug: "cesano-maderno",
    nome: "Cesano Maderno",
    preposizione: "a Cesano Maderno",
    provincia: "Monza e Brianza",
    showroom: "meda",
    tempo: "10 minuti",
    percorso:
      "Da Cesano Maderno si risale la Milano-Meda (SS35) per poche uscite: lo showroom di Meda è a circa dieci minuti.",
    introduzione:
      "Siamo sulla stessa direttrice: da Cesano Maderno bastano pochi minuti di Milano-Meda per arrivare al nostro laboratorio.",
    contesto: {
      titolo: "Il divano costruito a pochi chilometri da casa",
      paragrafi: [
        "Comprare un divano prodotto a pochi chilometri da casa non è solo una questione di comodità. Significa poter vedere dove viene costruito, parlare con chi lo realizza e avere un punto di riferimento fisico se in futuro serve un intervento o un consiglio.",
        "Significa anche tempi più chiari: non dipendiamo da fornitori esterni per la produzione, quindi al momento dell'ordine possiamo dirti con precisione quando il divano sarà pronto.",
      ],
    },
    punti: [
      "A circa dieci minuti dal laboratorio di Meda",
      "Produzione interna, quindi tempi di consegna chiari",
      "Assistenza post-vendita con un riferimento vicino",
    ],
    faq: [
      {
        domanda: "Quanto dista Meda da Cesano Maderno?",
        risposta:
          "Circa dieci minuti di auto lungo la Milano-Meda (SS35).",
      },
      {
        domanda: "Quanto tempo serve per avere il divano?",
        risposta:
          "I tempi dipendono dal modello e dal rivestimento scelto; te li confermiamo al momento dell'ordine. Alcuni modelli sono disponibili in pronta consegna.",
      },
      {
        domanda: "La consulenza in showroom è gratuita?",
        risposta: "Sì, è gratuita e senza alcun obbligo di acquisto.",
      },
    ],
    vicine: ["desio", "seregno", "milano"],
  },
  {
    slug: "giussano",
    nome: "Giussano",
    preposizione: "a Giussano",
    provincia: "Monza e Brianza",
    showroom: "meda",
    tempo: "10 minuti",
    percorso:
      "Da Giussano lo showroom di Meda si raggiunge in una decina di minuti lungo la Valassina (SS36).",
    introduzione:
      "Giussano e Meda sono a pochi chilometri: il nostro laboratorio è, a tutti gli effetti, la fabbrica di divani del tuo territorio.",
    contesto: {
      titolo: "Brianza, dove il divano si costruisce ancora",
      paragrafi: [
        "Questa zona ha una concentrazione di competenze sul mobile che quasi nessun altro territorio in Europa possiede: falegnami, tappezzieri, cucitori. Il nostro laboratorio nasce da lì e continua a lavorare così, con persone che fanno questo mestiere da anni.",
        "Per chi vive a Giussano il vantaggio è diretto: niente intermediari tra chi costruisce il divano e chi lo compra, e la possibilità di intervenire su misure e finiture parlando con chi ci mette le mani.",
      ],
    },
    punti: [
      "Laboratorio a circa dieci minuti da casa",
      "Lavorazioni artigianali eseguite internamente",
      "Prezzo diretto, senza passaggi di intermediazione",
    ],
    faq: [
      {
        domanda: "Quanto dista lo showroom da Giussano?",
        risposta: "Circa dieci minuti di auto percorrendo la Valassina (SS36).",
      },
      {
        domanda: "Posso visitare il laboratorio?",
        risposta:
          "La visita si svolge in showroom, dove mostriamo materiali e lavorazioni. Per esigenze particolari puoi chiedercelo in fase di appuntamento.",
      },
      {
        domanda: "Che garanzia avete sui divani?",
        risposta:
          "Diamo 10 anni di garanzia sulla struttura. I dettagli completi ti vengono illustrati in showroom.",
      },
    ],
    vicine: ["seregno", "cantu", "lissone"],
  },
  {
    slug: "lecco",
    nome: "Lecco",
    preposizione: "a Lecco",
    provincia: "Lecco",
    showroom: "arcore",
    tempo: "25-35 minuti",
    percorso:
      "Da Lecco si percorre la SS36 in direzione Monza e si esce ad Arcore: il viaggio richiede circa mezz'ora.",
    introduzione:
      "Da Lecco lo showroom di Arcore si raggiunge in circa mezz'ora lungo la SS36. Una strada diretta, senza attraversare il traffico cittadino.",
    contesto: {
      titolo: "Divani per case di lago e di montagna",
      paragrafi: [
        "Le case del lecchese pongono spesso condizioni particolari: soffitti con travi, soggiorni stretti e lunghi, taverne, seconde case usate solo in alcuni periodi dell'anno. Sono tutte situazioni in cui il divano standard fatica, mentre quello costruito su misura permette di sfruttare lo spazio esattamente come serve.",
        "Anche la scelta del rivestimento cambia: in una casa vissuta a tratti, o in un ambiente più umido, conviene orientarsi su tessuti e finiture che reggono bene anche senza una manutenzione continua. Sono valutazioni che facciamo insieme in showroom.",
      ],
    },
    punti: [
      "Collegamento diretto con la SS36, circa mezz'ora di auto",
      "Soluzioni su misura per soggiorni stretti, taverne e seconde case",
      "Consigli sul rivestimento in base all'uso reale della casa",
    ],
    faq: [
      {
        domanda: "Quanto dista Arcore da Lecco?",
        risposta:
          "Circa 25-35 minuti di auto percorrendo la SS36 in direzione Monza.",
      },
      {
        domanda: "Consegnate anche in provincia di Lecco?",
        risposta:
          "Sì, consegniamo e montiamo in tutta la Lombardia, provincia di Lecco inclusa.",
      },
      {
        domanda: "Potete realizzare un divano per un soggiorno stretto e lungo?",
        risposta:
          "Sì. Lavorando su misura possiamo ridurre la profondità della seduta e studiare una composizione che sfrutti la parete senza chiudere il passaggio.",
      },
    ],
    vicine: ["vimercate", "monza", "como"],
  },
  {
    slug: "bergamo",
    nome: "Bergamo",
    preposizione: "a Bergamo",
    provincia: "Bergamo",
    showroom: "arcore",
    tempo: "35-45 minuti",
    percorso:
      "Da Bergamo si percorre l'autostrada A4 verso Milano e si prosegue fino ad Arcore: servono circa 40 minuti.",
    introduzione:
      "Da Bergamo lo showroom di Arcore è a una quarantina di minuti di autostrada. Un viaggio breve, che ha senso affrontare per una differenza di prezzo che su un divano si misura in centinaia di euro.",
    contesto: {
      titolo: "Perché vale il viaggio dalla bergamasca",
      paragrafi: [
        "Il prezzo di un divano in negozio comprende quasi sempre i margini di chi lo rivende. Noi lo costruiamo e lo vendiamo direttamente: a parità di qualità, quello che risparmi è esattamente il passaggio che salti. Su un divano importante la differenza giustifica abbondantemente i quaranta minuti di strada.",
        "Per rendere utile la trasferta ti consigliamo di prenotare: così trovi un consulente dedicato, puoi vedere tutta la collezione e definire misure e rivestimento in un'unica visita, senza doverci tornare.",
      ],
    },
    punti: [
      "Circa 40 minuti dall'A4, uscita verso Arcore",
      "Acquisto diretto dal produttore, senza ricarichi di rivendita",
      "Visita organizzata per decidere tutto in un solo viaggio",
    ],
    faq: [
      {
        domanda: "Quanto dista lo showroom da Bergamo?",
        risposta:
          "Circa 35-45 minuti in auto percorrendo l'autostrada A4 in direzione Milano.",
      },
      {
        domanda: "Consegnate a Bergamo e provincia?",
        risposta:
          "Sì, consegna e montaggio sono garantiti in tutta la Lombardia, Bergamo compresa.",
      },
      {
        domanda: "Posso decidere tutto in una sola visita?",
        risposta:
          "Sì, ed è quello che consigliamo a chi viene da lontano: prenotando l'appuntamento dedichiamo alla visita tutto il tempo necessario.",
      },
    ],
    vicine: ["monza", "vimercate", "lecco"],
  },
  {
    slug: "varese",
    nome: "Varese",
    preposizione: "a Varese",
    provincia: "Varese",
    showroom: "meda",
    tempo: "40-50 minuti",
    percorso:
      "Da Varese si scende verso Saronno e si prosegue sulla Milano-Meda (SS35) fino all'uscita di Meda.",
    introduzione:
      "Da Varese il nostro showroom di Meda si raggiunge in poco meno di un'ora. Vale la pena organizzare la visita in modo da sfruttarla al massimo.",
    contesto: {
      titolo: "Una sola visita, decisa bene",
      paragrafi: [
        "A chi arriva dal varesotto consigliamo di portare tre cose: le misure della stanza, una foto dell'ambiente e, se possibile, un riferimento dei colori già presenti in casa. Con questi elementi riusciamo a chiudere la scelta in un solo appuntamento, dalla composizione al rivestimento.",
        "Le case della zona, spesso indipendenti o con soggiorni ampi, permettono composizioni più generose rispetto a un appartamento di città: angolari profondi, penisole, sedute con meccanismi relax. In showroom puoi provarle tutte e capire cosa ti è davvero comodo.",
      ],
    },
    punti: [
      "Collegamento comodo tramite Saronno e Milano-Meda",
      "Visita organizzata per decidere in un unico appuntamento",
      "Composizioni ampie: angolari, penisole, sedute relax",
    ],
    faq: [
      {
        domanda: "Quanto ci vuole da Varese a Meda?",
        risposta:
          "Circa 40-50 minuti di auto, passando da Saronno e proseguendo sulla Milano-Meda (SS35).",
      },
      {
        domanda: "Consegnate in provincia di Varese?",
        risposta: "Sì, consegniamo e montiamo in tutta la Lombardia.",
      },
      {
        domanda: "Cosa conviene portare in showroom?",
        risposta:
          "Le misure della stanza, una foto dell'ambiente e un riferimento dei colori già presenti in casa: bastano per definire tutto in una sola visita.",
      },
    ],
    vicine: ["saronno", "busto-arsizio", "como"],
  },
  {
    slug: "saronno",
    nome: "Saronno",
    preposizione: "a Saronno",
    provincia: "Varese",
    showroom: "meda",
    tempo: "20-30 minuti",
    percorso:
      "Da Saronno si raggiunge Meda in una ventina di minuti attraversando la Brianza occidentale.",
    introduzione:
      "Da Saronno siamo a una ventina di minuti: abbastanza vicino per venire a provare i divani senza doverci pensare troppo.",
    contesto: {
      titolo: "Il confronto che conviene fare",
      paragrafi: [
        "Prima di acquistare un divano vale la pena confrontare almeno due proposte sullo stesso progetto: stessa misura, stessa composizione, stesso tipo di rivestimento. È l'unico modo per capire dove stanno davvero le differenze di prezzo e di qualità.",
        "Noi partiamo sempre dal tuo spazio: misure, disposizione della stanza, come usi il divano la sera. Da lì costruiamo la proposta, invece di adattarti a un modello già fatto.",
      ],
    },
    punti: [
      "Circa venti minuti dallo showroom di Meda",
      "Preventivo costruito sul tuo spazio, non su un modello standard",
      "Possibilità di confrontare materiali e imbottiture dal vivo",
    ],
    faq: [
      {
        domanda: "Quanto dista Meda da Saronno?",
        risposta: "Circa 20-30 minuti di auto attraversando la Brianza occidentale.",
      },
      {
        domanda: "Il preventivo è gratuito?",
        risposta:
          "Sì, il preventivo e la consulenza in showroom sono gratuiti e senza impegno.",
      },
      {
        domanda: "Consegnate a Saronno?",
        risposta:
          "Sì, consegna e montaggio in tutta la Lombardia, Saronno compresa.",
      },
    ],
    vicine: ["varese", "busto-arsizio", "milano"],
  },
  {
    slug: "busto-arsizio",
    nome: "Busto Arsizio",
    preposizione: "a Busto Arsizio",
    provincia: "Varese",
    showroom: "meda",
    tempo: "40-50 minuti",
    percorso:
      "Da Busto Arsizio si procede verso Saronno e si prosegue fino a Meda lungo la Milano-Meda (SS35).",
    introduzione:
      "Busto Arsizio ha una lunga storia industriale legata al tessile. È un buon punto di partenza per parlare di quello che, su un divano, fa la differenza nel tempo: il rivestimento.",
    contesto: {
      titolo: "Tessuti che durano, non solo che piacciono",
      paragrafi: [
        "Un tessuto bello in showroom può rivelarsi sbagliato in casa: troppo delicato per una famiglia con bambini, poco adatto se ci sono animali, difficile da pulire se il divano è quello su cui si mangia davanti alla televisione. Per questo prima di proporti un rivestimento ti chiediamo come userai il divano.",
        "In showroom ti mostriamo le differenze concrete tra le categorie di tessuto e le pelli: resistenza all'abrasione, comportamento con le macchie, possibilità di sfoderare e lavare. Sono informazioni che cambiano la soddisfazione a distanza di anni.",
      ],
    },
    punti: [
      "Consulenza sul rivestimento basata sull'uso reale del divano",
      "Opzioni sfoderabili per famiglie e animali in casa",
      "Confronto diretto tra tessuti e pelli in showroom",
    ],
    faq: [
      {
        domanda: "Quanto dista lo showroom da Busto Arsizio?",
        risposta:
          "Circa 40-50 minuti di auto, passando da Saronno e proseguendo sulla Milano-Meda.",
      },
      {
        domanda: "Avete divani sfoderabili?",
        risposta:
          "Sì, diversi modelli sono disponibili con rivestimento sfoderabile. È la scelta consigliata se in casa ci sono bambini o animali.",
      },
      {
        domanda: "Consegnate a Busto Arsizio?",
        risposta: "Sì, consegniamo e montiamo in tutta la Lombardia.",
      },
    ],
    vicine: ["legnano", "saronno", "varese"],
  },
  {
    slug: "legnano",
    nome: "Legnano",
    preposizione: "a Legnano",
    provincia: "Milano",
    showroom: "meda",
    tempo: "45-55 minuti",
    percorso:
      "Da Legnano si attraversa l'Alto Milanese verso Saronno per poi immettersi sulla Milano-Meda (SS35) in direzione Meda.",
    introduzione:
      "Da Legnano il viaggio dura poco meno di un'ora. Per questo organizziamo la visita in modo che basti una volta sola per vedere, provare e decidere.",
    contesto: {
      titolo: "Come preparare la visita se vieni dall'Alto Milanese",
      paragrafi: [
        "La cosa più utile è arrivare con le misure della stanza e con un'idea di come userai il divano: quante persone ci si siedono di solito, se serve un posto per sdraiarsi, se deve diventare letto per gli ospiti. Sono le domande che restringono davvero la scelta.",
        "Da lì il lavoro è nostro: ti proponiamo le composizioni che funzionano in quello spazio, le facciamo provare e definiamo misure e rivestimento. Se poi vuoi ragionarci a casa, i campioni di tessuto puoi portarli con te.",
      ],
    },
    punti: [
      "Visita strutturata per decidere in un solo viaggio",
      "Composizioni proposte in base all'uso reale del divano",
      "Campioni di tessuto da portare a casa",
    ],
    faq: [
      {
        domanda: "Quanto dista Meda da Legnano?",
        risposta:
          "Circa 45-55 minuti di auto, passando per l'Alto Milanese e Saronno.",
      },
      {
        domanda: "Fate anche divani letto?",
        risposta:
          "Sì. In showroom puoi provare l'apertura e valutare comodità e ingombro da aperto, che è l'aspetto spesso sottovalutato.",
      },
      {
        domanda: "Consegnate a Legnano?",
        risposta: "Sì, consegna e montaggio in tutta la Lombardia.",
      },
    ],
    vicine: ["busto-arsizio", "saronno", "milano"],
  },
  {
    slug: "sesto-san-giovanni",
    nome: "Sesto San Giovanni",
    preposizione: "a Sesto San Giovanni",
    provincia: "Milano",
    showroom: "arcore",
    tempo: "20-30 minuti",
    percorso:
      "Da Sesto San Giovanni si imbocca la SS36 in direzione Lecco e si esce ad Arcore: bastano una ventina di minuti.",
    introduzione:
      "Da Sesto lo showroom di Arcore è a una ventina di minuti di tangenziale. Molto meno di quanto si impieghi, spesso, ad attraversare Milano.",
    contesto: {
      titolo: "Spazi urbani, divani su misura",
      paragrafi: [
        "A Sesto convivono i palazzi degli anni Sessanta e Settanta e le nuove residenze. Nei primi gli ascensori sono piccoli e le scale strette, nelle seconde i soggiorni sono spesso open space dove il divano deve anche delimitare lo spazio. Due esigenze opposte, entrambe gestibili costruendo su misura.",
        "Nel caso dei palazzi più datati la verifica del percorso di consegna è il passaggio chiave: la facciamo prima di produrre e, dove serve, progettiamo il divano in moduli separati da assemblare in casa.",
      ],
    },
    punti: [
      "Circa venti minuti dallo showroom di Arcore",
      "Soluzioni per ascensori piccoli e scale strette",
      "Divani modulari per open space e zone giorno da dividere",
    ],
    faq: [
      {
        domanda: "Qual è lo showroom più comodo da Sesto San Giovanni?",
        risposta:
          "Quello di Arcore, raggiungibile in circa 20-30 minuti percorrendo la SS36.",
      },
      {
        domanda: "Il divano passa da un ascensore piccolo?",
        risposta:
          "Lo verifichiamo prima dell'ordine. Se l'ascensore non è sufficiente, costruiamo il divano in moduli che vengono assemblati direttamente in casa.",
      },
      {
        domanda: "La consegna ai piani è inclusa?",
        risposta:
          "Ci occupiamo noi di consegna e montaggio in tutta la Lombardia: le condizioni esatte te le confermiamo in fase di preventivo.",
      },
    ],
    vicine: ["cinisello-balsamo", "milano", "monza"],
  },
  {
    slug: "cinisello-balsamo",
    nome: "Cinisello Balsamo",
    preposizione: "a Cinisello Balsamo",
    provincia: "Milano",
    showroom: "meda",
    tempo: "20-30 minuti",
    percorso:
      "Da Cinisello Balsamo si prende la Milano-Meda (SS35) in direzione nord fino all'uscita di Meda.",
    introduzione:
      "Da Cinisello Balsamo la Milano-Meda porta direttamente al nostro showroom: una ventina di minuti senza attraversare il centro di nessuna città.",
    contesto: {
      titolo: "Fuori città senza perdere tempo",
      paragrafi: [
        "Uno dei motivi per cui conviene spostarsi di venti minuti è lo spazio espositivo: fuori dal centro urbano possiamo tenere esposti molti più modelli, e vederli affiancati aiuta a capire differenze che a parole non emergono, come la profondità della seduta o la tenuta di uno schienale.",
        "L'altro motivo è il prezzo. Costruendo e vendendo direttamente non c'è il margine del rivenditore, e questo su un divano si sente in modo evidente a parità di materiali.",
      ],
    },
    punti: [
      "Collegamento diretto tramite la Milano-Meda",
      "Molti modelli esposti e confrontabili dal vivo",
      "Prezzo diretto di fabbrica, senza intermediari",
    ],
    faq: [
      {
        domanda: "Quanto dista Meda da Cinisello Balsamo?",
        risposta:
          "Circa 20-30 minuti di auto lungo la Milano-Meda (SS35) in direzione nord.",
      },
      {
        domanda: "C'è parcheggio allo showroom?",
        risposta: "Sì, il parcheggio è gratuito ed è davanti all'ingresso.",
      },
      {
        domanda: "Consegnate a Cinisello Balsamo?",
        risposta: "Sì, consegniamo e montiamo in tutta la Lombardia.",
      },
    ],
    vicine: ["sesto-san-giovanni", "milano", "desio"],
  },
];

export const getZonaBySlug = (slug: string) =>
  zoneLombardia.find((zona) => zona.slug === slug);

export const getZoneVicine = (zona: Zona) =>
  zona.vicine
    .map((slug) => zoneLombardia.find((z) => z.slug === slug))
    .filter((z): z is Zona => Boolean(z));
