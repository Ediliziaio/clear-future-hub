import legendImg from "@/assets/blog/legend-cover.jpg";
import chesterfieldImg from "@/assets/blog/chesterfield-cover.jpg";
import harvardImg from "@/assets/blog/harvard-cover.jpg";
import venereImg from "@/assets/blog/venere-cover.jpg";
import divanoFinitoImg from "@/assets/blog/divano-finito-cover.jpg";
import artigianoImg from "@/assets/blog/artigiano-bemade-cover.jpg";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "links"; items: { label: string; href: string }[] };

export interface RelatedProduct {
  name: string;
  image: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt?: string;
  imageCaption?: string;
  date: string;
  readTime: number;
  content: ContentBlock[];
  relatedProduct?: RelatedProduct;
}

export const CATEGORIES = [
  "Guida all'Acquisto",
  "Cura e Manutenzione",
  "Artigianato",
  "Tendenze & Design",
] as const;

export const blogArticles: BlogArticle[] = [
  {
    "slug": "misurare-passaggio-divano-consegna",
    "title": "Il divano passa dalla porta? Come misurare prima di ordinare",
    "excerpt": "Misura porta, scale, ascensore e curve prima di ordinare il divano. Esempio pratico e scheda da portare negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/misurare-passaggio-divano-consegna.webp",
    "imageAlt": "Metro teso tra i lati di una porta, con un divano visibile oltre il corridoio.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-14",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "Per sapere se un divano passa dalla porta, misura il punto più stretto di tutto il percorso e confrontalo con le dimensioni del collo più ingombrante della configurazione che vuoi ordinare. Non basta confrontare il divano montato con la porta del soggiorno. Contano l’ingresso del palazzo, il vano dell’ascensore, le curve, le maniglie e lo spazio per girare il collo. Se un passaggio è vicino a una delle misure dell’imballo, non c’è un sì automatico: occorre far verificare a chi consegna orientamento, protezioni e manovra. È un controllo da fare prima dell’ordine, non quando il furgone è già sotto casa."
      },
      {
        "type": "paragraph",
        "text": "Questa guida è pensata per chi sta scegliendo un divano in Brianza e vuole arrivare in showroom con un rilievo utile. Non serve disegnare una planimetria professionale. Una pianta a mano con le quote nei punti giusti, quattro o cinque foto chiare e le informazioni su scale e ascensore sono più utili di una piantina catastale senza dettagli. L’obiettivo non è dare un verdetto da soli, ma far capire a chi prepara l’ordine quale percorso deve verificare."
      },
      {
        "type": "heading",
        "text": "Parti dal pezzo che deve entrare, non dal divano in esposizione"
      },
      {
        "type": "paragraph",
        "text": "La misura pubblicata in una scheda descrive spesso il divano assemblato. Quella utile alla consegna è la dimensione esterna del modulo o del collo più difficile da manovrare: lunghezza, profondità e altezza, rilevate con l’imballo previsto. Se prevedi una penisola, verifica se viaggia separata. Se la composizione ha braccioli o piedini smontabili, chiedi che cosa può essere rimosso per quella variante e chi può rimontarlo. Non assumere che tutto ciò che sembra avvitato possa essere smontato sul pianerottolo."
      },
      {
        "type": "paragraph",
        "text": "Chiedi le misure di ogni collo, non solo il numero dei colli. Due pezzi della stessa composizione possono avere lunghezze simili ma comportarsi diversamente in un angolo, per esempio se uno ha lo schienale più profondo o un bracciolo fisso. Un relax o un divano letto può avere un meccanismo che il trasportatore deve mantenere in un certo orientamento. Quando il modello non è ancora deciso, annota questa domanda accanto a ciascuna alternativa invece di usare le misure di un altro prodotto della stessa collezione."
      },
      {
        "type": "paragraph",
        "text": "Tieni inoltre separate tre misure che hanno scopi diversi: ingombro consegnato, ingombro montato e ingombro in uso. Il primo serve per il passaggio; il secondo dice se il divano entra nello spazio disponibile; il terzo serve a capire se resta utilizzabile la stanza quando apri il letto, estrai la seduta o reclini lo schienale. Un divano che arriva senza problemi può comunque impedire l’apertura di una portafinestra. Viceversa un modello lungo può entrare se i moduli arrivano separati."
      },
      {
        "type": "heading",
        "text": "Misura il percorso dalla strada alla stanza"
      },
      {
        "type": "paragraph",
        "text": "Comincia dove può accedere normalmente il trasportatore. Se c’è un cortile, un cancelletto o un portico stretto, annota anche quel tratto. Poi percorri l’itinerario come se stessi seguendo il collo: porta del palazzo, atrio, ascensore o scale, pianerottolo, porta di casa, corridoio e ingresso del soggiorno. Numera i tratti. Se ci sono due vie, rilevale separatamente e non dare per scontato che una porta di servizio sia utilizzabile senza permesso."
      },
      {
        "type": "paragraph",
        "text": "Per una porta, annota la luce libera a battente aperto e l’altezza effettiva nel punto più stretto. Non usare la misura indicata sul vecchio preventivo del serramento: un telaio, una maniglia, una molla o un fermo possono ridurre il passaggio. Una porta larga non basta se il corridoio davanti è stretto e il collo non può arrivare allineato. Fai una foto dal lato di arrivo e una dall’altro lato, mostrando insieme la porta e lo spazio di manovra."
      },
      {
        "type": "paragraph",
        "text": "Per un corridoio, segna la larghezza minima e ogni cambio di direzione. Fotografa termosifoni, mobili fissi o nicchie; se un elemento può essere spostato, distinguilo da quello che rimarrà. In una svolta ad angolo retto aiutano le larghezze dei due bracci, l’altezza libera e la distanza dalle porte vicine. Non cercare di ricavare una diagonale valida per tutti i casi: la forma dell’imballo e la traiettoria che riesce a fare senza schiacciare le protezioni contano quanto la pianta."
      },
      {
        "type": "paragraph",
        "text": "Le misure sono più utili se sono tutte nella stessa unità. Scrivi per esempio 76 cm, non «circa ottanta», e indica come hai preso la misura. Se due punti sembrano uguali ma il metro dà valori diversi, riporta il minore e fotografa la differenza. Evita prove con oggetti pesanti o manovre improvvisate. Per le misure in quota, non sporgerti da pianerottoli o finestre: segnala semplicemente il dato che non riesci a rilevare in modo sicuro."
      },
      {
        "type": "heading",
        "text": "Ascensore, scale e pianerottoli: tre verifiche diverse"
      },
      {
        "type": "paragraph",
        "text": "Per l’ascensore servono sia le dimensioni della porta sia quelle interne alla cabina. Segna larghezza, profondità e altezza interne, oltre a corrimano o specchi sporgenti. Controlla se la porta apre sul lato lungo o corto e lo spazio per avvicinarsi alla cabina. La diagonale interna può servire a ragionare, ma non garantisce che un collo entri attraverso la porta, né che possa essere inclinato o manovrato in sicurezza. La portata non si stima: chiedi a chi organizza la consegna come verificarla e se l’ascensore è utilizzabile."
      },
      {
        "type": "paragraph",
        "text": "Sulle scale, misura la larghezza utile tra le sporgenze e la dimensione dei pianerottoli. Segna l’altezza sotto una rampa, un controsoffitto o l’intradosso quando un pezzo lungo potrebbe dover essere inclinato. Scala larga e pianerottolo piccolo sono due risultati distinti. Una foto che mostri insieme l’ultima rampa e la porta dell’appartamento permette di spiegare perché una manovra può essere stretta anche quando i primi gradini sembrano comodi."
      },
      {
        "type": "paragraph",
        "text": "Se abiti in condominio, controlla con chi gestisce lo stabile se esistono regole per proteggere le parti comuni o utilizzare l’ascensore durante la consegna. L’eventuale uso di un montacarichi esterno non è una scorciatoia da presumere: accesso, condizioni del luogo e permessi vanno valutati dal professionista incaricato. Chiedi come ti comunicherà un ostacolo e chi verifica le alternative prima di organizzare il viaggio."
      },
      {
        "type": "heading",
        "text": "Un esempio: la porta sembra sufficiente, la curva no"
      },
      {
        "type": "paragraph",
        "text": "Immagina un appartamento con porta d’ingresso da 82 cm di luce libera, un corridoio da 91 cm e una svolta subito prima del salotto. Un primo divano ha un collo da 204 × 87 × 73 cm. Un secondo è modulare, con due colli, di cui il maggiore misura 116 × 84 × 70 cm. Questi sono numeri inventati per illustrare il metodo: non descrivono modelli BeMade e non assicurano che uno dei due passi."
      },
      {
        "type": "paragraph",
        "text": "Guardando solo la porta, potresti concludere che qualsiasi collo con un lato inferiore a 82 cm va bene. Ma quel lato deve poter essere orientato nel varco mentre il resto del volume rimane dentro lo spazio di manovra. Il collo lungo potrebbe richiedere più spazio per iniziare la rotazione; quello modulare potrebbe essere più comodo, sempre che l’orientamento necessario sia consentito e la geometria reale lo permetta. Né i 73 cm né i 70 cm bastano per dare una risposta definitiva."
      },
      {
        "type": "paragraph",
        "text": "La scelta pratica è mandare il rilievo e chiedere la verifica di entrambi i percorsi, con il collo esatto e le protezioni previste. Se la svolta non è valutabile da foto e misure, chiedi se è possibile organizzare un controllo prima dell’ordine. Anche decidere di cambiare disposizione, preferire una composizione con più moduli o confrontare un’altra configurazione ha senso soltanto dopo aver identificato il punto critico. In questo modo non scarti un divano per la ragione sbagliata, né accetti una soluzione che funziona solo sulla carta."
      },
      {
        "type": "heading",
        "text": "Cosa portare in showroom a Meda o ad Arcore"
      },
      {
        "type": "paragraph",
        "text": "Porta un foglio con le quote del percorso, una foto per ogni ostacolo e le misure del soggiorno. Indica il piano, la presenza di ascensore, la direzione di apertura delle porte e le cose fisse che non si possono spostare. Per il soggiorno, aggiungi il punto da cui entrerà il divano, la parete dove dovrebbe stare e lo spazio libero davanti. Per una penisola, specifica il lato guardando la stanza e disegna la posizione: le definizioni destra e sinistra non sempre sono usate dalla stessa prospettiva."
      },
      {
        "type": "paragraph",
        "text": "In showroom prova la seduta, ma dedica qualche minuto anche a chiedere come viaggia la configurazione reale. Fatti indicare le dimensioni dei colli, cosa è già compreso nella consegna, dove avviene l’eventuale montaggio e quali verifiche restano da fare. Non serve promettere una misurazione esatta al millimetro: serve far emergere per tempo ciò che non è ancora confermato. Se il preventivo confronta due configurazioni, fai riportare su quale delle due si basano le misure che stai usando."
      },
      {
        "type": "paragraph",
        "text": "Puoi preparare la visita nel punto più comodo per te: BeMade ha uno showroom a Meda, in Via Marco Polo 37, e uno ad Arcore, in Via Felice Matteucci 50. Non presupporre che ogni combinazione o finitura sia esposta in entrambe le sedi: se vuoi provare un preciso modello, controlla prima con lo showroom. Le pagine delle due sedi sono il punto giusto per consultare i contatti e le indicazioni di visita aggiornati."
      },
      {
        "type": "heading",
        "text": "Quando fermarti e chiedere una verifica"
      },
      {
        "type": "paragraph",
        "text": "Fermati quando una misura è simile a quella del collo, quando c’è una svolta senza spazio libero, o quando l’alternativa dipende da uno smontaggio non confermato. Non sollevare il divano alla prova, non togliere infissi e non organizzare accessi in quota da solo. Chiedi invece una risposta riferita alla configurazione scelta: quale percorso viene valutato, quale misura manca e cosa succede se quella condizione non si verifica."
      },
      {
        "type": "paragraph",
        "text": "Se stai ristrutturando, misura sullo stato finale. Un tramezzo da spostare, una nuova porta, una libreria fissata o un termosifone riposizionato possono cambiare il rilievo tra la visita e la consegna. Tieni la versione datata del tuo schema. Se il percorso è incerto ma la stanza è già definita, puoi discutere un modello alternativo senza confermare prima quello più difficile da portare dentro. È più facile cambiare una configurazione a preventivo che scoprire troppo tardi un problema di accesso."
      },
      {
        "type": "paragraph",
        "text": "Infine, prima di confermare l’ordine, riprendi la scheda dall’inizio: ho identificato il collo più ingombrante? Ho misurato l’intero tragitto e non solo la porta? So chi controlla le curve o le scale? Ho considerato lo spazio per aprire il divano letto o usare la seduta relax? Se una risposta è ancora incerta, segna proprio quella in evidenza. È la domanda concreta da portare alla prossima visita."
      },
      {
        "type": "heading",
        "text": "Visita e risorse per preparare il rilievo"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade a Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade ad Arcore",
            "href": "/showroom-arcore"
          },
          {
            "label": "Come scegliere il divano per il salotto",
            "href": "/blog/come-scegliere-il-divano-perfetto"
          },
          {
            "label": "Living Spaces: schema di misura per la consegna (PDF in inglese)",
            "href": "https://www.livingspaces.com/globalassets/images/documents/delivery_fit_guidelines.pdf"
          }
        ]
      }
    ]
  },
  {
    slug: "come-scegliere-il-divano-perfetto",
    title: "Come scegliere il divano perfetto per il tuo salotto",
    excerpt:
      "Dimensioni, seduta, struttura e rivestimento: la guida pratica per non sbagliare l'acquisto più importante del tuo salotto.",
    category: "Guida all'Acquisto",
    image: legendImg,
    date: "2026-11-20",
    readTime: 6,
    relatedProduct: { name: "HARVARD", image: harvardImg },
    content: [
      {
        type: "paragraph",
        text: "Scegliere un divano non è solo una questione di gusto estetico: è un acquisto che vivrai ogni giorno, per anni. Prima di innamorarti di un colore o di un tessuto, vale la pena fermarsi su alcuni aspetti tecnici che fanno davvero la differenza nel tempo.",
      },
      { type: "heading", text: "1. Parti dalle misure, non dal modello" },
      {
        type: "paragraph",
        text: "Il primo errore più comune è scegliere il divano prima di aver misurato lo spazio a disposizione. Misura non solo la superficie del salotto, ma anche i percorsi di accesso: porte, corridoi, ascensori e scale. Un divano componibile può arrivare smontato in più parti, mentre un divano fisso di grandi dimensioni richiede un passaggio libero di almeno 75-80 cm.",
      },
      { type: "heading", text: "2. La struttura interna è ciò che conta davvero" },
      {
        type: "paragraph",
        text: "Dall'esterno tutti i divani sembrano simili. La differenza reale si trova dentro: un telaio in legno massello multistrato, molle a sacco o cinghie elastiche ad alta resistenza, e imbottiture in poliuretano differenziato garantiscono comfort e durata per 10-15 anni, mentre strutture in metallo economico o truciolato tendono a cedere entro pochi anni di uso quotidiano.",
      },
      {
        type: "list",
        items: [
          "Telaio in legno massello o multistrato marino: la scelta più duratura",
          "Molle a sacco insacchettate: massimo comfort e silenziosità nel tempo",
          "Cinghie elastiche: buon compromesso tra prezzo e resa",
          "Imbottitura in piuma + poliuretano: seduta morbida ma che mantiene la forma",
        ],
      },
      { type: "heading", text: "3. Pensa a come lo userai davvero" },
      {
        type: "paragraph",
        text: "Hai bambini o animali? Guardi film sdraiato o usi il divano solo per conversare? Ricevi spesso ospiti per la notte? Le risposte a queste domande orientano la scelta tra un divano fisso, un relax elettrico, un angolare con penisola o un modello trasformabile in letto.",
      },
      {
        type: "quote",
        text: "Il miglior divano non è il più bello in fotografia, ma quello che si adatta al modo in cui vivi la tua casa ogni giorno.",
      },
      {
        type: "paragraph",
        text: "In BeMade ogni divano viene costruito su misura nel nostro laboratorio in Brianza: questo significa che puoi decidere dimensioni, meccanismo, rivestimento e persino l'altezza della seduta in base alle tue reali abitudini, senza compromessi dettati da una produzione in serie.",
      },
    ],
  },
  {
    slug: "pelle-o-tessuto-guida-rivestimento",
    title: "Pelle o tessuto? La guida definitiva al rivestimento del divano",
    excerpt:
      "Vantaggi, svantaggi e costi di gestione di pelle, tessuto e microfibra: come scegliere il rivestimento giusto per il tuo stile di vita.",
    category: "Guida all'Acquisto",
    image: chesterfieldImg,
    date: "2026-11-05",
    readTime: 5,
    relatedProduct: { name: "CHESTERFIELD", image: chesterfieldImg },
    content: [
      {
        type: "paragraph",
        text: "È una delle domande che riceviamo più spesso in showroom: meglio la pelle o il tessuto? La risposta onesta è: dipende da come vivi la casa. Vediamo pregi e difetti di ogni materiale in modo pratico.",
      },
      { type: "heading", text: "Pelle: eleganza e durata, con qualche attenzione" },
      {
        type: "list",
        items: [
          "Pro: aspetto elegante e senza tempo, estremamente resistente, si pulisce con pochissima manutenzione",
          "Pro: con il passare degli anni la pelle pieno fiore sviluppa una bellissima patina naturale",
          "Contro: percepita più fredda d'inverno e più calda d'estate rispetto al tessuto",
          "Contro: costo di partenza generalmente più alto rispetto al tessuto",
        ],
      },
      { type: "heading", text: "Tessuto: comfort e varietà infinita" },
      {
        type: "list",
        items: [
          "Pro: enorme scelta di colori, texture e fantasie per personalizzare l'ambiente",
          "Pro: sensazione più calda e accogliente al tatto, ideale per chi ama rannicchiarsi sul divano",
          "Contro: richiede trattamenti antimacchia e una pulizia più frequente",
          "Contro: alcuni tessuti economici tendono a sfaldarsi con l'uso quotidiano",
        ],
      },
      { type: "heading", text: "E la microfibra?" },
      {
        type: "paragraph",
        text: "La microfibra è spesso il miglior compromesso per famiglie con bambini o animali domestici: è resistente ai graffi, facile da pulire con un panno umido e ha un costo contenuto, pur offrendo un aspetto gradevole e moderno.",
      },
      {
        type: "paragraph",
        text: "Nel nostro catalogo trovi entrambe le opzioni declinate su ogni modello: puoi partire dalla forma del divano che preferisci e scegliere solo in un secondo momento il rivestimento più adatto alla tua quotidianità.",
      },
    ],
  },
  {
    slug: "pulizia-manutenzione-divano-tessuto",
    title: "Come pulire e mantenere perfetto un divano in tessuto",
    excerpt:
      "Le routine settimanali e i trattamenti professionali che allungano la vita del tuo divano in tessuto, macchie comprese.",
    category: "Cura e Manutenzione",
    image: divanoFinitoImg,
    date: "2026-10-28",
    readTime: 4,
    relatedProduct: { name: "VENERE", image: venereImg },
    content: [
      {
        type: "paragraph",
        text: "Un divano in tessuto curato nel modo giusto può restare bello come il primo giorno anche dopo 10 anni. Bastano poche abitudini costanti, senza bisogno di prodotti costosi.",
      },
      { type: "heading", text: "La routine settimanale" },
      {
        type: "list",
        items: [
          "Passa l'aspirapolvere con la bocchetta a spazzola morbida su tutta la superficie, cuscini compresi",
          "Gira e scuoti i cuscini della seduta ogni settimana per distribuire uniformemente l'imbottitura",
          "Arieggia il salotto regolarmente: l'umidità è il primo nemico dei tessuti",
        ],
      },
      { type: "heading", text: "Come trattare le macchie fresche" },
      {
        type: "paragraph",
        text: "Il segreto è agire subito, senza strofinare. Tampona la macchia con un panno bianco pulito e asciutto per assorbire il liquido in eccesso, partendo dai bordi verso il centro per evitare che si allarghi. Solo dopo, se necessario, intervieni con un detergente specifico testato prima su una zona nascosta.",
      },
      {
        type: "quote",
        text: "Strofinare una macchia fresca è l'errore più comune: non fa che spingerla più in profondità nelle fibre.",
      },
      { type: "heading", text: "Ogni quanto serve una pulizia professionale?" },
      {
        type: "paragraph",
        text: "Per un uso familiare medio, consigliamo un lavaggio professionale a secco o a vapore ogni 12-18 mesi. Questo rimuove polvere, acari e residui in profondità che l'aspirapolvere domestica non riesce a raggiungere, mantenendo anche i colori più vivi nel tempo.",
      },
    ],
  },
  {
    slug: "divano-pelle-cura-nel-tempo",
    title: "Divano in pelle: i segreti per farlo durare una vita",
    excerpt:
      "Idratazione, pulizia e piccoli accorgimenti quotidiani per preservare la bellezza della pelle naturale anno dopo anno.",
    category: "Cura e Manutenzione",
    image: harvardImg,
    date: "2026-10-12",
    readTime: 5,
    relatedProduct: { name: "LEGEND", image: legendImg },
    content: [
      {
        type: "paragraph",
        text: "La pelle è un materiale vivo: se trascurata si secca e si screpola, ma se curata con regolarità migliora addirittura con il tempo, sviluppando quella patina calda che rende ogni divano unico.",
      },
      { type: "heading", text: "Idratazione: il gesto da non saltare mai" },
      {
        type: "paragraph",
        text: "Ogni 3-4 mesi applica un balsamo idratante specifico per pelle di arredamento, distribuendolo con un panno morbido in movimenti circolari. Questo passaggio previene screpolature e mantiene la flessibilità naturale del materiale, soprattutto nei punti di maggior utilizzo come braccioli e seduta.",
      },
      { type: "heading", text: "Attenzione a questi tre nemici" },
      {
        type: "list",
        items: [
          "Luce solare diretta: sbiadisce il colore e secca la pelle, meglio posizionare il divano lontano dalla finestra o usare tende filtranti",
          "Fonti di calore dirette: termosifoni e camini seccano la pelle molto più velocemente",
          "Prodotti chimici aggressivi: mai usare alcol, solventi o detergenti generici non specifici",
        ],
      },
      { type: "heading", text: "Pulizia quotidiana in 30 secondi" },
      {
        type: "paragraph",
        text: "Un panno in microfibra leggermente inumidito con sola acqua, passato ogni settimana, è sufficiente per rimuovere polvere e residui superficiali senza intaccare la pelle. Asciuga sempre con un panno asciutto subito dopo.",
      },
      {
        type: "paragraph",
        text: "Tutti i divani in pelle BeMade vengono consegnati con una scheda di manutenzione dedicata e, su richiesta, possiamo consigliarti i prodotti professionali più adatti al tuo modello specifico.",
      },
    ],
  },
  {
    slug: "dal-legno-al-salotto-artigianato-bemade",
    title: "Dal legno al salotto: come nasce un divano artigianale BeMade",
    excerpt:
      "Un viaggio dentro la nostra fabbrica in Brianza: le fasi di lavorazione che trasformano legno e tessuto in un divano su misura.",
    category: "Artigianato",
    image: artigianoImg,
    date: "2026-09-30",
    readTime: 7,
    relatedProduct: { name: "HARVARD", image: harvardImg },
    content: [
      {
        type: "paragraph",
        text: "Ogni divano BeMade nasce nello stesso luogo in cui la tradizione del mobile in Brianza affonda le radici da oltre tre secoli. Non un magazzino, ma un vero laboratorio dove ogni fase è seguita da mani esperte.",
      },
      { type: "heading", text: "1. Il telaio: le fondamenta del divano" },
      {
        type: "paragraph",
        text: "Si parte dal taglio del legno massello e multistrato, assemblato con incastri e rinforzi — non semplici graffette — per garantire una struttura che non cede nel tempo. È la fase che determina, più di ogni altra, la vita utile del divano.",
      },
      { type: "heading", text: "2. Meccanismi e imbottitura" },
      {
        type: "paragraph",
        text: "Sul telaio vengono montati i meccanismi relax (quando previsti) e le cinghie elastiche o le molle a sacco. Segue l'imbottitura, realizzata a strati con densità differenti: più rigida in profondità per il sostegno, più morbida in superficie per il comfort al primo contatto.",
      },
      { type: "heading", text: "3. Taglio e cucitura del rivestimento" },
      {
        type: "list",
        items: [
          "Il tessuto o la pelle vengono tagliati su modelli dedicati a ogni forma di divano",
          "La cucitura è realizzata punto per punto, controllando ogni cucitura prima di procedere",
          "I dettagli come capitonné, piping e cuciture a vista vengono rifiniti a mano",
        ],
      },
      { type: "heading", text: "4. Montaggio finale e controllo qualità" },
      {
        type: "paragraph",
        text: "Il rivestimento viene applicato alla struttura imbottita, e il divano completo passa attraverso un controllo qualità su oltre 20 punti: stabilità, allineamento dei cuscini, scorrimento dei meccanismi e verifica delle cuciture.",
      },
      {
        type: "quote",
        text: "Zero intermediari significa che il divano che vedi in showroom è lo stesso che esce dal nostro laboratorio: nessun passaggio, nessun ricarico nascosto.",
      },
      {
        type: "paragraph",
        text: "Questo processo, interamente svolto nei nostri showroom-fabbrica di Meda e Arcore, è anche il motivo per cui possiamo offrire la massima personalizzazione: dimensioni, rivestimento e meccanismo si decidono insieme a te, prima che il divano prenda forma.",
      },
    ],
  },
  {
    slug: "tendenze-colore-salotto-2026",
    title: "Le tendenze colore 2026 per il salotto: cosa scegliere oggi",
    excerpt:
      "Dalle tonalità terrose ai verdi profondi: le palette che stanno definendo gli arredi di tendenza quest'anno, e come abbinarle.",
    category: "Tendenze & Design",
    image: venereImg,
    date: "2026-09-15",
    readTime: 5,
    relatedProduct: { name: "VENERE", image: venereImg },
    content: [
      {
        type: "paragraph",
        text: "Il salotto resta il cuore della casa, e il colore del divano — il pezzo più grande e più visto della stanza — ne determina l'atmosfera. Ecco le direzioni che stiamo vedendo emergere con più forza.",
      },
      { type: "heading", text: "Tonalità terrose e calde" },
      {
        type: "paragraph",
        text: "Bordeaux profondi, terracotta e marroni caldi continuano a dominare: sono colori che trasmettono calore ed eleganza, perfetti sia in ambienti classici che contemporanei, e si abbinano splendidamente con legni scuri e dettagli in ottone.",
      },
      { type: "heading", text: "Verde petrolio e salvia" },
      {
        type: "paragraph",
        text: "Il verde, in tutte le sue declinazioni più profonde, resta una delle scelte più versatili: funziona come colore protagonista in un salotto minimal, ma anche come nota di contrasto elegante accanto a crema e beige.",
      },
      { type: "heading", text: "Neutri caldi come base sicura" },
      {
        type: "list",
        items: [
          "Crema e beige: senza tempo, si abbinano a qualsiasi stile e colore di accento",
          "Grigio tortora: un intermedio perfetto tra freddo e caldo, molto richiesto negli ultimi anni",
          "Tortora e panna con cuscini colorati: la soluzione per chi vuole poter cambiare mood senza cambiare divano",
        ],
      },
      { type: "heading", text: "Il consiglio pratico" },
      {
        type: "paragraph",
        text: "Se non sei sicuro su un colore deciso per il divano — il pezzo d'arredo più costoso e duraturo del salotto — opta per una base neutra e gioca con cuscini, tappeti e tende per seguire le tendenze senza doverti impegnare per sempre. È anche la scelta più intelligente dal punto di vista dell'investimento.",
      },
    ],
  },
];

export const getArticleBySlug = (slug: string) =>
  blogArticles.find((article) => article.slug === slug);

export const getRelatedArticles = (slug: string, count = 3) => {
  const current = getArticleBySlug(slug);
  if (!current) return blogArticles.slice(0, count);

  const sameCategory = blogArticles.filter(
    (a) => a.slug !== slug && a.category === current.category,
  );
  const others = blogArticles.filter(
    (a) => a.slug !== slug && a.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
};
