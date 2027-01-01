import legendImg from "@/assets/blog/legend-cover.jpg";
import chesterfieldImg from "@/assets/blog/chesterfield-cover.jpg";
import harvardImg from "@/assets/blog/harvard-cover.jpg";
import venereImg from "@/assets/blog/venere-cover.jpg";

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
  updatedAt?: string;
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
    "slug": "divano-braccioli-stretti-larghi-larghezza-seduta",
    "title": "Divano con braccioli stretti o larghi? Come scegliere la larghezza utile della seduta",
    "excerpt": "Braccioli stretti o larghi: scopri quanto spazio rimane per sederti, confronta le misure e prova la composizione negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/divano-braccioli-stretti-larghi-larghezza-seduta.webp",
    "imageAlt": "Divano chiaro con braccioli sottili e seduta ampia, accanto a una poltrona con appoggi più larghi in un soggiorno luminoso.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2027-01-01",
    "readTime": 10,
    "content": [
      {
        "type": "paragraph",
        "text": "Se stai scegliendo fra un divano con braccioli stretti e uno con braccioli larghi, parti da una misura che spesso passa in secondo piano: la larghezza utile della seduta. È lo spazio che hai effettivamente a disposizione fra i due braccioli, diverso dalla larghezza totale del mobile. A parità di ingombro, braccioli più sottili possono lasciare più spazio per sedersi. Un bracciolo largo, invece, può diventare un appoggio confortevole quando leggi, guardi la televisione o ti distendi. Nessuna delle due soluzioni è migliore per tutte le case."
      },
      {
        "type": "paragraph",
        "text": "La differenza si sente soprattutto quando hai uno spazio preciso da rispettare, ma non vuoi rinunciare alla comodità di chi si siede con te. In un appartamento a Monza, per esempio, il divano potrebbe dover convivere con un mobile vicino alla finestra; in una casa più grande della Brianza potresti invece avere libertà di scelta sulla larghezza. In entrambi i casi vale la pena confrontare non soltanto la silhouette del divano, ma anche le misure effettive della configurazione che userai."
      },
      {
        "type": "heading",
        "text": "Larghezza del divano e larghezza della seduta: due misure diverse"
      },
      {
        "type": "paragraph",
        "text": "Quando leggi che un divano misura 210 centimetri, quella cifra comprende normalmente le due estremità del mobile. Non significa che tu abbia due metri e dieci su cui sederti: ci possono essere braccioli, imbottiture, parti strutturali sporgenti o cuscini laterali. Per capire quale porzione rimane utilizzabile, cerca nella scheda tecnica una voce dedicata alla larghezza della seduta. Se non è presente, chiedi al venditore di indicarla separatamente alla larghezza esterna."
      },
      {
        "type": "paragraph",
        "text": "Un semplice confronto fra schede tecniche pubbliche chiarisce il punto. Nelle rispettive schede IKEA, SALTMYRAN a tre posti riporta 187 centimetri di larghezza complessiva e 158 di seduta; STOCKHOLM a tre posti riporta 211 centimetri di larghezza e 158 di seduta. Non sono modelli BeMade e non li stiamo confrontando per qualità o comfort: servono soltanto a mostrare come due mobili con quote esterne diverse possano offrire la stessa misura dichiarata per sedersi."
      },
      {
        "type": "paragraph",
        "text": "La differenza fra queste misure non coincide necessariamente con lo spessore esatto di ciascun bracciolo. Se la sagoma si allarga verso il pavimento, oppure se lo schienale avvolge la seduta, il punto più esterno può trovarsi a un'altezza diversa. La distanza fra le estremità interne dei braccioli può cambiare anche tra il fronte dei cuscini e il fondo. Per questo la misura della seduta dichiarata dal produttore o rilevata sul mobile completo è più affidabile di una sottrazione fatta su una fotografia."
      },
      {
        "type": "heading",
        "text": "Un esempio: stessi 210 centimetri, due modi di usarli"
      },
      {
        "type": "paragraph",
        "text": "Supponiamo che due persone stiano arredando un soggiorno nel quale hanno individuato uno spazio massimo per il solo divano di 210 centimetri, dopo aver tenuto conto del passaggio e degli altri arredi. Consideriamo due ipotetiche composizioni lineari, perfettamente simmetriche e con braccioli che occupano sempre lo stesso spazio all'altezza della seduta. Nella prima, ciascun bracciolo occupa 20 centimetri; nella seconda, ciascuno occupa 10 centimetri."
      },
      {
        "type": "paragraph",
        "text": "Nel primo caso il calcolo è 210 meno 20 meno 20, cioè 170 centimetri utili. Nel secondo è 210 meno 10 meno 10, cioè 190 centimetri utili. Il divano non cambia larghezza totale, ma recupera 20 centimetri fra i braccioli. Sono misure dimostrative, non specifiche di prodotti in catalogo. Nella realtà vanno poi considerati gli elementi imbottiti e la forma dei braccioli."
      },
      {
        "type": "paragraph",
        "text": "Se le persone che usano il divano sono prevalentemente due, la prima soluzione potrebbe essere piacevole proprio per gli appoggi laterali. Se invece sullo stesso divano si siedono spesso tre amici, quei 20 centimetri possono rendere più agevole dividersi la seduta. Non equivalgono automaticamente a un posto aggiuntivo: il numero di persone dipende anche dalle corporature, dalla suddivisione dei cuscini e dal tipo di appoggio tra un posto e l'altro. Non scegliere da una divisione aritmetica soltanto."
      },
      {
        "type": "paragraph",
        "text": "Prova anche a invertire la domanda. Immagina di aver bisogno di 190 centimetri utili, ma di preferire davvero due braccioli da 20 centimetri. Nello stesso modello geometrico semplificato, il divano dovrebbe essere largo 230 centimetri invece di 210. Verifica allora se modificare la disposizione del soggiorno permetta quella dimensione senza compromettere una porta, un percorso o l'uso del mobile vicino. Se non è possibile, la decisione sui braccioli diventa parte del progetto, non un dettaglio estetico."
      },
      {
        "type": "heading",
        "text": "Quando ha senso scegliere braccioli stretti"
      },
      {
        "type": "paragraph",
        "text": "I braccioli sottili sono una soluzione da valutare se vuoi lasciare più spazio centrale senza aumentare la larghezza del divano. Possono essere particolarmente utili quando la seduta deve stare fra due pareti, accanto a una libreria che vuoi conservare oppure vicino a una zona di passaggio. Una forma leggera lascia inoltre più visibile il pavimento se il divano ha elementi sollevati da terra, ma questo effetto dipende dall'intero disegno, non dai soli braccioli."
      },
      {
        "type": "paragraph",
        "text": "Una famiglia che usa il soggiorno come punto d'incontro potrebbe preferire privilegiare lo spazio centrale rispetto alle estremità. Anche chi acquista un divano per un bilocale può apprezzare una seduta ben sfruttata. In entrambi i casi chiedi come il bracciolo si raccorda ai cuscini: un profilo sottile ma sporgente verso l'interno all'altezza delle spalle può influire sulla posizione in cui ti siedi. Misura il mobile e provalo, invece di giudicarlo soltanto dalla vista frontale."
      },
      {
        "type": "paragraph",
        "text": "Uno spessore minore non implica automaticamente che il bracciolo sia duro o poco confortevole. Materiale, forma, altezza e imbottitura possono cambiare molto la sensazione. Durante la prova siediti vicino a un'estremità e appoggia l'avambraccio come faresti per leggere. Se devi sollevare la spalla o curvarti verso l'esterno per raggiungere l'appoggio, quella geometria potrebbe non adattarsi alla tua posizione abituale, a prescindere da quanta larghezza rimanga al centro."
      },
      {
        "type": "heading",
        "text": "Quando un bracciolo largo può valere quei centimetri"
      },
      {
        "type": "paragraph",
        "text": "Un bracciolo ampio e ben sagomato può offrire un appoggio interessante a chi si distende spesso sul divano oppure ama sedersi in diagonale, con un cuscino vicino al lato. Può dare all'arredo una presenza più marcata, che in un ambiente spazioso diventa parte del linguaggio estetico. Un profilo ampio, tuttavia, non è necessariamente comodo: un bracciolo molto piatto e rigido si comporta diversamente da uno imbottito e arrotondato."
      },
      {
        "type": "paragraph",
        "text": "Considera anche l'altezza a cui appoggi il gomito. Uno stesso spessore, a due altezze diverse, produce due sensazioni diverse. Per qualcuno è più piacevole avere un appoggio relativamente basso quando si rilassa, per altri funziona meglio un appoggio più alto quando legge. Se in casa ci sono persone con preferenze differenti, provate entrambi i lati con la stessa postura, senza assumere che la scelta estetica di una persona corrisponda alle esigenze di tutti."
      },
      {
        "type": "paragraph",
        "text": "Non dare per scontato che una superficie larga possa sostituire un tavolino. Un bicchiere o un piatto potrebbero essere instabili su un'imbottitura; l'appoggio di oggetti e il carico ammesso dipendono dalla destinazione prevista dal produttore. Se ti interessa avere una superficie per gli oggetti durante la serata, confronta anche un piccolo tavolino indipendente o un accessorio espressamente progettato per quella funzione. Potresti così scegliere il bracciolo per il comfort, anziché usarlo per risolvere due esigenze incompatibili."
      },
      {
        "type": "heading",
        "text": "Come misurare lo spazio disponibile in soggiorno"
      },
      {
        "type": "paragraph",
        "text": "Prima di entrare in showroom, disegna una pianta semplice, anche a mano. Segna il tratto di parete o la porzione di pavimento che puoi destinare al divano e annota la posizione delle porte, delle finestre, dei termosifoni e degli altri mobili. Misura il punto più restrittivo, senza sottrarre due volte la stessa distanza. Se vuoi conservare un tavolino laterale, prendi nota del suo ingombro, non soltanto della distanza attuale dal muro."
      },
      {
        "type": "paragraph",
        "text": "Delimita sul pavimento il perimetro del divano che stai valutando con nastro removibile adatto alla superficie o con fogli di carta. Dentro quel perimetro, prova a rappresentare lo spazio che occuperebbero due braccioli diversi. Non devi disegnare una perfetta pianta tecnica: devi riuscire a vedere dove finisce la seduta e dove inizierebbe l'appoggio. Passeggia lungo il percorso che usi ogni giorno, apri la porta vicina e verifica se puoi raggiungere gli arredi senza dover cambiare abitudini."
      },
      {
        "type": "paragraph",
        "text": "Attenzione all'angolo del mobile. Se una parte del divano interferisce con una maniglia, una tenda raccolta o un elemento sporgente, spesso non basta avere qualche centimetro a disposizione all'altezza del pavimento. La misura utile è quella relativa all'altezza e alla forma effettiva del divano. Porta anche le misure del percorso di consegna: ingresso, ascensore e svolte più strette. Un mobile che può stare nella stanza non necessariamente riesce a entrarci assemblato."
      },
      {
        "type": "heading",
        "text": "Divani su misura, modulari e con penisola: cosa chiedere"
      },
      {
        "type": "paragraph",
        "text": "Quando valuti una soluzione componibile, verifica se i braccioli fanno parte del modulo laterale oppure si aggiungono come elementi separati. Chiedi la larghezza completa della composizione, comprensiva di terminali, raccordi e qualsiasi accessorio scelto. Sommare le larghezze dei soli moduli centrali rischia di produrre un totale incompleto. Nel caso di una penisola, annota separatamente le misure del lato lungo e della parte che avanza nel soggiorno."
      },
      {
        "type": "paragraph",
        "text": "La personalizzazione non significa che ogni gruppo di elementi possa combinarsi liberamente. Alcune strutture sono progettate solo con certe tipologie di terminale, altre possono offrire possibilità diverse. Nella pagina BeMade dedicata ai divani su misura per Milano è descritto il lavoro sulle dimensioni della composizione; per sapere se un determinato bracciolo è realizzabile su un modello preciso, la verifica va fatta con il consulente. Chiedi una soluzione definita anziché presumere che tutte le varianti esistano."
      },
      {
        "type": "paragraph",
        "text": "Quando ricevi due preventivi, confrontali sulla configurazione disegnata e non soltanto sul nome del modello. Uno potrebbe comprendere un terminale ampio, l'altro uno stretto o un elemento senza bracciolo. Controlla la seduta utile dichiarata, gli eventuali meccanismi e il modo in cui sono collegati i moduli. Se hai esigenze di consegna particolari, chiedi quali parti possono essere trasportate separatamente e quali condizioni deve rispettare il passaggio. Annota le risposte sullo stesso disegno che userai per la scelta."
      },
      {
        "type": "heading",
        "text": "La prova in showroom: non limitarti a sederti al centro"
      },
      {
        "type": "paragraph",
        "text": "Prova innanzitutto il posto che useresti più spesso, poi spostati vicino al bracciolo. Siediti con i piedi in una posizione naturale, come a casa, e prova per qualche minuto l'appoggio del gomito. Se preferisci distenderti, chiedi di fare una prova anche in quella posizione. Se usi spesso un cuscino sotto la testa, considera lo spazio occupato da quel cuscino insieme alla sagoma del bracciolo. Una prova al centro non racconta il posto laterale."
      },
      {
        "type": "paragraph",
        "text": "Se acquisti il divano con un'altra persona, sedetevi contemporaneamente e cambiate posto. In una seduta unica, la sensazione può essere diversa rispetto a quella di un mobile con diversi cuscini. Osservate dove si trovano le giunture, se preferite stare più vicini o separati e se entrambi riuscite ad appoggiare le braccia senza occupare il posto dell'altro. Non cercate una misura ideale universale: la prova serve a capire quanto vi trovate bene nella configurazione che avete davanti."
      },
      {
        "type": "paragraph",
        "text": "Infine, misurate o fatevi indicare le tre principali quote: ingombro complessivo, distanza interna fra i braccioli e altezza dell'appoggio rispetto alla seduta. Se il modello che state provando è diverso da quello che intendete ordinare, chiedete quali quote cambiano. Annotate anche quale rivestimento e quale imbottitura sono presenti nell'esemplare esposto, perché possono influire sulla sensazione durante la prova. Una fotografia del modello e del preventivo, se consentita, aiuta a ricordare la configurazione."
      },
      {
        "type": "heading",
        "text": "Scegliere il divano a Meda o Arcore: cosa portare"
      },
      {
        "type": "paragraph",
        "text": "Se vivi a Milano, Monza o in Brianza e stai confrontando divani su misura, puoi consultare le pagine dedicate agli showroom BeMade di Meda e Arcore. Per rendere utile la visita, prepara le misure della stanza, l'ingombro massimo consentito, una foto d'insieme e una preferenza iniziale sui braccioli. Se non hai ancora deciso fra due forme, chiedi di confrontare larghezza utile e comfort in due configurazioni compatibili con le tue necessità. Non è indispensabile aver già scelto un modello."
      },
      {
        "type": "paragraph",
        "text": "Prima di organizzarti controlla i riferimenti aggiornati della sede e, se cerchi una particolare variante, chiedi se è possibile vederla o provarla. L'obiettivo è tornare a casa con una configurazione comprensibile: quanto spazio occuperà, quanto spazio rimarrà per sedersi e come funzioneranno gli appoggi laterali. La scelta migliore è quella che tiene insieme queste tre risposte con il modo in cui vivi realmente il soggiorno, non quella che sembra più grande guardandola in una fotografia."
      },
      {
        "type": "heading",
        "text": "Schede tecniche e approfondimenti"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "BeMade: divani su misura per Milano",
            "href": "/divani-su-misura/milano"
          },
          {
            "label": "Showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          },
          {
            "label": "Come valutare la profondità della seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          },
          {
            "label": "Come misurare il passaggio per la consegna",
            "href": "/blog/misurare-passaggio-divano-consegna"
          },
          {
            "label": "IKEA SALTMYRAN a tre posti: sezione misure",
            "href": "https://www.ikea.com/it/it/p/saltmyran-divano-a-3-posti-oereryd-grigio-beige-40618514/"
          },
          {
            "label": "IKEA STOCKHOLM a tre posti: sezione misure",
            "href": "https://www.ikea.com/it/it/p/stockholm-divano-a-3-posti-seglora-naturale-80245051/"
          }
        ]
      }
    ]
  },
  {
    "slug": "divano-relax-spazio-apertura-distanza-parete",
    "title": "Divano relax: quanto spazio serve per aprirlo senza ingombrare il soggiorno?",
    "excerpt": "Quanto spazio lasciare tra divano relax e parete? Misura l’ingombro aperto, il passaggio davanti e il movimento zero wall. Porta le quote negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/divano-relax-spazio-apertura-distanza-parete.webp",
    "imageAlt": "Divano in tessuto tortora con poggiapiedi reclinabile esteso, tavolino e metro in un soggiorno luminoso.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-29",
    "readTime": 10,
    "content": [
      {
        "type": "paragraph",
        "text": "Se stai scegliendo un divano relax, la distanza dalla parete da lasciare libera dipende dal movimento del modello che ordinerai. Non basta conoscere la profondità a meccanismo chiuso: devi verificare quanto avanza la pediera, dove arriva lo schienale quando si inclina e quanto spazio ti resta per passare. Anche un sistema che consente di reclinare il divano vicino alla parete occupa spazio davanti alla seduta quando è aperto."
      },
      {
        "type": "paragraph",
        "text": "La domanda da portare in negozio non è quindi soltanto «quanto è profondo?», ma «quanto spazio occupa durante tutto il movimento, mantenendo il distacco posteriore richiesto?». Questa differenza conta soprattutto in un soggiorno in cui il tavolino, la porta per la cucina o il passaggio verso una finestra sono vicini al divano. Un mobile che sta perfettamente sulla planimetria da chiuso potrebbe costringerti, ogni sera, a spostare altri arredi. Verificare le misure prima dell'ordine ti permette di scegliere una composizione che userai volentieri anche con il meccanismo aperto."
      },
      {
        "type": "heading",
        "text": "Divano relax: le tre quote da chiedere al venditore"
      },
      {
        "type": "paragraph",
        "text": "La prima misura è l'ingombro esterno da chiuso, ossia l'estensione da dietro lo schienale fino alla parte più avanzata del divano. Non confonderla con la profondità della seduta su cui ti siedi, che riguarda quanto spazio hai fra il bordo del cuscino e l'appoggio della schiena. La profondità della seduta può aiutarti a scegliere il comfort, ma non indica il volume occupato dal mobile nella stanza."
      },
      {
        "type": "paragraph",
        "text": "La seconda misura riguarda la parte posteriore: quanta distanza richiede il modello dalla superficie che non deve urtare durante la reclinazione. In una casa questa superficie può essere il muro, ma anche un battiscopa pronunciato, un termosifone, una tenda raccolta o una mensola bassa. Considera ciò che sporge all'altezza interessata dal movimento, non soltanto la parete disegnata sulla pianta."
      },
      {
        "type": "paragraph",
        "text": "La terza è la massima estensione raggiunta davanti a quel riferimento, a pediera e schienale in movimento. Chiedi non solo la configurazione finale, ma anche l'ingombro nelle posizioni intermedie, perché il punto più avanzato o arretrato può dipendere dalla traiettoria del meccanismo. La misura deve riguardare l'intera configurazione, con gli elementi che effettivamente intendi acquistare."
      },
      {
        "type": "paragraph",
        "text": "Un esempio concreto di quanto sia importante leggere una scheda con attenzione viene dal nostro catalogo. Nella scheda BeMade Legend le versioni fisse o relax di diversi elementi laterali e centrali riportano profondità di 105 centimetri; il movimento elettrico è un'opzione. Questa quota non documenta, da sola, né il distacco dal muro né l'estensione del meccanismo in apertura. È esattamente il tipo di dato supplementare che conviene chiedere prima di scegliere una composizione."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scheda di prodotto Legend (BeMade)",
            "href": "https://www.bemade.it/divano-legend"
          },
          {
            "label": "Guida alla profondità della seduta e alla prova in showroom",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Che cosa cambia con un divano relax zero wall?"
      },
      {
        "type": "paragraph",
        "text": "L'espressione zero wall indica una tipologia di movimento progettata per limitare lo spazio necessario dietro la spalliera. Un meccanismo di questo tipo può traslare parte della seduta in avanti durante la reclinazione; in questo modo lo schienale non deve necessariamente arretrare quanto farebbe in una soluzione che ruota verso il muro."
      },
      {
        "type": "paragraph",
        "text": "Il libretto di Castello Sofà, per esempio, descrive la funzione scorrevole dei propri modelli zero wall: il principio è portare seduta e schienale verso la parte anteriore mentre il divano si apre. Il documento fa comunque riferimento a un distacco dalla parete. Non è un valore da applicare a un altro prodotto: è un esempio di come il nome commerciale da solo non specifichi tutti gli ingombri."
      },
      {
        "type": "paragraph",
        "text": "Se il soggiorno è stretto, questa tecnologia può essere un'opzione sensata da confrontare. Non leggere però «zero wall» come «zero spazio». La pediera può avanzare, la seduta può traslare e il tavolino deve restare fuori dalla zona di movimento. Anche l'accesso a una presa o agli elementi dietro il mobile va considerato. Chiedi la distanza minima indicata per quel preciso meccanismo e misura lo spazio davanti, anziché assumere che qualunque modello possa toccare la parete."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Libretto prodotto Castello Sofà, sezione funzioni relax",
            "href": "https://www.castellosofa.com/schede-tecniche/Castello-Sofa-Libretto-prodotto-Certificato-qualita.pdf#page=27"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Seduta scorrevole, chaise longue e reclinazione: non sono la stessa cosa"
      },
      {
        "type": "paragraph",
        "text": "Una seduta estraibile modifica la porzione di cuscino disponibile per appoggiare le gambe, ma non implica necessariamente una pediera che si solleva o uno schienale che cambia inclinazione. Una chaise longue offre già in posizione normale una superficie lunga: può essere comoda per distendersi, ma il suo ingombro permanente è diverso da quello di un elemento che torna compatto dopo l'uso."
      },
      {
        "type": "paragraph",
        "text": "Prima di confrontare due divani relax, chiedi dunque di vedere il movimento che ti interessa: è possibile soltanto allungare la seduta? Si inclina anche lo schienale? La pediera si alza? I singoli posti funzionano separatamente? Queste domande aiutano sia a capire l'esperienza di seduta sia a individuare quali parti del soggiorno devono rimanere libere."
      },
      {
        "type": "paragraph",
        "text": "Una composizione con due posti reclinabili, ad esempio, può essere utilizzata in due modi diversi nello stesso momento. Una persona guarda la televisione con le gambe distese, mentre l'altra resta nella posizione di conversazione. Se il tavolino è centrale e davanti a entrambe le sedute, verifica tutte e due le posizioni. Se preferisci una penisola, misura anche il passaggio laterale che rimane quando il mobile è nella configurazione completa."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Come scegliere il lato della penisola e verificare il passaggio",
            "href": "/blog/penisola-divano-destra-sinistra-passaggio"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Come misurare lo spazio a casa prima di entrare in showroom"
      },
      {
        "type": "paragraph",
        "text": "Prendi una pianta, anche disegnata a mano. Segna il punto in cui vuoi collocare il divano e il primo ostacolo verso cui si apre: spesso è il bordo del tavolino, ma potrebbe essere il mobile TV, l'angolo di un tappeto spesso o il percorso verso il balcone. Misura la distanza a partire da un riferimento posteriore preciso, considerando ciò che sporge dalla parete."
      },
      {
        "type": "paragraph",
        "text": "Misura poi quanto ti piacerebbe mantenere libero per camminare. Non esiste un unico numero adatto a tutte le case: il percorso che usi per attraversare il soggiorno ogni giorno merita più attenzione di una zona che non serve al passaggio. Pensa anche a chi vive con te, alle borse della spesa, a un eventuale ausilio alla mobilità o a una porta che deve poter aprirsi. In presenza di esigenze di accessibilità, il progetto va verificato con chi ha le competenze adeguate."
      },
      {
        "type": "paragraph",
        "text": "Se hai già il tavolino che desideri mantenere, aggiungi anche la sua larghezza e la posizione delle gambe. Spostarlo di lato può liberare il movimento di un elemento, ma non sempre il risultato è utile: verifica che il nuovo ingombro non finisca proprio nel punto in cui passi per raggiungere un'altra stanza."
      },
      {
        "type": "paragraph",
        "text": "Porta con te tre informazioni: la misura dalla superficie posteriore all'ostacolo anteriore, il passaggio che vuoi conservare e uno schizzo o una foto laterale del soggiorno. In negozio chiedi di confrontare le tue quote con quelle della configurazione precisa; un modello di esempio con un bracciolo differente o un elemento centrale fisso non dà necessariamente la risposta per il divano che ordinerai."
      },
      {
        "type": "heading",
        "text": "Un esempio: 220 centimetri dal muro al tavolino"
      },
      {
        "type": "paragraph",
        "text": "Immagina un soggiorno ipotetico in cui la distanza tra la superficie posteriore di riferimento e il bordo del tavolino sia 220 centimetri. Dopo aver rispettato il distacco minimo richiesto dal modello, supponiamo che l'estensione massima misurata dallo stesso riferimento arrivi a 155 centimetri. In questo dato lo spazio dietro il divano è già compreso."
      },
      {
        "type": "paragraph",
        "text": "Il calcolo è semplice: 220 meno 155 uguale 65 centimetri liberi davanti. Se il tuo obiettivo personale fosse conservare 75 centimetri, mancherebbero 10 centimetri. Questa misura di 75 è soltanto una preferenza ipotetica usata per l'esempio, non una distanza prescritta né una garanzia di accessibilità."
      },
      {
        "type": "paragraph",
        "text": "Puoi valutare un tavolino meno profondo, spostarlo di qualche centimetro nella direzione appropriata, oppure confrontare un altro divano. L'importante è non sottrarre una seconda volta la distanza posteriore, già inclusa nella misura di 155. Se invece il venditore ti consegna la sola profondità del mobile aperto, senza includere il distacco, devi aggiungere tale distanza prima di calcolare lo spazio residuo. Mantieni sempre lo stesso sistema di riferimento."
      },
      {
        "type": "paragraph",
        "text": "Il caso cambia ancora se il tavolino non occupa tutta la larghezza utile. Traccia sullo schizzo la fascia di ciascun posto reclinabile. Un passaggio laterale non compensa un urto davanti alla pediera; viceversa, una buona area libera davanti al divano non garantisce che una porta laterale resti utilizzabile. Sono due verifiche diverse."
      },
      {
        "type": "heading",
        "text": "E il cavo di un divano relax elettrico?"
      },
      {
        "type": "paragraph",
        "text": "Se scegli la motorizzazione, individua la presa prima dell'ordine. La posizione dietro o sul lato del divano può modificare il modo in cui intendi collocarlo. Una presa non deve diventare irraggiungibile solo perché il divano viene accostato al muro, e il percorso del cavo va considerato fuori dalle parti in movimento e dalle zone di passaggio. Chiedi al venditore la posizione dell'alimentazione e segui le istruzioni della configurazione acquistata."
      },
      {
        "type": "paragraph",
        "text": "Il manuale Dondi, nella sezione dedicata al relax, mostra perché la distinzione tra tipo di movimento e installazione conta. Descrive azionamenti manuali ed elettrici e precauzioni proprie del suo prodotto, tra cui il collegamento previsto e l'uso corretto della pediera. Non sostituisce le istruzioni di BeMade o di un altro divano."
      },
      {
        "type": "paragraph",
        "text": "Durante la prova non lasciare bambini, animali o oggetti nella zona di apertura. Fai mostrare il funzionamento al personale seguendo il manuale del modello, senza improvvisare modifiche al sistema o al collegamento elettrico. Se la disposizione delle prese richiede lavori, chiedi un parere a un installatore qualificato. Il nostro esempio di misurazione serve solo a pianificare gli arredi, non è una procedura di installazione del meccanismo."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Manuale Dondi, istruzioni dedicate al meccanismo relax",
            "href": "https://dondiarreda.it/static/media/libretto-istruzioni-e-manutenzione-2024-web.pdf#page=17"
          }
        ]
      },
      {
        "type": "heading",
        "text": "La prova che vale la visita in showroom a Meda o Arcore"
      },
      {
        "type": "paragraph",
        "text": "Se vivi in Brianza e stai valutando un divano nuovo, una visita in showroom può farti risparmiare una decisione basata su una fotografia. Chiedi prima se è possibile vedere la configurazione con il movimento desiderato. La prova di un esemplare e la verifica delle quote di ordine sono complementari: il modello esposto può dare una sensazione di comfort, ma il disegno della composizione acquistata resta fondamentale."
      },
      {
        "type": "paragraph",
        "text": "Quando sei seduto, prova la posizione normale e poi, con l'assistenza del personale, la posizione relax che useresti davvero. Verifica dove rimangono i piedi, se lo schienale ti sostiene come desideri e se i comandi sono facilmente raggiungibili. Confronta la profondità e il risultato visivo da chiuso. È utile osservare il divano anche dal fianco, perché così capisci se durante l'apertura cambia il punto di appoggio rispetto alla parete."
      },
      {
        "type": "paragraph",
        "text": "Prima di decidere, chiedi di riportare sul preventivo o sulla scheda della composizione le quote effettive disponibili: ingombro a riposo, arretramento necessario, massimo ingombro in movimento e posizione dell'alimentazione se elettrico. Se un dato non è disponibile durante la visita, chiedi che venga verificato prima della conferma. Non serve indovinare una misura: meglio distinguerla chiaramente da quelle già accertate."
      },
      {
        "type": "paragraph",
        "text": "A Meda e Arcore puoi consultare le pagine dei due showroom BeMade e organizzare la visita più comoda per te. Porta il tuo schizzo, anche una semplice foto con tre misure annotate. Il punto non è riempire il soggiorno con il divano più grande possibile, ma trovare il rapporto fra il comfort quando ti rilassi e uno spazio che continua a funzionare quando ti alzi."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade Arcore",
            "href": "/showroom-arcore"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Domande frequenti sui divani relax e sulle misure"
      },
      {
        "type": "paragraph",
        "text": "Quanto deve essere distante un divano relax dal muro? Dipende dalla geometria del modello, dal movimento e dagli elementi dietro al divano. Chiedi il distacco minimo indicato dal produttore, compresi eventuali requisiti di installazione, invece di usare la quota consigliata per un modello differente."
      },
      {
        "type": "paragraph",
        "text": "Posso mettere il tavolino davanti a un divano relax? Sì, se resta fuori dalla traiettoria delle parti mobili e lascia il passaggio necessario per il tuo soggiorno. Calcola lo spazio residuo dal punto più avanzato del divano aperto fino al bordo del tavolino e verifica anche le posizioni intermedie."
      },
      {
        "type": "paragraph",
        "text": "Un divano zero wall è sempre più piccolo? Non necessariamente. La particolare meccanica riguarda soprattutto il movimento rispetto alla parete, non l'ingombro totale o il numero di posti. Confronta le quote chiuse e aperte della composizione effettiva."
      },
      {
        "type": "paragraph",
        "text": "Una seduta estraibile richiede le stesse misure di un relax elettrico? No: una seduta che scorre e una pediera reclinabile possono seguire traiettorie diverse. Osserva il comportamento del modello preciso e chiedi il massimo ingombro richiesto durante l'uso."
      }
    ]
  },
  {
    "slug": "divano-schienale-alto-basso",
    "title": "Divano con schienale alto o basso: come scegliere il sostegno giusto",
    "excerpt": "Schienale alto, basso o poggiatesta regolabile? Confronta altezza utile, appoggio di spalle e nuca e prova le configurazioni negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/divano-schienale-alto-basso.webp",
    "imageAlt": "Divano in tessuto color tortora con un poggiatesta sollevato e gli altri abbassati, in un soggiorno contemporaneo.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-23",
    "readTime": 12,
    "content": [
      {
        "type": "paragraph",
        "text": "Se vuoi appoggiare anche la parte alta della schiena mentre guardi la televisione, leggi o ti riposi, prova un divano con schienale alto oppure un modello dotato di poggiatesta regolabile. Uno schienale basso può essere altrettanto piacevole se preferisci una seduta per conversare, una linea essenziale e non ti interessa avere un appoggio dietro la nuca. La decisione non si prende però dal numero di centimetri indicato come altezza totale del divano: conta soprattutto quanto lo schienale ti sostiene a partire dalla superficie sulla quale sei seduto, nella posizione in cui lo userai davvero."
      },
      {
        "type": "paragraph",
        "text": "È una differenza facile da perdere di vista quando si confrontano cataloghi, foto di arredamento e modelli esposti in negozio. Due divani possono essere alti allo stesso modo e arrivare in punti diversi della tua schiena. Un terzo, apparentemente basso, può offrire un appoggio supplementare quando alzi i poggiatesta. Per scegliere con criterio conviene dunque osservare tre cose insieme: il punto in cui termina il sostegno, la forma del cuscino contro il corpo e la posizione che puoi assumere senza dover continuamente aggiustare come sei seduto."
      },
      {
        "type": "heading",
        "text": "Altezza totale e altezza utile dello schienale: perché non sono la stessa misura"
      },
      {
        "type": "paragraph",
        "text": "Il disegno tecnico o la scheda di un divano riportano spesso l’altezza complessiva a partire dal pavimento. Serve per capire come sarà l’insieme quando lo guarderai nel soggiorno, ma include la distanza da terra della seduta. Se il divano è alto sulle gambe o ha una seduta particolarmente spessa, una parte di quei centimetri si trova sotto il corpo. Lo spazio disponibile per la schiena non si può dedurre confrontando soltanto le altezze complessive di due modelli."
      },
      {
        "type": "paragraph",
        "text": "Prendiamo due composizioni ipotetiche, per mostrare come ragionare sui numeri. Il divano A misura 98 centimetri da terra alla parte superiore dello schienale e 46 centimetri da terra alla superficie di seduta. Il divano B misura 100 centimetri complessivi, con seduta a 51 centimetri. La differenza fra le due quote vale rispettivamente 52 e 49 centimetri. B è più alto esternamente di 2 centimetri, ma A presenta una differenza verticale di 3 centimetri in più tra le due superfici. Non ne deriva che A sostenga certamente meglio le spalle: la forma dei cuscini, la loro compressione e l’inclinazione possono cambiare il punto di contatto."
      },
      {
        "type": "paragraph",
        "text": "Le quote di questo esempio sono semplicemente numeri illustrativi, non misure di articoli a catalogo, né una regola ergonomica. Quando un produttore fornisce già una quota specifica dello schienale, utilizza il suo disegno e chiedi da quali punti viene misurata. La scheda del modello ESKILSTUNA a tre posti di IKEA, per esempio, distingue l’altezza complessiva (100 cm), l’altezza della seduta (45 cm) e quella dello schienale (56 cm): sono tre campi riportati separatamente. La sottrazione geometrica dei primi due numeri restituisce 55 cm, non sostituisce la quota dichiarata per lo schienale. Questo è un caso concreto in cui il metodo di misura merita di essere chiarito prima del confronto."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scheda tecnica ESKILSTUNA a 3 posti, misure (IKEA Italia)",
            "href": "https://www.ikea.com/it/it/p/eskilstuna-divano-a-3-posti-hillared-beige-s39537397/"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Schienale alto: quando ti serve realmente il sostegno in più"
      },
      {
        "type": "paragraph",
        "text": "Se la parte della giornata che trascorri sul divano è soprattutto la sera, mentre guardi un film o ascolti musica, presta attenzione a dove arrivano i cuscini quando scegli di rilassarti. Se terminano molto prima delle spalle potresti preferire un supporto più alto; se raggiungono le spalle, ma la testa non trova un punto in cui appoggiarsi, verifica se è disponibile un elemento che prolunga lo schienale. Il primo obiettivo è distinguere il sostegno delle spalle dal sostegno della nuca. Non sempre ti servono entrambi nello stesso momento."
      },
      {
        "type": "paragraph",
        "text": "Un profilo alto, tuttavia, non è automaticamente più comodo. Se la parte superiore del cuscino ti sembra troppo sporgente, prova a guardare diritto davanti a te senza spingere il capo in avanti. Se una parte della schiena resta lontana dal rivestimento, chiedi di confrontare una seconda forma, non soltanto un’altezza diversa. In alcune composizioni cambiano anche la morbidezza della parte superiore e il modo in cui sono disposti i diversi strati dell’imbottitura. Il contatto percepito durante i primi secondi può essere differente da quello che preferisci dopo una normalissima pausa."
      },
      {
        "type": "heading",
        "text": "Schienale basso: quando ha senso scegliere una linea orizzontale"
      },
      {
        "type": "paragraph",
        "text": "Un divano basso può lasciare visivamente più spazio nella stanza, soprattutto quando separa la zona conversazione dal resto del soggiorno e lo guardi anche da dietro. In questa situazione il bordo superiore diventa un elemento della composizione architettonica: puoi vedere più facilmente le persone sedute dall’altra parte, oppure il decorso di una parete e delle sue finiture. Il valore di questa scelta è estetico e pratico, ma non sostituisce la prova del sostegno."
      },
      {
        "type": "paragraph",
        "text": "La seduta destinata a conversazioni, a brevi pause o a ricevere ospiti non deve necessariamente offrire un appoggio completo della testa. Conta piuttosto che sia piacevole stare con il busto nella posizione che scegli normalmente, che tu riesca a parlare senza scivolare continuamente in avanti e che il bordo superiore del cuscino non ti sembri fastidioso. Alcuni schienali bassi hanno una forma avvolgente, altri sono più lineari: anche dentro questa categoria il comportamento cambia in misura significativa."
      },
      {
        "type": "paragraph",
        "text": "Una buona domanda è se desideri davvero conservare il profilo basso in tutte le situazioni. Se ti piace vederlo quando entri in soggiorno, ma la sera cerchi un appoggio in più, vale la pena provare una terza soluzione. Potresti apprezzare un modello con un cuscino aggiuntivo, oppure una struttura che possa essere regolata quando serve. La possibilità di abbassare l’elemento dopo l’uso è una caratteristica distinta dalla comodità che ti offre quando è alzato: entrambe vanno valutate."
      },
      {
        "type": "heading",
        "text": "Poggiatesta regolabile, removibile o schienale fisso: cosa cambia"
      },
      {
        "type": "paragraph",
        "text": "Uno schienale fisso ha una geometria definita: ti siedi e trovi la stessa forma senza dover cambiare configurazione. Il punto forte è la continuità del profilo, particolarmente gradita quando tutti i posti vengono utilizzati con modalità simili. Un poggiatesta regolabile può invece permettere di modificare la parte superiore del divano, se la sua specifica costruzione lo consente. Non sempre un movimento di inclinazione modifica anche l’altezza utile: chiedi quale regolazione sia effettivamente disponibile."
      },
      {
        "type": "paragraph",
        "text": "Esistono anche appoggi accessori che possono essere inseriti o tolti. Sono utili da confrontare con i meccanismi integrati se desideri mantenere il divano nella sua forma base per una parte del tempo. La scheda del SÖRVALLEN a tre posti di IKEA indica, per esempio, che per un sostegno più alto è possibile aggiungere poggiatesta. Il fatto che un produttore preveda un accessorio in una determinata famiglia non significa che si possa aggiungerne uno a un qualsiasi altro modello. Verifica gli elementi compatibili e la stabilità del montaggio con il venditore."
      },
      {
        "type": "paragraph",
        "text": "Nella collezione presentata da BeMade trovi esempi di un'altra impostazione: LEGEND è descritto con poggiatesta reclinabili, mentre GLAMOUR viene presentato con poggiatesta regolabili. Sono caratteristiche indicate nelle rispettive descrizioni, non la conferma che tutte le configurazioni, i posti o gli esemplari attualmente disponibili abbiano le stesse regolazioni. Il confronto in showroom deve partire dalla configurazione che ti interessa: alza l’appoggio, osserva il punto di contatto con la schiena e fai la stessa prova con un modello fisso. Non scegliere il meccanismo soltanto perché appare più ricco di funzioni."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scheda SÖRVALLEN a 3 posti, accessorio poggiatesta (IKEA Italia)",
            "href": "https://www.ikea.com/it/it/p/soervallen-divano-a-3-posti-viarp-beige-marrone-s59419411/"
          },
          {
            "label": "Collezione BeMade",
            "href": "/#collezione"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Come fare una prova di seduta che distingua schiena, spalle e testa"
      },
      {
        "type": "paragraph",
        "text": "Per un confronto utile non serve misurare il corpo con formule complicate. Inizia dalla posizione che assumi abitualmente, evitando di irrigidirti per sembrare perfettamente composto davanti al venditore. Prova a stare seduto con la schiena sostenuta, gli occhi rivolti verso un punto comodo e le spalle rilassate. Nota se cerchi di sollevare la testa, se preferisci lasciarla appoggiata o se ti viene spontaneo inclinarti diversamente. Descrivi l’esperienza con questi dettagli, anziché limitarti a dire che un modello è morbido o duro."
      },
      {
        "type": "paragraph",
        "text": "Ripeti la prova su due modelli simili per caratteristiche generali, ma con profili differenti. Se stai usando un cuscino lombare oppure un cuscino decorativo, prova anche senza, per capire quale parte del sostegno è propria dello schienale e quale dipende dall'accessorio. Poi riprendi la tua posizione normale. Devi poter scegliere una configurazione che ti piaccia davvero: eliminare un cuscino soltanto per semplificare il confronto sarebbe poco sensato se a casa intendi utilizzarlo ogni giorno."
      },
      {
        "type": "paragraph",
        "text": "Per la televisione immagina la sua posizione rispetto alla seduta. Se per guardarla preferisci mantenere la testa non appoggiata, non obbligarti a cercare un contatto con il poggiatesta. Se invece vuoi poter appoggiare la nuca, verifica il sostegno proprio nel momento in cui guardi verso il punto immaginato. Per leggere, prova il gesto che faresti con un libro o una rivista in mano. Il divano deve essere giudicato nelle modalità d’uso che hai in mente, non dalla sola posa più fotogenica."
      },
      {
        "type": "paragraph",
        "text": "Infine, resta qualche minuto nella posizione che preferisci, se il punto vendita lo consente. Cambia posizione spontaneamente prima di passare al prossimo modello. È possibile che la forma inizialmente più soffice ti piaccia meno dopo un po’, o che un cuscino apparentemente rigido abbia il sostegno che cerchi. La prova non è una valutazione sanitaria e non identifica il divano adatto a particolari condizioni fisiche: serve a riconoscere una preferenza personale di comfort e a riportarla in modo comprensibile nella scelta."
      },
      {
        "type": "heading",
        "text": "Due persone, due stature: la stessa altezza può avere risultati diversi"
      },
      {
        "type": "paragraph",
        "text": "Immagina una coppia che usa il divano insieme per guardare le serie televisive. La prima persona, seduta nella configurazione di prova, trova che lo schienale raggiunga comodamente le spalle; la seconda, più alta, vorrebbe che un elemento arrivasse un poco più in alto. Con uno schienale fisso potrebbero avere due percezioni diverse sullo stesso divano. Scegliere semplicemente la versione più alta rischierebbe di non risolvere la preferenza di chi cerca un appoggio più contenuto."
      },
      {
        "type": "paragraph",
        "text": "Provate allora una composizione in cui sia possibile distinguere le preferenze dei singoli posti. Non tutti i poggiatesta sono regolabili separatamente: verificate se il movimento riguarda un unico elemento o una parte comune a più sedute. Provate a stare seduti nello stesso momento con le impostazioni che avete scelto, poi scambiatevi i posti. Se, per esempio, la regolazione desiderata esiste soltanto sul modulo laterale, occorre decidere chi si siederà abitualmente lì e se questa scelta rimarrà comoda anche quando avrete ospiti."
      },
      {
        "type": "paragraph",
        "text": "Per prendere nota usate un piccolo foglio: per ogni persona e posto segnate dove termina l’appoggio, quale configurazione avete provato e che cosa vorreste cambiare. Non è necessario attribuire un punteggio numerico al comfort; una frase come «spalle appoggiate, preferisco poter abbassare il poggiatesta» è molto più utile di un generico otto su dieci. Chiedete al consulente di riportare nel preventivo gli elementi esatti che avete provato. Un nome di modello, da solo, non descrive necessariamente la combinazione selezionata."
      },
      {
        "type": "heading",
        "text": "Quando lo schienale cambia anche il profilo del divano nella stanza"
      },
      {
        "type": "paragraph",
        "text": "Uno schienale regolabile non si valuta soltanto mentre è fermo. Alcuni meccanismi hanno bisogno di spazio per passare da una posizione all’altra. Il già citato ESKILSTUNA di IKEA a tre posti, ad esempio, richiede secondo la sua scheda 15 centimetri fra il divano e la parete per il movimento del poggiatesta: è un’indicazione del produttore per quella specifica composizione, non un margine da applicare a tutti i divani. Per un’altra configurazione chiedi quale sia la sporgenza massima durante e dopo la regolazione, sulla base delle istruzioni del modello."
      },
      {
        "type": "paragraph",
        "text": "Se mobili, boiserie o mensole si trovano dietro la zona in cui si muove lo schienale, porta con te uno schema del soggiorno e indica a quale altezza si trovano. Il punto è garantire che la posizione in cui desideri appoggiarti sia effettivamente utilizzabile. Un meccanismo che puoi aprire soltanto quando il divano è spostato dalla parete rischia di restare inutilizzato. In caso di impedimenti verifica prima l’ingombro preciso, oppure confronta una soluzione fissa. Non rinunciare al sostegno desiderato sulla base della sola profondità nominale."
      },
      {
        "type": "heading",
        "text": "Come confrontare le alternative in uno showroom a Meda o Arcore"
      },
      {
        "type": "paragraph",
        "text": "Prima della visita individua due configurazioni che ti incuriosiscono: una con profilo continuo, alto o basso secondo i tuoi gusti, e una con appoggio superiore differente. Porta la misura di un divano che conosci e, se possibile, una foto laterale; indica cosa ti piace e cosa vorresti migliorare, senza presumere che replicare i centimetri garantisca la stessa sensazione. Se desideri misure personalizzate, specifica fin dall’inizio quale componente vuoi modificare e quali altre caratteristiche vorresti conservare."
      },
      {
        "type": "paragraph",
        "text": "Per completare il confronto, puoi partire dalla guida BeMade sulla profondità della seduta: quella misura riguarda la distanza disponibile per sederti e non equivale all’altezza utile dello schienale. Sono due verifiche complementari. Se una composizione è quella che preferisci, chiedi una scheda con misure della versione definitiva, con eventuali accessori, regolazioni previste e condizioni d’ingombro dichiarate. Confronta ciò che hai provato con ciò che stai per ordinare, senza dare per scontato che la resa di un esemplare esposto sia identica a ogni variante del catalogo."
      },
      {
        "type": "paragraph",
        "text": "Negli showroom BeMade di Meda, in Via Marco Polo 37, e Arcore, in Via Felice Matteucci 50, puoi organizzare una visita e partire da questa esigenza precisa: capire in quale posizione desideri appoggiare la schiena e dove vorresti poter appoggiare la testa. Prima di scegliere la data controlla le informazioni della sede; se vuoi confrontare un particolare modello o accessorio, chiedi se è possibile provarlo. La scelta più interessante non è necessariamente il divano con lo schienale più alto, ma quella che ti consente di alternare le posizioni che ami e di ritrovare in soggiorno l’aspetto che avevi immaginato."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Guida BeMade alla profondità della seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          },
          {
            "label": "Showroom BeMade Meda: indirizzo e visita",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade Arcore: indirizzo e visita",
            "href": "/showroom-arcore"
          }
        ]
      }
    ]
  },
  {
    "slug": "divano-piedini-alti-robot-aspirapolvere",
    "title": "Divano con piedini alti: quanto spazio serve per il robot aspirapolvere?",
    "excerpt": "Verifica lo spazio libero sotto il divano, la larghezza fra i sostegni e le misure del robot. Confronta le configurazioni a Meda o Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/divano-piedini-alti-robot-aspirapolvere.webp",
    "imageAlt": "Robot aspirapolvere circolare che si avvicina al vano sotto un divano in tessuto sollevato da terra.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-22",
    "readTime": 10,
    "content": [
      {
        "type": "paragraph",
        "text": "Se vuoi che il robot aspirapolvere pulisca anche sotto il nuovo divano, non chiedere soltanto quanto sono alti i piedini. Devi conoscere l’altezza libera effettiva nel punto più basso della struttura, la larghezza dell’ingresso tra i sostegni e la misura del robot quando lavora. Considera anche il pavimento sul quale entrerà: un tappeto può cambiare il risultato. Con queste informazioni puoi valutare un modello sollevato da terra senza accorgerti, soltanto dopo la consegna, che la macchina si ferma proprio davanti al divano."
      },
      {
        "type": "paragraph",
        "text": "Il vantaggio di lasciare una zona accessibile non è riservare qualche centimetro a un elettrodomestico. È scegliere come pulirai uno dei punti del soggiorno in cui si accumulano polvere e piccoli oggetti. Se invece preferisci un divano con base bassa, puoi comunque decidere in anticipo come raggiungere il pavimento. La scelta giusta dipende dalle tue abitudini, non da una misura identica per tutte le case."
      },
      {
        "type": "heading",
        "text": "Qual è la misura che devi chiedere al rivenditore?"
      },
      {
        "type": "paragraph",
        "text": "L’altezza di un piedino può essere una caratteristica estetica della collezione, misurata sul singolo componente. L’altezza libera che interessa al tuo robot è invece lo spazio verticale fra la superficie sulla quale si muove la macchina e la parte più bassa che incontra sotto il divano. Un telaio, un rinforzo centrale, una traversa o una fascia di rivestimento potrebbero scendere più in basso del punto in cui sono montati i piedini. Due modelli con lo stesso sostegno possono quindi lasciare un vano differente."
      },
      {
        "type": "paragraph",
        "text": "Osserva il modello in showroom da davanti: riesci a vedere il pavimento sotto tutta la seduta oppure soltanto fra i piedini esterni? Se la composizione ha più moduli, guarda come si incontrano. Anche quando il fronte appare completamente libero, al centro potrebbe esserci un elemento di sostegno che divide l’area in due. Non trarre conclusioni dal solo profilo laterale o dalla foto. Chiedi una misura presa sulla versione che stai valutando, distinguendo gli elementi che saranno effettivamente presenti nel tuo ordine."
      },
      {
        "type": "paragraph",
        "text": "La presentazione di Dylan nella collezione BeMade indica piedini cromati da 15 centimetri. È un esempio di caratteristica che vale la pena approfondire nella prova: non equivale a una dichiarazione che qualunque robot passi sotto la composizione, né ad una misura garantita dello spazio libero. Se stai confrontando questo modello con uno più vicino a terra, chiedi di verificare la luce disponibile e la presenza di sostegni intermedi. È la differenza tra leggere una scheda e controllare ciò che serve a casa tua."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Collezione BeMade",
            "href": "/#collezione"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Misura il tuo robot, anche se conosci già il modello"
      },
      {
        "type": "paragraph",
        "text": "Cerca il nome esatto sulla confezione o nell’app dell’apparecchio. Una famiglia di prodotti può comprendere versioni con sensori diversi, e il nome abbreviato che usi in casa potrebbe non identificare quella che possiedi. Nella scheda tecnica cerca l’altezza complessiva del robot; se ci sono torrette o componenti mobili, verifica in quali condizioni la misura dichiarata si applica. Non confonderla con l’altezza della base di ricarica."
      },
      {
        "type": "paragraph",
        "text": "Per esempio, iRobot indica per Roomba j7 dimensioni di 33,8 per 33,9 per 8,7 centimetri. Roborock presenta invece Saros 10 con un profilo di 7,98 centimetri nel contesto del sistema di navigazione con sensore retrattile. Sono due esempi pubblici di apparecchi diversi, non una raccomandazione di acquisto: una sola misura standard per tutti i robot non descriverebbe entrambe le situazioni. Per il tuo modello valgono le istruzioni specifiche e le condizioni previste dal produttore."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Dimensioni dichiarate del Roomba j7",
            "href": "https://www.irobot.it/irobot_roomba/roomba_j7_ottime_condizioni_p_12761RA-814020/"
          },
          {
            "label": "Profilo e sistema retrattile del Saros 10",
            "href": "https://it.roborock.com/pages/roborock-saros-10"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Se non hai ancora acquistato il robot, non scegliere il divano in base a un’altezza approssimativa trovata in una pubblicità. Inizia con due o tre apparecchi che stai davvero considerando e confronta le misure dichiarate, tenendo separata la compatibilità con tappeti, sensori e navigazione. Puoi progettare un vano più generoso, naturalmente, ma anche questo non garantisce il funzionamento di ogni futura macchina. Annota il requisito che vuoi far verificare prima di confermare l’ordine."
      },
      {
        "type": "heading",
        "text": "Fai un rilievo in tre punti sotto la struttura"
      },
      {
        "type": "paragraph",
        "text": "Su un pavimento piano prendi la distanza verticale in prossimità dell’ingresso del vano, poi più all’interno e in corrispondenza del sostegno o del punto più basso visibile. Per un divano angolare ripeti la verifica sulle due parti principali. Non occorre sollevare o smontare nulla: per raggiungere punti poco visibili chiedi al personale di showroom di mostrarti la struttura o il disegno tecnico. Se non riesci a misurare il fondo in sicurezza, lascialo come misura da verificare."
      },
      {
        "type": "paragraph",
        "text": "Il riferimento inferiore deve rappresentare lo stesso piano sul quale corre il robot. Su un pavimento liscio è semplice; con un tappeto il ragionamento cambia. Se il divano poggia a terra e il robot entra passando sopra un tappeto che si trova soltanto nella zona frontale, il suo punto più alto può avvicinarsi alla fascia del divano. Se anche i piedini poggiano sul tappeto, la luce non si ricava sottraendo automaticamente lo spessore da tutte le misure: sostegni e macchina possono affondare in maniera diversa."
      },
      {
        "type": "paragraph",
        "text": "Anche una coperta lasciata cadere sulla seduta, una balza o un cavo possono occupare lo spazio che sulla carta sembrava disponibile. Il cavo di alimentazione di una composizione relax, per esempio, va gestito nel modo previsto dalle istruzioni del modello. Non spostarlo verso i componenti meccanici per fare entrare il robot. Una misura del vano accompagnata da una fotografia del punto che lo restringe aiuta a formulare la domanda giusta, senza modificare il divano."
      },
      {
        "type": "heading",
        "text": "Esempio: 12 centimetri di piedino non sono sempre 12 centimetri liberi"
      },
      {
        "type": "paragraph",
        "text": "Immaginiamo due divani, A e B, con piedini alti 12 centimetri. In A la fascia inferiore lascia 10,5 centimetri nel punto più basso lungo il percorso, ma l’ingresso del robot avviene da un tratto di tappeto che, nell'esempio, alza la sua base di 1 centimetro rispetto al pavimento. Lo spazio verticale riferito a quel piano si riduce a 9,5 centimetri. Con un robot ipotetico alto 9 centimetri rimangono soltanto 5 millimetri di margine geometrico. Questo non è un via libera: mancano ancora la verifica delle condizioni del pavimento e le indicazioni del fabbricante."
      },
      {
        "type": "paragraph",
        "text": "In B, invece, un rinforzo centrale arriva a 8,5 centimetri sopra il pavimento. Anche senza tappeto, l'apparecchio da 9 centimetri non dispone dell'altezza necessaria in quel punto. Potrebbe raggiungere una parte del vano entrando di lato, ma non per questo passare oltre il rinforzo. In entrambi gli esempi i piedini riportati sulla scheda sono alti uguale; il percorso effettivamente utilizzabile, invece, è diverso."
      },
      {
        "type": "paragraph",
        "text": "I valori sono inventati per mostrare il calcolo, non rappresentano le dimensioni di modelli BeMade o un margine minimo consigliato. Una macchina larga 34 centimetri potrebbe inoltre non entrare tra due sostegni distanti 32, anche se l’altezza fosse sufficiente. Prima di scegliere la composizione devi quindi verificare una seconda dimensione: l’apertura orizzontale effettivamente utilizzabile. Un passaggio appena più largo della macchina, senza lo spazio necessario per le manovre previste, non garantisce che l’apparecchio riesca a pulire e a tornare indietro."
      },
      {
        "type": "heading",
        "text": "Considera come dovrà uscire, non soltanto come entra"
      },
      {
        "type": "paragraph",
        "text": "Disegna sul foglio la forma della base del divano come se stessi osservando il soggiorno dall'alto. Segna il fronte aperto, i sostegni, gli eventuali collegamenti tra moduli e i lati accostati alla parete. Immagina di far arrivare il robot dal punto in cui si trova normalmente: potrebbe avere spazio per entrare frontalmente ma non per ruotare vicino a una gamba interna. Un tavolino che viene spostato spesso può cambiare l’accesso anche se non si trova direttamente sotto la seduta."
      },
      {
        "type": "paragraph",
        "text": "Se il divano include una penisola, non dare per scontato che l'intero vano sottostante sia un unico rettangolo. Verifica dove cambiano profondità, sostegni e collegamenti. Per il lato della penisola puoi proseguire con la guida dedicata ai passaggi del soggiorno. In questo caso, però, interessa il tragitto della macchina sotto la struttura, non quello delle persone lungo i braccioli."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Come decidere il lato della penisola senza chiudere il passaggio",
            "href": "/blog/penisola-divano-destra-sinistra-passaggio"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Se riproduci una prova a casa con l'apparecchio che già possiedi, non spingerlo a forza sotto il mobile e non usarlo per verificare un ostacolo troppo basso. Misura prima e segui le modalità di utilizzo indicate dal fabbricante. Anche una macchina con un sensore adatto agli spazi bassi può incontrare una superficie irregolare. Quando una zona non risulta adatta, valuta le funzioni di esclusione previste per quel preciso modello e un metodo diverso per pulirla."
      },
      {
        "type": "heading",
        "text": "Il caso del divano relax o del divano letto"
      },
      {
        "type": "paragraph",
        "text": "Un divano con parti mobili non va valutato come una base fissa. Il vano che vedi a meccanismo chiuso può cambiare quando si estende il poggiapiedi o si apre il letto. La compatibilità con l'aspirapolvere va quindi considerata insieme alle istruzioni e alle prescrizioni di sicurezza del divano e dell'apparecchio. Non azionare il meccanismo mentre il robot, un oggetto, una persona o un animale si trova nella zona interessata dal movimento."
      },
      {
        "type": "paragraph",
        "text": "Chiedi in showroom dove sono collocati i meccanismi e se l'area sottostante deve restare libera durante l'uso. Se vuoi mantenere una pulizia automatica, può essere più sensato evitare quel vano piuttosto che cercare una soluzione al limite delle misure. Non sostituire i piedini di un divano già montato con componenti più alti non approvati: cambieresti la configurazione dei sostegni, l'altezza della seduta e forse il funzionamento delle parti mobili. Per modifiche a un modello esistente occorre una valutazione del produttore o del rivenditore."
      },
      {
        "type": "heading",
        "text": "Non scegliere l’altezza della seduta soltanto per la pulizia"
      },
      {
        "type": "paragraph",
        "text": "Un divano sollevato da terra può dare un'impressione di leggerezza, mentre una base più vicina al pavimento può essere ciò che cerchi per l'estetica del soggiorno. L'altezza dei piedini non va comunque decisa isolatamente rispetto al comfort. Un cambiamento della configurazione può influire sulla posizione della seduta da terra, a seconda di come il produttore ha progettato il modello. Prova a sederti, ad alzarti e ad appoggiare i piedi come faresti a casa."
      },
      {
        "type": "paragraph",
        "text": "Se hai due alternative, una con vano accessibile e l'altra con una seduta che senti più comoda, scrivi accanto a ciascuna come prevedi di pulire. Nel secondo caso puoi chiedere se esiste un'altra modalità di manutenzione compatibile con le istruzioni del produttore. Non è indispensabile che il robot raggiunga ogni centimetro della stanza: conta capire quali zone rimarranno escluse e se per te sono gestibili."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Come provare la profondità della seduta prima di scegliere",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Cosa portare negli showroom di Meda e Arcore"
      },
      {
        "type": "paragraph",
        "text": "Prepara il nome completo del robot, l'altezza e la larghezza riportate nella sua scheda, la foto del pavimento con il tappeto che intendi tenere e un piccolo disegno del lato da cui dovrebbe entrare. Porta anche le misure della stanza. Non serve acquistare un robot nuovo per fare la prova: se lo stai già usando, parti dalle sue caratteristiche e dal comportamento che osservi ogni giorno."
      },
      {
        "type": "paragraph",
        "text": "Durante la visita chiedi al consulente di identificare la configurazione precisa del divano, il punto inferiore più basso misurabile e la disposizione dei supporti. Se stai valutando due rivestimenti o due tipi di piedino, verifica che la misura sia riferita alla variante indicata nel preventivo. Quando un dettaglio non è ancora definito, scrivi «da verificare» accanto alla voce, anziché assumere per buona la misura della composizione esposta."
      },
      {
        "type": "paragraph",
        "text": "Puoi confrontare le soluzioni negli showroom BeMade di Meda e Arcore. L'obiettivo è uscire dalla visita con una decisione sulla seduta e sul modo in cui terrai pulito il soggiorno, non con una promessa generica di compatibilità. Prima dell'ordine chiedi che le caratteristiche rilevanti siano identificate per la configurazione scelta. Se poi cambi tappeto o modello di robot, saprai esattamente quali misure controllare di nuovo."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scopri lo showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Scopri lo showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          }
        ]
      }
    ]
  },
  {
    "slug": "distanza-divano-tavolo-pranzo-passaggio-sedie",
    "title": "Divano dietro al tavolo da pranzo: come misurare il passaggio con le sedie in uso",
    "excerpt": "Quanta distanza lasciare tra il divano e il tavolo? Prova la sedia accostata, occupata ed estratta, poi porta misure e foto a BeMade Meda o Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/distanza-divano-tavolo-pranzo-passaggio-sedie.webp",
    "imageAlt": "Una sedia in legno tirata indietro da un tavolo da pranzo, di fronte al retro di un divano chiaro.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-21",
    "readTime": 10,
    "content": [
      {
        "type": "paragraph",
        "text": "Misura lo spazio tra il bordo del tavolo e il retro del divano con le sedie in uso, non soltanto quando sono tutte accostate. Nello stesso punto, prova la sedia accostata, con una persona seduta e tirata indietro per alzarsi. Verifica poi se l’altra persona riesce a fare il giro che compie davvero, con un piatto in mano o portando qualcosa dalla cucina. È quella prova che ti dice se tenere la disposizione, scegliere un divano meno profondo o spostare il tavolo."
      },
      {
        "type": "paragraph",
        "text": "La domanda riguarda due mobili che spesso vengono scelti separatamente. Il divano si valuta da davanti, per come ci si siede e per la distanza dal televisore. Il tavolo si guarda con le sedie ordinate, magari fotografato senza nessuno intorno. Quando li metti schiena contro schiena nel soggiorno, invece, il retro del divano diventa il limite del posto a tavola. Una pianta senza persone ti dice se i mobili entrano, non se puoi usarli insieme senza chiedere a qualcuno di spostarsi ogni volta."
      },
      {
        "type": "heading",
        "text": "Prima scegli il percorso che deve restare aperto"
      },
      {
        "type": "paragraph",
        "text": "Individua da dove arriva chi apparecchia e quali posti deve raggiungere. Se dal piano cucina si passa sempre dietro le sedie, quella striscia di pavimento fa parte del percorso quotidiano. Se il tavolo si serve comodamente dal lato opposto e dietro il divano si va solo ad aprire una credenza, la stessa strettoia pesa meno. Non cercare di rendere ogni lato uguale per forza: metti spazio dove si ripete il gesto che vuoi rendere comodo."
      },
      {
        "type": "paragraph",
        "text": "Fai anche la prova partendo dalla posizione da cui si gira davvero. A volte due persone riescono a stare una dietro l’altra lungo il tavolo, ma chi porta il piatto non ha spazio per voltarsi all’altezza dell’angolo del divano. Guarda dove cambia direzione il corpo, non solo il segmento tra bordo e schienale. In una stanza irregolare misura più di una sezione, per esempio davanti al centro del tavolo e vicino al suo spigolo. Conserva quella più sfavorevole lungo il tragitto normale, senza fare la media delle due."
      },
      {
        "type": "heading",
        "text": "Segna l’ingombro del divano vero, non quello della seduta"
      },
      {
        "type": "paragraph",
        "text": "Usa il metro sul pavimento per riportare sullo schizzo la distanza tra tavolo e parete opposta, dove andrebbe il divano. Poi segna con il nastro la linea che rappresenta la parte più sporgente del divano verso il tavolo. Non basta la larghezza lungo la parete. Usa la profondità complessiva della configurazione che stai guardando e tieni conto di eventuali elementi che impediscono al mobile di stare nella posizione immaginata. Anche pochi centimetri di distacco, se effettivamente necessari, vanno sottratti allo spazio condiviso."
      },
      {
        "type": "paragraph",
        "text": "Quando il tavolo si trova dietro lo schienale e il divano non è contro una parete, misurare da una parete vicina può essere fuorviante. In quel caso riporta entrambe le sagome sul pavimento e misura direttamente tra bordo e schienale. Se il divano ha una forma curva, traccia il punto più avanzato verso il passaggio, non la linea ideale tra i suoi due estremi. Per rendere utile la prova visiva, puoi mettere una scatola dove il volume dello schienale si avvicinerebbe alla sedia: una linea piatta non fa percepire quanto ci si debba girare o sporgere con le braccia."
      },
      {
        "type": "heading",
        "text": "Prova la stessa sedia in tre posizioni"
      },
      {
        "type": "paragraph",
        "text": "Prendi la sedia che usi, non un modello più sottile scelto per far tornare il disegno. Misura quanto supera il bordo del tavolo lungo il percorso quando è accostata. Poi fai sedere una persona normalmente e ripeti la misura senza chiederle di tenersi più vicina al piano. Infine misura quanto sporge la sedia nel momento in cui chi la usa si prepara ad alzarsi o a sedersi. Se le gambe o i braccioli del tavolo non le permettono di rientrare completamente, il dato della prima prova lo farà già vedere."
      },
      {
        "type": "paragraph",
        "text": "Se in quel passaggio si alternano una sedia semplice, una con braccioli e un seggiolone, ripeti la prova con ciascuno di quelli che usi davvero. Non serve simulare situazioni che non si presentano mai; serve sapere se il progetto funziona anche quando in casa si cena, si fanno i compiti o si apparecchia in fretta. Usa un oggetto leggero e non fragile come prova, per esempio un vassoio vuoto. Se per passare devi chiedere a chi è seduto di spostarsi, annota in quale posizione della sedia succede e con che frequenza ti aspetti che succeda."
      },
      {
        "type": "heading",
        "text": "Un esempio: dieci centimetri cambiano il risultato, non le abitudini"
      },
      {
        "type": "paragraph",
        "text": "Facciamo un esempio ipotetico. Dal bordo del tavolo alla linea massima che puoi occupare con il fronte del divano ci sono 203 cm utili. Hai tracciato quella linea per non invadere il passaggio dall’altro lato. Il primo divano è profondo 98 cm e il secondo 88 cm, senza distacchi aggiuntivi nel caso ipotizzato. Tra tavolo e schienale restano quindi 105 cm con il primo, 115 cm con il secondo. Fin qui entrambi sembrano possibili, ma hai misurato la stanza prima che qualcuno si sieda."
      },
      {
        "type": "paragraph",
        "text": "La sedia scelta sporge 28 cm quando è accostata, 53 cm con una persona seduta e 70 cm quando viene tirata indietro. Con il primo divano rimangono rispettivamente 77, 52 e 35 cm. Con il secondo rimangono 87, 62 e 45 cm. I numeri non sono distanze consigliate: sono il risultato di misure inventate a scopo illustrativo. La scelta dipende dal fatto che il percorso debba funzionare anche mentre ci si alza, o solamente quando le persone sono sedute e il tavolo è già apparecchiato."
      },
      {
        "type": "paragraph",
        "text": "Nell’esempio potresti guadagnare altri 20 cm avvicinando il tavolo al lato opposto, ma li toglieresti proprio da quel lato. Prima di considerare risolto il passaggio, verifica che non si sia spostato il problema davanti a una madia, dietro le sedie opposte o verso il punto da cui arrivano i piatti. Se il tavolo è allungabile, ripeti tutto con la prolunga aperta. Non è detto che sporga verso il divano: anche se si allunga di lato, può spostare lo spigolo nel punto in cui gira chi attraversa la stanza."
      },
      {
        "type": "heading",
        "text": "Quando ha senso tenere il divano e cambiare disposizione"
      },
      {
        "type": "paragraph",
        "text": "Se il posto a tavola sul lato del passaggio è occupato raramente, prova a spostarlo su un’altra estremità prima di cambiare divano. Controlla però che quella sedia abbia spazio per le gambe e che non finisca proprio dietro un’altra persona quando viene tirata indietro. Un posto che entra nel disegno ma non viene mai usato non risolve il problema. Se al contrario il tavolo si serve da entrambi i lati tutti i giorni, riservare più margine al percorso può valere più della simmetria nella stanza."
      },
      {
        "type": "paragraph",
        "text": "Una seconda prova consiste nel girare il tavolo o farlo scorrere lungo la parete. Prendi una foto dalla porta della stanza prima e dopo, poi ripeti lo stesso giro. Può cambiare il punto in cui incontri il divano: non più lungo tutto lo schienale ma soltanto vicino all’angolo. Se l’alternativa è comprare un divano più compatto, confronta anche come ti siedi. La profondità della seduta e la profondità esterna sono misure diverse; scegliere una seduta che non ti piace per recuperare centimetri sul retro sarebbe un compromesso inutile se un altro schienale più sottile ottiene lo stesso risultato."
      },
      {
        "type": "heading",
        "text": "Tavolo rotondo, rettangolare o allungabile: cosa misurare diversamente"
      },
      {
        "type": "paragraph",
        "text": "Con un tavolo rettangolare è facile misurare la distanza a metà lato, ma controlla anche le testate. Una sedia messa di sbieco vicino allo spigolo può entrare nel percorso più di quanto mostri una misura perfettamente perpendicolare al tavolo. Con un tavolo rotondo, prendi la quota vicino alla sedia che finisce effettivamente sul tragitto. Non utilizzare il solo diametro come se descrivesse anche l’ingombro delle persone attorno al tavolo. Se cambi la posizione di un posto, verifica il percorso nella nuova direzione."
      },
      {
        "type": "paragraph",
        "text": "Un tavolo allungabile va provato nelle due configurazioni che userai. In quella di tutti i giorni conta poter passare senza pensarci. In quella per gli ospiti puoi anche accettare un percorso diverso, ma decidi in anticipo quale sia e provalo prima che arrivino. La guida di pianificazione IKEA distingue, a sua volta, lo spazio per estrarre una sedia da quello per passare dietro le persone sedute. Il principio è utile; le misure di un esempio generale non sostituiscono le tue sedie, il tuo tavolo e il percorso effettivo."
      },
      {
        "type": "heading",
        "text": "Tre errori che falsano la prova"
      },
      {
        "type": "paragraph",
        "text": "Il primo è tenere fermo il tavolo ma cambiare la sedia a metà confronto. Registrare 28 cm con la sedia più piccola e 53 cm con quella più grande non racconta il movimento della stessa sedia. Se stai valutando anche di cambiare sedie, fai due colonne complete, una per modello. Così capisci se sono i braccioli a impedire l’accostamento o se il problema resta anche senza braccioli, quando una persona è già seduta."
      },
      {
        "type": "paragraph",
        "text": "Il secondo è iniziare la misura dal piede del tavolo. Il corpo può incontrare prima il bordo del piano, mentre la sedia si ferma contro un traverso sotto il piano. Segna il bordo a terra con il metro tenuto verticale per riferire tutte le prove alla stessa linea. Poi fai una fotografia laterale: serve a spiegare una misura anomala, per esempio una sedia che a tavola resta più fuori perché i braccioli non passano sotto. Non cercare di farla rientrare forzandola solo per ottenere un numero migliore."
      },
      {
        "type": "paragraph",
        "text": "Il terzo è fare la prova senza uno degli oggetti che vive abitualmente in quella zona. Un carrello, un cesto o una sedia alta possono lasciare libero il centro ma chiudere proprio la curva all’estremità. Prima di decidere, rifai il tragitto nella disposizione di un giorno normale. Se il passaggio funziona solo dopo aver spostato tre cose, il progetto non ha risolto il passaggio: ti ha lasciato una piccola operazione da fare ogni volta."
      },
      {
        "type": "heading",
        "text": "Cosa portare in showroom a Meda o Arcore"
      },
      {
        "type": "paragraph",
        "text": "Porta uno schizzo con l’orientamento della stanza, una foto laterale in cui si vedano tavolo e sedia, e i tre ingombri della sedia misurati dal bordo del piano. Aggiungi la distanza disponibile nel punto più stretto e, se il tavolo si allunga, segna dove arriva lo spigolo a prolunga aperta. Scrivi quale passaggio vuoi preservare: per esempio dalla cucina ai due posti lato finestra, non soltanto «lasciare spazio». Quattro quote e una fotografia leggibile sono più utili di una piantina non in scala piena di frecce."
      },
      {
        "type": "paragraph",
        "text": "Negli showroom BeMade di Meda e Arcore puoi usare quelle misure per confrontare due configurazioni, a partire dalla profondità complessiva e da dove finisce davvero lo schienale. Se una soluzione sulla carta lascia lo stesso margine dell’esempio che a casa ti costringeva a girarti di lato, non aspettarti che il risultato cambi solo perché il divano è nuovo. Se invece i percorsi funzionano con le sedie nella posizione abituale, puoi valutare tessuto e comfort senza affrontare di nuovo il problema alla consegna. L’obiettivo non è rispettare un numero astratto: è poter usare tavolo e divano nello stesso momento senza dover continuamente rimettere in ordine la stanza."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade Arcore",
            "href": "/showroom-arcore"
          },
          {
            "label": "Come provare la profondità della seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          },
          {
            "label": "IKEA Italia: guida alla scelta del tavolo da pranzo",
            "href": "https://www.ikea.com/it/it/rooms/dining/how-to/la-tua-guida-alla-scelta-del-tavolo-da-pranzo-perfetto-pxmuEeoQuGpjiwXh0U6yTPxN/"
          }
        ]
      }
    ]
  },
  {
    "slug": "divano-sotto-finestra-anta-tenda-termosifone",
    "title": "Divano sotto la finestra: come misurare anta, tenda e termosifone",
    "excerpt": "Prima di scegliere un divano sotto una finestra, prova apertura e accesso alla maniglia. Misure, esempio e foto da portare negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/divano-sotto-finestra-anta-tenda-termosifone.webp",
    "imageAlt": "Angolo di una finestra socchiusa sopra uno schienale in tessuto, con tenda raccolta di lato.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-20",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "Puoi mettere il divano sotto una finestra se riesci ad aprire l’anta come ti serve, a raggiungere la maniglia e a usare tende e riscaldamento senza spostare il divano ogni volta. Non basta leggere l’altezza del davanzale. Misura il punto più basso dell’anta quando si muove, l’altezza massima del divano con i suoi cuscini e lo spazio che occuperà da quella parete. Una differenza di pochi centimetri sulla carta non è una conferma: dipende anche da dove passa l’anta e da quanto puoi arretrare il mobile."
      },
      {
        "type": "heading",
        "text": "Prima di misurare, decidi come userai la finestra"
      },
      {
        "type": "paragraph",
        "text": "Una finestra che apri completamente tutte le mattine va trattata diversamente da quella che usi spesso a ribalta e spalanchi solo per pulire. Se è una portafinestra, chiediti invece chi la attraversa e che cosa porta in mano. Spalancarla una volta in una stanza vuota non dimostra che passerai comodo quando ci saranno un divano, la tenda montata e qualcuno seduto dal lato più vicino."
      },
      {
        "type": "paragraph",
        "text": "Apri la finestra con il soggiorno nella sua disposizione abituale, per quanto possibile. Guarda dove appoggiano i piedi mentre prendi la maniglia e in quale punto l’anta si avvicina al futuro schienale. Poi osserva il gesto con la tenda sia aperta sia chiusa. Il conflitto può non essere l’urto del serramento: capita che l’anta passi, ma per raggiungere la maniglia si debba ogni volta piegarsi sopra il divano. È una differenza che un disegno in pianta da solo non fa vedere."
      },
      {
        "type": "paragraph",
        "text": "Controlla quale parte si muove davvero. Una finestra a battente che apre all’interno descrive un percorso nel soggiorno; uno scorrevole cambia la posizione dell’anta lungo il telaio e ha bisogno di accesso per comandarlo e per entrare, se è una portafinestra. Anche la posizione del comando dipende dal modello. Alcune finestre da tetto, per esempio, hanno un comando superiore proprio per l’uso in presenza di mobili sottostanti: non è una regola trasferibile alla tua finestra. Per acquistare il divano conta la prova sul serramento che hai, non la scelta di un nome per il tipo di apertura."
      },
      {
        "type": "heading",
        "text": "Le misure si prendono rispetto alla stessa parete"
      },
      {
        "type": "paragraph",
        "text": "Comincia dal pavimento finito e misura l’altezza della parte di anta che potrebbe incontrare il divano, non solo il bordo della mensola sotto il vetro. Segna il punto in una fotografia laterale tenendo la finestra nella posizione che usi. Se un elemento sporge più degli altri, misura anche la sua posizione rispetto al muro. Bastano due viste: una frontale per capire a quale lato appartiene l’anta e una laterale per leggere dove si sviluppa il movimento."
      },
      {
        "type": "paragraph",
        "text": "Poi fissa la posizione reale del retro del divano. Il battiscopa, la piega di una tenda e la sporgenza di un radiatore possono impedirti di accostarlo come nello schizzo iniziale. Per la pianta, annota dal muro sia la linea del retro sia quella del fronte: la distanza tra le due è la profondità complessiva, non la profondità della seduta. Se il divano arretra o avanza di dieci centimetri, si spostano entrambe le linee. Recuperare un’apertura può quindi voler dire perdere spazio proprio dalla parte del tavolino o del passaggio."
      },
      {
        "type": "paragraph",
        "text": "In negozio fai mettere per iscritto l’altezza massima della configurazione che hai provato. Un cuscino mobile sopra lo schienale, oppure un poggiatesta quando è alzato, cambiano il risultato rispetto alla sola struttura. Non escluderli perché sono accessori: se pensi di tenerli durante l’uso normale, vanno misurati nella posizione normale. Per distinguere l’ingombro esterno dalla sensazione quando ti siedi, puoi usare anche la guida BeMade sulla profondità della seduta indicata in fondo."
      },
      {
        "type": "heading",
        "text": "Due divani simili, una finestra che funziona in un solo caso"
      },
      {
        "type": "paragraph",
        "text": "Immagina un soggiorno in cui il punto basso dell’anta in movimento è a 92 cm dal pavimento, nella zona che coincide con lo schienale. Il primo divano arriva a 87 cm anche con i cuscini d’uso disposti normalmente: in quella posizione rimangono 5 cm nominali. Il secondo misura 88 cm con la struttura, ma 96 con il cuscino alto. Se occupa la stessa zona, arriva 4 cm sopra il bordo dell’anta. Nell’esempio il primo merita una prova, il secondo è da ripensare: il dato delle sole strutture li faceva sembrare quasi equivalenti."
      },
      {
        "type": "paragraph",
        "text": "Ora immagina di far avanzare entrambi per tenere libera la zona dell’anta. Il fronte del divano si avvicina di altrettanto al resto della stanza. Nel caso ipotetico in cui prima rimanessero 74 cm tra divano e bordo del tavolino, avanzare di 12 cm ne lascerebbe 62. Non sono misure consigliate né minimi universali: sono un modo per vedere il prezzo spaziale di una scelta e provarlo con il percorso che usi davvero. Prova a passare lì come fai a casa, non soltanto guardando il numero."
      },
      {
        "type": "paragraph",
        "text": "Se l’anta non passa affatto sopra il volume del divano, confrontare quelle due altezze potrebbe non servire. Il rilievo va letto tutto insieme. Uno schienale più basso non risolve nemmeno una tenda che deve scorrere in una zona ormai occupata, o una maniglia che puoi raggiungere solo dal lato dove vorresti mettere la penisola. Separare i problemi ti evita di rinunciare al comfort per risolvere un ostacolo che si trova in un altro punto."
      },
      {
        "type": "heading",
        "text": "Tenda, termosifone e manutenzione: tre prove prima della scelta"
      },
      {
        "type": "paragraph",
        "text": "Tira tutta la tenda verso il lato in cui resta raccolta. Una tenda aperta non scompare: il tessuto occupa spazio, soprattutto se è lungo o foderato. Poi richiudila e guarda se può restare distesa senza impigliarsi dietro bracciolo o cuscino. Se sopra il termosifone hai una tenda corta, misurala comunque nella posizione che raggiunge a finestra aperta. Evita di contare sul fatto che ogni volta potrai infilarla dietro il divano: se la soluzione richiede quel gesto quotidianamente, il tessuto non è realmente libero."
      },
      {
        "type": "paragraph",
        "text": "Se sotto la finestra c’è un radiatore, non trasformare la distanza dall’anta nella distanza consigliata dall’impianto. ENEA invita a evitare mobili e tendaggi che ostacolano la diffusione del calore davanti ai radiatori. Per un apparecchio specifico valgono le indicazioni del produttore e, in caso di dubbio, il parere dell’installatore: non c’è qui un numero uguale per tutti. Verifica inoltre che la manopola o il comando restino raggiungibili. Se non riesci a tenere libero il radiatore nella posizione progettata, valuta un’altra parete o un diverso orientamento del divano prima di ordinare."
      },
      {
        "type": "paragraph",
        "text": "Infine pensa alla pulizia. Riesci a lavare il vetro come lo fai adesso? Puoi accedere al davanzale senza salire sull’imbottito? Se l’unica difficoltà emerge quando togli la tenda per lavarla, puoi giudicare quel gesto con calma. Se invece apri ogni mattina e già nella prova devi allungarti in una posizione scomoda, il compromesso riguarda ogni giorno di utilizzo. Due fotografie fatte nella normale posizione di apertura aiutano più di una foto ravvicinata della sola maniglia."
      },
      {
        "type": "heading",
        "text": "Quando vicino alla finestra c’è anche l’uscita sul balcone"
      },
      {
        "type": "paragraph",
        "text": "Traccia il percorso tra il lato da cui arrivi e la portafinestra. Un divano angolare può lasciare parecchio vuoto di fronte all’anta ma mettere il bracciolo proprio nel punto da cui ci si avvicina. Se dall’uscita porti un vassoio o sposti una sedia da esterno, simula il giro con l’anta nella posizione d’uso e con la tenda raccolta. Lascia libero il passaggio effettivo: non serve disegnare una linea ideale che attraversa la zona dei cuscini."
      },
      {
        "type": "paragraph",
        "text": "Con due configurazioni quasi uguali, verifica quale lato lascia libero il comando e permette di avvicinarsi alla porta. Non chiedere soltanto «destra o sinistra» senza specificare da dove guardi il divano. Fotografa una freccia sullo schizzo o segnala «lato portafinestra». La guida al lato della penisola aiuta a confrontare lo sviluppo in pianta, mentre qui l’ostacolo da verificare è il gesto di raggiungere, aprire e attraversare il serramento."
      },
      {
        "type": "paragraph",
        "text": "Non assumere che la stessa prova valga per ogni anta di un serramento a più parti. Quella che apri per arieggiare può essere diversa da quella che serve per il passaggio normale. Se il radiatore, la tenda o un nuovo serramento verranno montati dopo, chiedi il disegno con le quote finite e annota sul foglio ciò che è ancora provvisorio. Trattare una misura prevista come già verificata è più rischioso che lasciare chiaramente una domanda aperta."
      },
      {
        "type": "heading",
        "text": "Un sopralluogo domestico in due altezze"
      },
      {
        "type": "paragraph",
        "text": "Se stai ancora scegliendo il divano, ripeti la prova con due sagome leggere anziché una sola. Per ciascuna, segna l’altezza in posizione normale e poi l’ingombro più alto che vuoi poter usare. La seconda misura serve solo se quell’opzione ti interessa davvero. Non farti guidare da una regola astratta su quale schienale sia migliore: il confronto è fra due configurazioni misurate nello stesso soggiorno. Se la prima lascia libero il battente ma la seconda rende più comoda la seduta, verifica se puoi spostare soltanto la parte alta dalla zona dell’anta anziché abbassare tutto il divano."
      },
      {
        "type": "paragraph",
        "text": "Accanto al disegno scrivi l’esito di ciascuna prova: «apre e raggiungo la maniglia», «apre ma non arrivo alla maniglia» oppure «l’anta incontra la sagoma». Sono tre risultati diversi. Per il secondo può servire un accesso laterale; per il terzo serve cambiare posizione, altezza o configurazione e verificare di nuovo. Se il rilievo è incerto, non scegliere con il valore più favorevole: porta il dubbio insieme alle foto, così la configurazione vista in negozio si può verificare con lo stesso riferimento."
      },
      {
        "type": "heading",
        "text": "Cosa portare negli showroom di Meda e Arcore"
      },
      {
        "type": "paragraph",
        "text": "Porta tre foto: finestra chiusa dal centro della stanza, anta aperta vista di lato, angolo della tenda o del radiatore se è rilevante. Aggiungi un foglio con l’altezza utile nella vera zona di incrocio, la linea del retro, quella del fronte e il punto più stretto del percorso. Segna se l’anta che hai provato serve a ventilare o a passare. Nelle immagini evita dettagli personali e, se possibile, indica il verso di apertura senza bisogno di mostrare l’esterno di casa."
      },
      {
        "type": "paragraph",
        "text": "In uno showroom BeMade a Meda o Arcore, in Brianza, parti dal problema anziché dalla larghezza totale del modello. Una domanda spendibile è: «Quanto misura qui, con questi cuscini e con il poggiatesta alzato, e quale parte resta più sporgente?». Se stai confrontando due composizioni, usa le stesse condizioni di misura per entrambe. Chiedi di poter fare anche la prova di seduta: abbassare lo schienale solo per far passare l’anta non è una buona scelta se poi non ti sostiene come desideri."
      },
      {
        "type": "paragraph",
        "text": "Se una misura è al limite, riportala a casa prima di chiudere l’ordine. Delimita il fronte sul pavimento con nastro rimovibile dove è adatto alla finitura e usa un oggetto leggero e stabile per rappresentare l’altezza; non forzare l’anta contro un ostacolo e non spostare apparecchi per fare la prova. La scelta è pronta quando puoi spiegare con un gesto semplice come aprirai la finestra e da quale lato passerai, non solo quando la larghezza scritta sul preventivo è inferiore a quella della parete."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade a Meda: indirizzo e prenotazione",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade ad Arcore: indirizzo e prenotazione",
            "href": "/showroom-arcore"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Altre verifiche per il soggiorno"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Come provare la profondità della seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          },
          {
            "label": "Come scegliere il lato della penisola",
            "href": "/blog/penisola-divano-destra-sinistra-passaggio"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Fonti per le verifiche di finestra e riscaldamento"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "ENEA: indicazioni su arredi e tende davanti ai radiatori, punto 6",
            "href": "https://www.media.enea.it/comunicati-e-news/archivio-anni/anno-2021/energia-riscaldamenti-10-consigli-per-risparmiare-e-tutelare-l-ambiente.html"
          },
          {
            "label": "VELUX: esempio di apertura a bilico con comando superiore",
            "href": "https://www.velux.it/prodotti/finestre-per-tetti-falda/finestra-per-tetti-singola/finestra-per-tetti-standard"
          }
        ]
      }
    ]
  },
  {
    "slug": "rifoderare-divano-o-comprare-nuovo",
    "title": "Rifoderare il divano o comprarlo nuovo? Come confrontare due preventivi",
    "excerpt": "Quando vale la pena rifoderare il divano? Confronta tessuto, cuscini, trasporto e ritiro con un esempio di preventivo e una scheda da portare in showroom.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/rifoderare-divano-o-comprare-nuovo.webp",
    "imageAlt": "Bordo di un cuscino con cucitura aperta e due campioni di tessuto, uno chiaro e uno verde.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-19",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "Rifoderare il divano ha senso quando ti piace ancora come ci stai seduto, l’ingombro è giusto e vuoi cambiare soprattutto il tessuto. Se invece cerchi una seduta meno profonda, più posti o un divano che entri in una stanza diversa, vale la pena provare anche il nuovo. Per capire quale opzione costa meno, confronta due importi scritti con lo stesso grado di dettaglio: rivestimento, eventuali cuscini, trasporto, consegna e ritiro. Una voce non indicata non vale zero."
      },
      {
        "type": "heading",
        "text": "Prima del prezzo: cosa vuoi cambiare davvero?"
      },
      {
        "type": "paragraph",
        "text": "Osserva il divano che hai quando lo usi normalmente, non soltanto guardandolo da lontano. Ti dà fastidio il tessuto che si è scolorito vicino alla finestra, oppure dopo venti minuti cerchi un cuscino dietro la schiena? Quando ti alzi dal posto che usi di più, la seduta torna come le altre oppure resta molto più bassa? Sono domande utili da portare a chi deve valutare l’intervento. Non bastano per stabilire che cosa c’è da riparare, ma aiutano a non chiedere soltanto una sostituzione del tessuto quando il fastidio nasce altrove."
      },
      {
        "type": "paragraph",
        "text": "Tieni una breve nota con una cosa che vuoi conservare e una da correggere. «Voglio mantenere i due posti compatti, ma questa parte del bracciolo è molto consumata» è una richiesta diversa da «Voglio che mia madre riesca a sedersi senza sprofondare». Nel primo caso chiedi se il lavoro interessa il solo bracciolo o un insieme più ampio di parti visibili. Nel secondo chiedi a chi valuta il vecchio divano se il comfort può cambiare e che cosa comporta. Provando il nuovo, verifica la stessa azione, sederti e alzarti, non soltanto la gradevolezza del tessuto."
      },
      {
        "type": "paragraph",
        "text": "Una seduta che usi ogni giorno può aver preso la tua forma senza essere diventata inutilizzabile. All’opposto puoi voler conservare un mobile per come si inserisce tra una finestra e un termosifone, anche se rifarlo non è l’opzione più economica. Quel valore fa parte della decisione e non si ricava dal preventivo. Il confronto serve proprio a separare ciò che paghi da ciò che vuoi tenere. Non dare per scontato che acquistare un divano nuovo risolva qualcosa che non hai mai chiesto al venditore di verificare."
      },
      {
        "type": "heading",
        "text": "Fodera nuova, tappezzeria e imbottitura non sono la stessa voce"
      },
      {
        "type": "paragraph",
        "text": "Se il divano è sfoderabile e puoi identificare il modello e la configurazione, cerca prima se esiste una fodera compatibile. Per esempio, la scheda IKEA della fodera EKTORP a tre posti riguarda un articolo venduto separatamente dal divano. È un esempio di ricambio specifico, non una conferma che la fodera vada bene su altri modelli o su ogni versione della stessa famiglia. Prima di acquistare un ricambio, confronta modello, versione e pezzi inclusi con quello che hai a casa."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scheda IKEA della fodera EKTORP a tre posti",
            "href": "https://www.ikea.com/it/it/p/ektorp-fodera-per-divano-a-3-posti-hakebo-grigio-scuro-20565205/"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Con un nuovo rivestimento realizzato per il tuo divano, chiedi invece quali superfici copre il preventivo. C’è tutto lo schienale, anche se oggi è contro il muro? Sono compresi i cuscini decorativi, i braccioli o il rivestimento della penisola? Se pensi di spostare il divano al centro del soggiorno, il retro è un dato utile, non una finitura nascosta. Conserva il riferimento del tessuto e di eventuali parti con colore differente: se cambi il campione dopo il primo preventivo, chiedi un totale aggiornato per quell’abbinamento preciso."
      },
      {
        "type": "paragraph",
        "text": "Non usare «cuscini inclusi» come sinonimo di «rifatta l’imbottitura». Potrebbe indicare che si ricuciono le fodere dei cuscini lasciando com’è ciò che sta dentro. Per confrontare le opzioni, chiedi una riga per rivestimento, una per ciò che è previsto all’interno della seduta e una per l’eventuale intervento sulla struttura. Se alcune condizioni si vedranno solo con una valutazione più approfondita, distingui il totale confermato dall’importo che dipende dall’esito. È più utile una voce condizionata scritta chiaramente di una cifra unica che sembri definitiva."
      },
      {
        "type": "paragraph",
        "text": "C’è un altro confronto facile da fare prima di scegliere: appoggia i campioni nello stesso punto della stanza, senza tenerli tutti in mano sotto la luce del negozio. Vedi una trama più scura di lato? Il pelo del campione cambia tono quando lo giri? Una pezza piccola non fa vedere una cucitura lunga tra bracciolo e seduta. Se ti interessa mantenere a vista il profilo che hai ora, chiedi che venga descritto insieme al tessuto. Rifare un bordo pronunciato e fare una finitura liscia non sono lo stesso lavoro, e non danno lo stesso risultato anche scegliendo un campione simile."
      },
      {
        "type": "paragraph",
        "text": "Quando non ti è chiaro se l’usura sia superficiale, indica il punto preciso e il momento in cui compare il fastidio. «Il tessuto è lucido sul bordo» e «la seduta cede solo quando mi sposto verso il bracciolo» sono informazioni più utili di «è vecchio». Prima di confermare una cifra, chiedi chi farà la verifica, cosa può stabilire prima del ritiro e come ti verrà sottoposta una variazione. Così un eventuale controllo successivo diventa una decisione nuova, non una spesa già data per scontata."
      },
      {
        "type": "heading",
        "text": "Metti trasporto, consegna e ritiro nella colonna giusta"
      },
      {
        "type": "paragraph",
        "text": "Per l’intervento sul vecchio divano, stabilisci se deve uscire di casa o se una parte del lavoro può essere valutata senza spostarlo. Se esce, chiedi che il preventivo distingua andata e ritorno, e spieghi che cosa succede se serve movimentare elementi separati. La differenza fra un salotto al piano terra e un pianerottolo stretto al terzo piano non va risolta con una stima letta online: segnala le condizioni di accesso e fai scrivere quale servizio vale per quell’indirizzo."
      },
      {
        "type": "paragraph",
        "text": "Per il nuovo divano, «consegna compresa» può essere una riga chiara oppure lasciare aperto un punto: dove sarà depositato, se è previsto il posizionamento e che cosa accade al divano da sostituire. La pagina BeMade per Milano indica che il ritiro del vecchio si concorda con l’ordine. Non contarlo quindi automaticamente come incluso o gratuito. Se invece hai già deciso dove spostare il vecchio divano e non chiederai il ritiro, scrivi «non richiesto» nella tua scheda: è un motivo concreto per separare quella voce, non un’ipotesi sul prezzo del servizio."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Pagina BeMade per Milano",
            "href": "/divani-su-misura/milano"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Misura il percorso una sola volta e usa gli stessi dati con entrambi gli interlocutori. Porta la larghezza utile della porta con il battente aperto, la misura dell’accesso all’ascensore e una foto di eventuali svolte strette. Non sono un’autorizzazione alla consegna: permettono di dire cosa è già noto e cosa va ancora verificato. La guida alle misure per la consegna spiega come raccogliere i dati da comunicare prima di ordinare o programmare il ritiro."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Guida alle misure per la consegna",
            "href": "/blog/misurare-passaggio-divano-consegna"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Esempio: quando una voce da chiarire cambia la scelta"
      },
      {
        "type": "paragraph",
        "text": "Prendiamo due preventivi inventati, senza prezzi reali né indicazioni di listino. L’offerta A prevede 850 euro per rifoderare e 120 euro per il trasporto di andata e ritorno: 970 euro di voci confermate, con i cuscini ancora da chiarire. L’offerta B è di 1.160 euro per un divano nuovo consegnato, con il ritiro del vecchio ancora da definire. Entrambe indicano l’IVA compresa. Sulla carta c’è uno scarto di 190 euro, ma è la differenza tra le sole voci confermate: non è ancora il risparmio che porterai a casa."
      },
      {
        "type": "paragraph",
        "text": "Se entrambe le alternative rispondono alla tua esigenza e la questione del ritiro è risolta a costo zero, il conto si può chiudere. In questo scenario ipotetico, con un intervento sui cuscini confermato a 150 euro, A arriva a 1.120 euro e resta sotto B di 40 euro. Se quell’intervento costa invece 220 euro, A arriva a 1.190 euro, quindi 30 euro in più di B. Il margine di 190 euro coincide con la soglia per i cuscini solo a queste condizioni. Se anche il ritiro del vecchio aggiunge un costo a B, quel margine va calcolato di nuovo."
      },
      {
        "type": "paragraph",
        "text": "Questi numeri non dicono che cosa sia più comodo. Se il nuovo che hai provato ti costringe a stare con i piedi sospesi oppure il vecchio tiene esattamente il punto del soggiorno che vuoi lasciare libero, è ragionevole non decidere per uno scarto di qualche decina di euro. Se invece il comfort del vecchio non si può correggere con il lavoro proposto, il confronto corretto non è «tessuto nuovo contro divano nuovo»: è scegliere se il lavoro A risolve il motivo per cui stai spendendo."
      },
      {
        "type": "heading",
        "text": "Se provi il nuovo, cerca una differenza che riesci a descrivere"
      },
      {
        "type": "paragraph",
        "text": "In showroom non serve provare dieci modelli in fretta. Prova prima una seduta vicina alla tua, poi una che cambi il punto che non funziona: profondità, altezza da terra o sostegno quando ti metti di lato. Rimani seduto come fai a casa, verifica dove appoggiano le ginocchia e prova ad alzarti. Una schiena che resta appoggiata senza un cuscino aggiunto è un dettaglio concreto da segnare. La guida alla profondità della seduta contiene una prova semplice da ripetere su due modelli diversi."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Guida alla profondità della seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Confronta anche i tempi dall’inizio alla fine, non soltanto i giorni di lavorazione. Per il vecchio chiedi quando può essere ritirato e quando presumibilmente torna utilizzabile. Per il nuovo chiedi quale informazione manca per darti una data e come concordare consegna e ritiro, se necessari. Il tempo passato senza divano è diverso dal tempo prima dell’arrivo di un nuovo modello, se puoi continuare a usare il vecchio nel frattempo. Scrivi la prima data stimata e da che cosa dipende, senza trasformarla in un impegno se non è stata confermata."
      },
      {
        "type": "heading",
        "text": "Porta il preventivo che hai già"
      },
      {
        "type": "paragraph",
        "text": "Cosa cambia? Cerchia tessuto, seduta, imbottiture e telaio. Chiedi che ogni voce dica se resta com’è, viene valutata o è inclusa nel lavoro. Aggiungi una foto del punto consumato e una di tutto il divano: la prima spiega il difetto, la seconda aiuta a capire la composizione."
      },
      {
        "type": "paragraph",
        "text": "Quanto paghi in tutto? Controlla se l’IVA è esplicitata e quali voci di trasporto, consegna, montaggio e ritiro servono nel tuo caso. Segna «da chiarire» dove non hai una risposta. Se una voce non ti serve, scrivilo: domani potrai ricostruire il confronto senza chiederti perché avevi scritto zero."
      },
      {
        "type": "paragraph",
        "text": "Quando lo usi di nuovo? Annota cosa deve essere confermato prima di fissare la data. Se per te c’è un giorno importante, dillo prima del preventivo definitivo. Non ordinare solo per fare prima: verifica il passaggio che potrebbe allungare i tempi, come una scelta di rivestimento non ancora confermata o una consegna da coordinare."
      },
      {
        "type": "paragraph",
        "text": "Se vuoi mettere a confronto una seduta nuova con quella di casa, puoi portare misure, una foto e il preventivo che hai già allo showroom BeMade di Meda, in Via Marco Polo 37, oppure allo showroom BeMade di Arcore, in Via Felice Matteucci 50. Non serve avere già deciso: l’obiettivo della prova è uscire sapendo quale differenza hai sentito e quali voci mancano, così puoi confrontare le due scelte senza guardare solo il prezzo."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          }
        ]
      }
    ]
  },
  {
    "slug": "penisola-divano-destra-sinistra-passaggio",
    "title": "Penisola del divano a destra o a sinistra? Prima misura il passaggio",
    "excerpt": "Confronta le due configurazioni della chaise longue, misura il passaggio con porte e sedie in uso e porta la pianta negli showroom BeMade di Meda o Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/penisola-divano-destra-sinistra-passaggio.webp",
    "imageAlt": "Divano con chaise longue a sinistra e passaggio libero a destra verso una portafinestra.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-18",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "La penisola va sul lato che lascia libero il percorso che usi di più: ingresso, balcone o tavolo. Per capire quale sia, disegna le due configurazioni in pianta, misura il punto più stretto di ciascuna con porte e sedie in uso e porta in showroom la versione che funziona. Prima di ordinare, chiedi che la posizione del modulo sia indicata sul disegno allegato al preventivo. Dire soltanto «la voglio a destra» non basta: la tua destra mentre guardi il divano è la sinistra di chi ci si siede."
      },
      {
        "type": "paragraph",
        "text": "Questa scelta riguarda il soggiorno quando il divano è già montato. È diversa dal controllare se i colli passeranno per l’ascensore, così come è diversa dal provare quanto ti sostiene una seduta. Una penisola può essere comoda e passare benissimo dalla porta d’ingresso; se ogni sera devi girarle intorno per chiudere la portafinestra, però, la configurazione merita un secondo sguardo. Per la prova non serve una pianta professionale: bastano un foglio, un metro e un riferimento che tutti riconoscano."
      },
      {
        "type": "heading",
        "text": "Fissa un punto di vista prima di parlare di destra e sinistra"
      },
      {
        "type": "paragraph",
        "text": "Sul foglio scrivi in alto «parete dietro lo schienale» e disegna una freccia con scritto «guardo il divano da davanti». Indica con il nome gli elementi che non si possono invertire, per esempio la porta del balcone, la cucina e l’ingresso. Quando confronti il foglio a casa con la scheda vista a Meda o ad Arcore, puoi dire «penisola verso la parete piena, non verso il balcone» e indicare il punto. Così la descrizione resta comprensibile anche se il disegno viene stampato con un’altra rotazione."
      },
      {
        "type": "paragraph",
        "text": "Chiedi al consulente da quale punto di vista legge i nomi dei moduli. La descrizione di un elemento con un bracciolo può riferirsi al lato del suo bracciolo, non al verso dell’intera composizione. Anche una fotografia frontale può essere ritagliata, ambientata in una stanza diversa o mostrare una versione speculare. Usa la foto per parlare di stile e il disegno quotato per identificare l’ordine. Se codice, disegno e descrizione non tornano, la cosa utile è farli allineare, non scegliere quale dei tre sembri più convincente."
      },
      {
        "type": "paragraph",
        "text": "Le schede ufficiali BeMade di Denver e Legend mostrano varianti della composizione, comprese opzioni con penisola. Sono due esempi di famiglie da cui partire per chiedere il disegno della versione precisa; non dicono da sole che ogni pezzo si possa invertire una volta montato. Esistono divani per cui il produttore dichiara espressamente la possibilità di spostare la chaise longue da un lato all’altro. Quella dichiarazione vale per la configurazione indicata: non la si può estendere a un modello fisso o a un modulo con bracciolo diverso."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Configurazioni Denver",
            "href": "https://www.bemade.it/divano-denver"
          },
          {
            "label": "Configurazioni Legend",
            "href": "https://www.bemade.it/divano-legend"
          },
          {
            "label": "Esempio di chaise longue dichiarata reversibile nella scheda del produttore",
            "href": "https://www.ikea.com/it/it/p/holmsund-chaise-longue-divano-letto-angolare-50315696/"
          }
        ]
      },
      {
        "type": "heading",
        "text": "Segna i percorsi prima di disegnare il divano"
      },
      {
        "type": "paragraph",
        "text": "Prendi nota di come entri nella stanza, del percorso per uscire sul balcone e del tragitto tra cucina e tavolo. Segna il più usato e indica dove si svolta, non soltanto dove si cammina dritto. Portare due piatti al tavolo, far entrare una persona con una borsa o aprire una tenda sono prove diverse dal mettersi in piedi tra due mobili. Se percorri la stanza di rado in un punto, ha senso lasciargli meno spazio che al tratto che attraversi più volte al giorno."
      },
      {
        "type": "paragraph",
        "text": "Quando misuri, separa ciò che sta fermo da ciò che si muove. Un mobile basso è fisso; una sedia cambia posizione quando ti siedi o la sposti per alzarti. Un’anta battente disegna una curva che l’ingombro chiuso non racconta; una portafinestra scorrevole non ha la stessa curva, ma richiede comunque accesso alla maniglia e spazio per arrivare al varco. Se la porta apre in un altro locale, non disegnare un ingombro che non entra in soggiorno. Includi invece eventuali maniglie sporgenti lungo il percorso reale."
      },
      {
        "type": "paragraph",
        "text": "Misura la distanza utile fra i bordi che si fronteggiano nel punto critico, non tra le mezzerie dei mobili. Sulla carta una parete può lasciarti molto spazio; vicino al bracciolo, il percorso può stringersi perché davanti c’è il tavolo o perché devi cambiare direzione. Disegna anche il bordo della penisola arrotondato o sporgente se la scheda lo distingue. Una quota rilevata nel punto largo non risponde a quanto spazio rimane dove il passaggio si stringe."
      },
      {
        "type": "heading",
        "text": "Confronta due sagome senza cambiare tutta la stanza"
      },
      {
        "type": "paragraph",
        "text": "Per la prima prova lascia lo schienale e il tavolo nella stessa posizione. Riporta a terra con nastro rimovibile la larghezza totale del divano, la profondità del tratto normale e la proiezione della penisola rispetto allo stesso schienale. Fai il giro della sagoma come se dovessi andare alla porta. Poi sposta soltanto il tratto lungo da un lato all’altro mantenendo il resto uguale. Se cambi anche il tavolo e il punto di partenza, non saprai più quale cambiamento ha liberato il passaggio."
      },
      {
        "type": "paragraph",
        "text": "Per un confronto ancora più chiaro, segna con due colori le alternative e prova prima un percorso per entrambe. Inizia con la sedia accostata, poi mettila nella posizione in cui la usi davvero; fai lo stesso con la porta. Se in una configurazione devi rimettere ogni volta le sedie sotto il tavolo soltanto per attraversare la stanza, annotalo. Non è un errore se la famiglia sceglie consapevolmente questo compromesso, mentre è una sorpresa poco piacevole se lo scopre dopo la consegna."
      },
      {
        "type": "paragraph",
        "text": "Ripeti il test con le persone che useranno la stanza. Chi arriva dal corridoio potrebbe percepire l’angolo del divano prima di chi parte dalla cucina; una seduta che lascia spazio per camminare può rendere scomodo appoggiare una borsa o spostare una sedia. Non fissare un numero minimo uguale per tutti su un articolo di arredamento. Se ci sono esigenze di mobilità o di accessibilità, misura i percorsi con l’ausilio usato e fai verificare i requisiti applicabili da un tecnico; il test domestico non certifica l’accessibilità."
      },
      {
        "type": "heading",
        "text": "Un esempio: 52 centimetri a destra, 114 a sinistra"
      },
      {
        "type": "paragraph",
        "text": "Immagina un soggiorno con il balcone sulla destra come lo vedi stando davanti al divano. In quel punto ci sono 214 centimetri dalla linea dello schienale al bordo di una credenza, lungo la linea sulla quale la famiglia passa. Il divano ipotetico ha un corpo profondo 100 centimetri e una penisola che arriva a 162. Le misure sono inventate e non appartengono a un prodotto. Servono a tenere fissi il tavolo, la credenza e la posizione dello schienale mentre cambia un solo elemento."
      },
      {
        "type": "paragraph",
        "text": "Con la penisola verso il balcone, lungo la linea indicata rimangono 214 meno 162, cioè 52 centimetri. Invertendo la penisola verso sinistra, a destra resta la parte profonda 100 e il residuo diventa 214 meno 100, cioè 114 centimetri. Sono 62 centimetri di differenza senza arretrare il divano o cambiare la sua larghezza. Questo calcolo vale soltanto se misuri tutto sulla stessa linea e se, invertendo la composizione, il modulo lungo esce effettivamente da quel percorso."
      },
      {
        "type": "paragraph",
        "text": "Ora controlla il lato che ha ricevuto la penisola. Se lì una sedia arretrata o un mobile laterale lascia 238 centimetri dalla stessa linea dello schienale, il residuo in quel punto è 238 meno 162, cioè 76 centimetri. La seconda composizione non cancella l’ingombro: lo sposta. Per alcuni ritmi di casa funziona perché il passaggio da 76 è meno usato; in altri casi il compromesso può cambiare completamente la scelta. Per questo la prova migliore mette in evidenza almeno il percorso principale e quello che rischi di peggiorare."
      },
      {
        "type": "paragraph",
        "text": "I centimetri dell’esempio non sono soglie consigliate da BeMade e non dimostrano che un arredo sia adatto a una stanza reale. A casa puoi ripetere l’idea con le tue misure, includendo la credenza con le maniglie effettive e una sedia in posizione. Se lo spazio utile cambia di poco, una linea sul pavimento può essere fin troppo ottimista. Metti una scatola dove starebbe la punta del modulo per percepirne la presenza, senza usarla come seduta o come prova della stabilità dei mobili."
      },
      {
        "type": "heading",
        "text": "Fisso, reversibile o pouf: tre modi diversi di ottenere lo stesso posto"
      },
      {
        "type": "paragraph",
        "text": "Un terminale fisso è sensato quando conosci bene la stanza e vuoi un appoggio ampio sempre nello stesso punto. Prima di ordinarlo, verifica se l’elemento longitudinalmente più lungo ha un bracciolo, un lato a vista rifinito e vincoli di montaggio per il verso scelto. Chiedere se «è componibile» non basta: può voler dire che il configuratore consente più ordini, non che chi lo compra può ricomporlo specularmente a casa con gli stessi pezzi. Sono due impegni diversi; fatti spiegare quale vale per la versione che stai guardando."
      },
      {
        "type": "paragraph",
        "text": "Una penisola dichiarata reversibile ha senso se prevedi di invertire il soggiorno, ma chiedi che cosa comporta il cambio sul modello preciso: stessi pezzi, intervento del produttore oppure finitura diversa sul lato prima nascosto. Verifica anche se la posizione del bracciolo e dello schienale rimane quella che desideri. Un disegno della seconda configurazione è più utile di un «in teoria si sposta», specialmente se stai scegliendo un tessuto o un bracciolo che può limitare la composizione."
      },
      {
        "type": "paragraph",
        "text": "Se il lato migliore cambia a seconda di quante persone ci sono, confronta anche un lineare con pouf. Il vantaggio è che puoi spostare l’appoggio quando riapri il percorso; lo svantaggio è che serve un posto dove riporlo e non sempre restituisce la stessa superficie continua per distenderti. Provalo allineato al divano, controlla il dislivello e verifica che non ti obblighi a spostare anche il tavolino. Una soluzione mobile aiuta solo se è realistico riportarla nella posizione libera quando serve."
      },
      {
        "type": "heading",
        "text": "Che cosa portare e che cosa farti restituire in showroom"
      },
      {
        "type": "paragraph",
        "text": "Porta una foto dal punto da cui guardi il divano, una pianta con ingresso e portafinestra, le due sagome e le misure nei punti più stretti. Fai vedere anche la sedia quando è in uso: chi ti aiuta a configurare il divano potrà confrontare un percorso reale anziché un locale vuoto. Se hai considerato un bracciolo più largo o un terminale diverso, annotalo separatamente dalle quote. Non dare per scontato che in esposizione ci sia il modello o la combinazione esatta: puoi chiedere prima che cosa è possibile provare."
      },
      {
        "type": "paragraph",
        "text": "Dopo il confronto in uno degli showroom BeMade di Meda o Arcore, fatti restituire una pianta dall’alto con il lato del balcone segnato, le quote esterne nei due punti di profondità e i codici dei moduli del preventivo. Metti a confronto le quote con il nastro che hai già tracciato. Se il divano occupa un po’ più del previsto, aggiorna prima la sagoma e ripeti il passaggio con porta e sedia aperte. È più semplice correggere un disegno prima dell’ordine che cambiare la posizione del resto del soggiorno per fare spazio."
      },
      {
        "type": "paragraph",
        "text": "La regola da portare alla visita è concreta: scegli il lato dal percorso, non dal nome. Ripeti la prova dopo l’eventuale cambio di modulo e conserva il disegno della configurazione confermata. Poi verifica separatamente il trasporto fino al soggiorno e concediti il tempo per provare le sedute. Sono tre verifiche diverse. Quando tutte tornano, puoi decidere il rivestimento e lo stile sapendo già da dove passerai quando la stanza sarà in uso."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          },
          {
            "label": "Come misurare il passaggio per la consegna",
            "href": "/blog/misurare-passaggio-divano-consegna"
          },
          {
            "label": "Come provare la profondità di seduta",
            "href": "/blog/profondita-seduta-divano-prova-showroom"
          }
        ]
      }
    ]
  },
  {
    "slug": "profondita-seduta-divano-prova-showroom",
    "title": "Profondità della seduta del divano: come misurarla e provarla in showroom",
    "excerpt": "Misura la profondità utile della seduta separandola dall’ingombro. Confronta cuscini, schienale e configurazione negli showroom di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/profondita-seduta-divano-prova-showroom.webp",
    "imageAlt": "Una persona prova la seduta di un divano neutro, con cuscino e bordo anteriore visibili.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-17",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "La profondità utile della seduta del divano è la distanza tra il bordo anteriore del cuscino e il punto in cui lo schienale, o il cuscino dello schienale, sostiene la schiena. Non è la profondità complessiva del mobile. La prima misura ti aiuta a capire come ti siederai, la seconda se il divano entrerà nella stanza. Per scegliere, annota entrambe e prova la stessa configurazione in showroom: non basta leggere la scheda o sedersi per pochi secondi su un modulo diverso."
      },
      {
        "type": "paragraph",
        "text": "Se stai confrontando due divani in Brianza, porta in showroom la pianta del soggiorno e due o tre misure del divano che usi oggi. Non importa se quello attuale ti piace: sapere dove ti accomodi bene e dove invece devi spostarti ti dà un riferimento più concreto di una profondità consigliata per tutti. La prova è ancora più utile se vieni con chi usa di più il divano e ognuno risponde alla stessa domanda: «Dove mi siedo normalmente e cosa devo sistemare prima di stare comodo?»."
      },
      {
        "type": "heading",
        "text": "Tre misure da tenere separate"
      },
      {
        "type": "paragraph",
        "text": "La prima è l'ingombro complessivo: in pianta, misura dal punto più arretrato della struttura alla parte più avanzata del divano chiuso. Dal punto di vista della stanza è la profondità che occupa davvero. Se c'è una penisola, non prendere una sola misura: annota l'ingombro davanti alle sedute normali e quello sul lato della penisola. Un divano non è sempre un rettangolo e due lati possono lasciare passaggi molto diversi."
      },
      {
        "type": "paragraph",
        "text": "La seconda misura è la profondità utile. Appoggia il metro al centro della seduta scelta, senza premere nei tessuti; leggi la distanza in pianta dal bordo frontale del cuscino al punto in cui incontra lo schienale o il cuscino che rimarrà montato. Non far salire il metro sulla curva dello schienale e non farlo scendere sotto il bordo arrotondato. Se lo schienale è incurvato o la seduta cambia forma tra centro e lati, scrivi dove hai misurato e ripeti sul posto che userai. È un riferimento per confrontare due prove, non un collaudo di fabbrica."
      },
      {
        "type": "paragraph",
        "text": "La terza è l'altezza della seduta: dal pavimento alla parte superiore del cuscino nel punto in cui ti siedi, senza schiacciarlo con il metro. Cuscini apparentemente simili possono abbassarsi diversamente sotto il peso della persona. Per questo la misura a vuoto non sostituisce la prova. Prendi nota anche se il bordo anteriore è arrotondato, se lo schienale accoglie il busto subito o dopo che ti sei spostato indietro e se per alzarti usi spontaneamente il bracciolo."
      },
      {
        "type": "paragraph",
        "text": "Per portare in negozio un confronto ripetibile, misura anche il divano che usi oggi nello stesso stato: schienale nella posizione normale, cuscino disteso e non appena rialzato, metro sulla stessa linea. A casa puoi tendere un filo diritto davanti al bordo curvo e riferirti a quello, specificando che stai usando il bordo centrale. In negozio chiedi prima di appoggiare strumenti ai rivestimenti. Se provi una regolazione diversa, fai una seconda riga con il nuovo assetto: correggere il numero precedente cancella proprio la differenza che ti serve."
      },
      {
        "type": "paragraph",
        "text": "Non usare la differenza tra la profondità totale e la larghezza dello schienale come misura utile. Potresti non aver contato quanto sporge il cuscino, l'inclinazione, lo spazio fra struttura e appoggio effettivo o un inserto mobile. Un piccolo schizzo con due frecce, una all'esterno del mobile e una solo sulla seduta, evita che la stessa parola «profondità» finisca per indicare due cose nella scheda che porti a casa."
      },
      {
        "type": "heading",
        "text": "Perché due divani da 105 cm non si provano allo stesso modo"
      },
      {
        "type": "paragraph",
        "text": "Le schede ufficiali BeMade del Denver e del Legend riportano, tra le varianti dell'elemento singolo sinistro, una misura esterna di L 105 × P 105 × H 71. È un esempio di come leggere la scheda, non un confronto di comfort fra i due modelli. Il dato P identifica l'ingombro del modulo, e da solo non rivela la distanza utile del cuscino né l'altezza da terra della seduta. Per saperle, chiedi le quote della configurazione esatta e fai la prova."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Denver",
            "href": "https://www.bemade.it/divano-denver"
          },
          {
            "label": "Legend",
            "href": "https://www.bemade.it/divano-legend"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Immagina due divani ipotetici, non modelli BeMade, entrambi profondi 105 cm. Misuri la seduta del primo e trovi 55 cm utili con il cuscino dello schienale montato. Nel secondo trovi 62 cm. Entrambi occupano lo stesso tratto di stanza, ma nella seconda seduta devi spostarti più indietro per incontrare lo schienale. Questo può essere proprio il risultato che cerchi quando leggi con le gambe raccolte, oppure un compromesso quando ti siedi in posizione più eretta per parlare."
      },
      {
        "type": "paragraph",
        "text": "Non scegliere automaticamente il modello da 55 cm, né quello da 62. Usa quei numeri per riprodurre le due prove. Se sul secondo divano ti trovi bene soltanto con un altro cuscino dietro la schiena, prova anche quella soluzione. Chiedi però che cosa include il preventivo e controlla che il cuscino non ti costringa a stare sul bordo. Se una persona usa quel supporto tutti i giorni e l'altra lo toglie sempre, valutate insieme se sia pratico: una regolazione semplice che funziona per entrambi vale più di un numero medio."
      },
      {
        "type": "heading",
        "text": "Prova il divano come lo usi a casa"
      },
      {
        "type": "paragraph",
        "text": "Comincia dalla situazione più comune, non da quella più scenografica. Siediti come faresti per parlare con un ospite o guardare la TV a inizio serata. Cerca lo schienale senza spingerti con le mani. Nota dove appoggiano i piedi e se il bordo del cuscino ti lascia spazio dietro le ginocchia, senza trasformare la prova in un test medico. Se ti sposti avanti e perdi l'appoggio della schiena, annotalo. Poi resta seduto qualche minuto: un cuscino invitante all'inizio può darti una sensazione diversa quando ti rilassi."
      },
      {
        "type": "paragraph",
        "text": "Ripeti la prova nella posizione in cui leggi o guardi un film più a lungo. Prova lo stesso bracciolo e gli stessi cuscini che vorresti ordinare. Un elemento centrale non ti dice necessariamente come ti troverai all'angolo; una penisola ti permette di distendere le gambe, ma non risponde alla domanda su come siederà la persona accanto. Se confronti più tessuti o imbottiture, non attribuire tutta la differenza ai centimetri: prova a isolare una variazione alla volta."
      },
      {
        "type": "paragraph",
        "text": "Infine alzati come fai di solito. Annota se devi scivolare molto verso il fronte o se il bracciolo nel punto in cui lo useresti ti aiuta. Conta anche la direzione in cui normalmente esci: se a casa ti alzeresti sempre dal lato della libreria, immagina lo stesso lato libero o ingombro durante la prova. Chi condivide il divano con te dovrebbe ripetere la sequenza senza sentire prima il tuo giudizio. È più utile confrontare osservazioni concrete che mettersi d'accordo su quale sembri più morbido."
      },
      {
        "type": "heading",
        "text": "Se la seduta si allunga, verifica anche la stanza"
      },
      {
        "type": "paragraph",
        "text": "Una seduta allungabile permette di scegliere tra diverse posizioni d'uso, ma introduce una seconda domanda: quanto spazio rimane davanti quando la usi? BeMade descrive per Glamour configurazioni manuali ed elettriche con sedute allungabili. La profondità di catalogo non va letta come corsa del meccanismo. Chiedi di vedere la versione che stai valutando e di misurare il punto più avanzato nelle posizioni che userai. Una funzione relax non implica che il divano aiuti la persona ad alzarsi."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Glamour",
            "href": "https://www.bemade.it/divano-glamour"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "A casa, nastro carta e metro bastano per capire se quell'ingombro è compatibile con le abitudini. Segna il perimetro del divano chiuso, poi il limite più avanzato della seduta nella configurazione misurata. Lascia il tavolino dov'è e fai il percorso reale: per arrivare al balcone, passare verso la cucina o raggiungere il lato opposto. Controlla se si apre tutto ciò che usi normalmente, inclusi ante e cassetti. Non c'è un numero che sostituisca la pianta e il percorso effettivo."
      },
      {
        "type": "paragraph",
        "text": "Se ti aiutano i numeri, immagina un mobile che da chiuso arriva a 105 cm dalla parete e nella posizione che vuoi raggiunge 126 cm, misurati dallo stesso punto. Un tavolino che comincia a 145 cm lascia 40 cm da chiuso e 19 cm in quella posizione. L'esempio non prescrive un passaggio minimo: mostra soltanto dove finiscono quei 21 cm in più. Se su quel lato passi ogni giorno, la prova con nastro e tavolino vale più di un catalogo."
      },
      {
        "type": "heading",
        "text": "Come confrontare due preventivi senza perdere la configurazione provata"
      },
      {
        "type": "paragraph",
        "text": "Succede di provare in negozio un divano a tre posti in versione fissa e ricevere poi un'offerta per una composizione angolare con un elemento relax. Anche se il nome commerciale coincide, chiedi che chi prepara il preventivo ti indichi quale tratto corrisponde al posto che hai provato e quali elementi invece cambiano. Fatti mostrare lo schema della composizione, con bracciolo destro o sinistro orientato come lo vedrai da davanti, e cerca quali quote sono esterne e quali descrivono l'appoggio della seduta. Se una misura non è disponibile, lasciala come «da verificare» invece di riportare quella del divano esposto."
      },
      {
        "type": "paragraph",
        "text": "Una scheda di confronto può stare in mezza pagina. Per ciascuna proposta annota: il posto preferito per parlare, il posto preferito per distenderti, che cosa devi spostare per usarli, e dove rimane il passaggio più stretto. Se due soluzioni hanno lo stesso ingombro, scegli in base ai posti usati tutti i giorni. Se tutte e due risultano comode, lascia che decida il soggiorno: la composizione che non obbliga a tirare via il tavolino ogni sera è più semplice da vivere. Tieni separate queste scelte dal controllo sul trasporto e sul montaggio, da fare sulle dimensioni dei colli e non sulle misure del cuscino."
      },
      {
        "type": "heading",
        "text": "Cosa riportare dalla visita a Meda o Arcore"
      },
      {
        "type": "paragraph",
        "text": "Fai scrivere nella scheda o sul preventivo quale elemento hai provato, com'era configurato, quale schienale e quali cuscini aveva, le due profondità e l'altezza rilevata. Se la seduta si muove, aggiungi la distanza massima misurata e le condizioni rilevanti: posizione del meccanismo e distanza dalla parete. Evita annotazioni vaghe come «seduta comoda»: una nota come «nella posizione normale lo schienale mi sostiene senza cuscino aggiuntivo» è qualcosa che puoi verificare anche se torni a distanza di settimane."
      },
      {
        "type": "paragraph",
        "text": "In Brianza puoi organizzare la prova presso il showroom BeMade di Meda, in Via Marco Polo 37, all'interno della fabbrica, o presso il showroom BeMade di Arcore, in Via Felice Matteucci 50. Prima di partire chiedi quale sede espone il tipo di composizione che vuoi provare, per esempio un modulo centrale fisso o una seduta allungabile con il tipo di schienale che ti interessa. Non dare per scontato che una variante citata in questa guida sia esposta in una delle sedi."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Porta con te le quote più utili: profondità del tuo divano attuale, posizione del tavolino, lato da cui entri nella stanza e spazio davanti al divano. Se arrivi con due misure di riferimento e la persona con cui lo condividi, puoi usare la visita per una scelta precisa: prima il posto che funziona, poi la composizione che lo porta nel tuo salotto."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Guida generale: come scegliere il divano",
            "href": "/blog/come-scegliere-il-divano-perfetto"
          }
        ]
      }
    ]
  },
  {
    "slug": "spazio-apertura-divano-letto",
    "title": "Quanto spazio serve davanti a un divano letto?",
    "excerpt": "Misura il divano letto chiuso, aperto e durante il movimento. Un esempio con misure e la scheda da portare negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/spazio-apertura-divano-letto.webp",
    "imageAlt": "Divano letto aperto in un soggiorno, con tavolino spostato di lato e pavimento libero davanti.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-12-15",
    "readTime": 9,
    "content": [
      {
        "type": "paragraph",
        "text": "Per sapere quanto spazio serve davanti a un divano letto, misura dalla parete dietro il divano fino al primo ostacolo che non puoi spostare. Poi confronta quella distanza con la profondità complessiva del modello aperto, rilevata dallo stesso punto, e guarda quanto passaggio rimane. Chiedi anche il punto più avanzato durante il movimento: può essere diverso dall’ingombro a letto già disteso. La lunghezza del materasso, da sola, non ti dice fino a dove arriva il divano trasformato."
      },
      {
        "type": "paragraph",
        "text": "La prova risponde a tre domande diverse: il letto entra, si apre senza urtare e si può usare la stanza mentre è aperto? Se devi passare per raggiungere il bagno, aprire un’anta o rifare il letto, il margine che rimane fa parte della scelta. Non c’è una misura unica buona per ogni soggiorno: un letto usato due volte l’anno e quello che apri ogni sera chiedono abitudini diverse."
      },
      {
        "type": "heading",
        "text": "Le tre profondità da chiedere in showroom"
      },
      {
        "type": "paragraph",
        "text": "La prima è la profondità a divano chiuso. Ti serve per capire come vivi la stanza di giorno, con il tavolino al suo posto e una persona seduta. Se lo schienale non può accostarsi alla parete per via del battiscopa, di una presa o di una sporgenza, annota lo spazio effettivo dietro. Anche una distanza piccola conta se la somma finale è già vicina all’ostacolo."
      },
      {
        "type": "paragraph",
        "text": "La seconda misura è la profondità totale a letto aperto. Chiedila per la configurazione che stai guardando e fatti spiegare da dove parte: dalla parete, dal retro del divano oppure dal bordo della seduta. Se la scheda parte dal retro del mobile e lasci cinque centimetri dietro, aggiungili; se la misura è già da parete, non aggiungerli di nuovo. La regola è usare lo stesso riferimento nella stanza e sulla scheda."
      },
      {
        "type": "paragraph",
        "text": "La terza è l’ingombro massimo mentre apri o richiudi. Osserva il movimento dall’inizio alla fine, compreso lo spazio dove devi stare per afferrare la maniglia, se prevista, e accompagnare il sistema. Anche se a fine corsa il piede resta prima del tavolo, durante la trasformazione potresti avere bisogno di spostarti. Chiedi una prova della configurazione corretta invece di dedurre la traiettoria dal materasso di un altro modello."
      },
      {
        "type": "heading",
        "text": "Misura la stanza com’è, non come appare in pianta"
      },
      {
        "type": "paragraph",
        "text": "Disegna a mano la parete dove pensi di appoggiare il divano. Davanti, segna l’ostacolo più vicino: un mobile TV, un tavolo, la base di un termosifone o il bordo di una parete che rientra. Prendi una misura al centro e una all’altezza dei due lati del letto immaginato. Se il mobile di fronte è decentrato, il punto più stretto può non coincidere con il centro della stanza."
      },
      {
        "type": "paragraph",
        "text": "Apri poi i battenti che usi davvero. La portafinestra, la porta per il corridoio e lo sportello del mobile devono essere segnati anche nella posizione aperta, non solo come linea contro la parete. Per le cose che puoi spostare, serve una seconda posizione credibile. Dire che il tavolino è mobile rimanda la decisione; avergli trovato un posto, senza bloccare un altro percorso, la risolve."
      },
      {
        "type": "paragraph",
        "text": "Considera i percorsi tra le stanze prima di decidere quale lato lasciare libero. Se il bagno si raggiunge sul lato sinistro e lì c’è una parete, una corsia a destra può non bastare. Se l’ospite può uscire da un lato ma deve scavalcare il letto per spegnere la luce, annotalo. Non stai cercando una pianta perfetta; stai controllando due o tre gesti che si ripeteranno in quella stanza."
      },
      {
        "type": "heading",
        "text": "Un esempio: 260 centimetri dalla parete al mobile"
      },
      {
        "type": "paragraph",
        "text": "Immagina un soggiorno con 260 cm utili dalla parete dietro il divano fino al mobile di fronte. In questo esempio inventato, il divano scelto richiede 218 cm a letto aperto, già misurati da parete. Restano 42 cm davanti al letto disteso. Sono 42 cm di pavimento libero in quel punto, non una raccomandazione di comodità né un requisito valido per tutti."
      },
      {
        "type": "paragraph",
        "text": "Supponi che durante l’apertura l’ingombro massimo arrivi a 226 cm dallo stesso riferimento. In quella fase restano 34 cm fino al mobile. Se il tavolino è lì dentro, occorre spostarlo prima di aprire. Se chi aziona il letto deve stare davanti, prova se può accompagnare il movimento con quel margine o se deve operare di lato. Nel secondo caso verifica anche che il lato sia libero dal bracciolo fino al punto in cui dovrà stare."
      },
      {
        "type": "paragraph",
        "text": "Ora immagina che il mobile non sia centrato e sporga davanti a metà del letto: su un lato la parete lascia 260 cm, sull’altro il bordo del mobile riduce la profondità a 235 cm. In quel tratto il passaggio a letto disteso è 17 cm, non 42, e durante il movimento ne restano 9. Il letto può comunque stare in pianta e il percorso diventare impraticabile. Misurare solo la distanza migliore porta a scegliere in base a un passaggio che non esiste."
      },
      {
        "type": "paragraph",
        "text": "Se sposti il divano più a sinistra, rifai la verifica dall’inizio: magari recuperi spazio davanti, ma lo schienale finisce contro un radiatore o perdi il passaggio vicino alla porta. Un’altra possibilità è cambiare orientamento al tavolino, far scorrere una poltrona in un angolo disponibile oppure scegliere una configurazione meno profonda da aperta. Non serve cambiare tutto se l’ostacolo è uno solo e lo hai individuato."
      },
      {
        "type": "heading",
        "text": "Cosa dicono le schede e cosa non dicono"
      },
      {
        "type": "paragraph",
        "text": "Come esempio di lettura, nella scheda BeMade del Moon da tre posti trovi un ingombro del divano di 202 × 98 cm e un materasso da 140 × 190 cm. Nella scheda del Dallas da tre posti trovi invece 208 × 100 cm per il divano e 140 × 195 cm per il materasso. Le quattro quote ti aiutano a distinguere il mobile dal piano su cui dormi; non sono le misure del letto aperto da parete."
      },
      {
        "type": "paragraph",
        "text": "Evita quindi di sommare 98 e 190, oppure 100 e 195, per stimare la sporgenza. Non sai quanta parte del materasso si sovrappone al corpo del divano, da dove è misurato il fronte né come si muove la rete. Le due schede sono utili proprio perché mostrano due letti della stessa larghezza nominale con profondità del mobile diverse. Per decidere nello stesso soggiorno, serve ancora la quota completa aperta e durante il movimento, confermata per il modello e la variante che stai valutando."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Scheda ufficiale del divano letto Moon",
            "href": "https://www.bemade.it/divano-letto-moon"
          },
          {
            "label": "Scheda ufficiale del divano letto Dallas",
            "href": "https://www.bemade.it/divano-letto-dallas"
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Se guardi una versione con penisola o un bracciolo diverso, porta in showroom la scheda precisa, non solo il nome della famiglia. Anche quando il letto è identico, la parte che rimane fissa può cambiare il modo di girargli intorno. Segna a parte anche dove poserai guanciali o coperte prima di richiudere. In un monolocale, un mobile un po’ più piccolo può risultare meno pratico se obbliga a spostare altri tre oggetti ogni mattina."
      },
      {
        "type": "heading",
        "text": "Prova le due stanze che il soggiorno deve diventare"
      },
      {
        "type": "paragraph",
        "text": "Per simulare il giorno, segna il perimetro del mobile chiuso sul pavimento con un nastro removibile adatto alla finitura, oppure usa fogli appoggiati. Siediti sulla sedia che usi per capire dove cade il tavolino, passa tra i mobili e apri le ante. Se il nastro può rovinare il parquet o un tappeto, usa solo sagome di carta. Non serve un disegno al millimetro: serve scoprire che cosa interrompe il percorso."
      },
      {
        "type": "paragraph",
        "text": "Per simulare la notte, allunga la sagoma alla profondità aperta e segna a parte il limite raggiunto durante il movimento. Prendi il percorso dalla porta al punto in cui sali sul letto. Poi prova a raggiungere l’interruttore e ad arrivare all’altro lato con un lenzuolo in mano. Rifare il letto richiede spesso una posizione diversa da quella per entrarci: è una buona prova per capire se hai misurato solo lo spazio occupato o anche quello necessario a usarlo."
      },
      {
        "type": "paragraph",
        "text": "Se il divano servirà per dormire ogni giorno, fai anche la prova al contrario: richiudere, rimettere il tavolino e preparare di nuovo il salotto. Cronometrare non è indispensabile, ma ripetere una volta la sequenza rende evidente se il problema è il mobile o la disposizione. Per un letto d’uso occasionale potresti accettare di spostare una poltrona. Per l’uso quotidiano conviene scegliere una configurazione in cui hai già un posto comodo per tutto."
      },
      {
        "type": "paragraph",
        "text": "Se l’ospite ha bisogno di più spazio per muoversi, una sagoma dà solo una prima indicazione. Verifica il tragitto con chi userà il letto oppure con chi può valutare le esigenze specifiche, includendo il lato da cui si alza e l’accesso agli altri locali. Non trasformare il margine numerico dell’esempio in una regola di accessibilità."
      },
      {
        "type": "paragraph",
        "text": "Prima di rimettere a posto la stanza, fai l’ultima prova con il tappeto e gli oggetti nella loro posizione normale. Un bordo alto proprio dove arriva il piede di appoggio, un cavo di una lampada steso di traverso o un pouf dove devi fermarti sono ostacoli che una misura da parete a parete non mostra. Segnala il tappeto a chi ti fa provare il meccanismo e segui le indicazioni del modello, senza forzare l’apertura. Se devi cambiare posto a un cavo o a una lampada, scegli adesso dove metterli; così la sequenza di giorno e di notte resta praticabile senza lasciarli nel passaggio."
      },
      {
        "type": "heading",
        "text": "Cosa portare da BeMade a Meda o Arcore"
      },
      {
        "type": "paragraph",
        "text": "Bastano un disegno leggibile, una foto dalla porta e una dalla parete del divano, le misure dei tre punti più stretti e il posto dove finiranno i mobili spostabili. Vicino a ogni ostacolo, scrivi se resta fisso, si apre o si sposta. Annota anche quanto spesso userai il letto e da quale lato deve rimanere libero il percorso. Queste informazioni aiutano a confrontare sullo stesso soggiorno soluzioni che in uno spazio di esposizione sembrano entrambe comode."
      },
      {
        "type": "paragraph",
        "text": "Puoi consultare le pagine degli showroom BeMade di Meda, in Via Marco Polo 37, e Arcore, in Via Felice Matteucci 50. Prima di andare, chiedi quale configurazione si può vedere o misurare e se puoi provare l’apertura: questa guida non conferma cosa sia esposto in una singola sede. Accanto alle misure del modello, segna se includono la distanza dal muro, il punto in cui arriva il letto disteso e il limite massimo mentre lo apri."
      },
      {
        "type": "paragraph",
        "text": "Resta infine un controllo diverso: portare il divano dentro casa. Avere i centimetri per aprirlo non dice se il collo gira sul pianerottolo, entra in ascensore o passa dalla porta. Per quello c’è una guida separata, dedicata al percorso di consegna. Fai entrambe le verifiche prima di ordinare: una ti dice se arriverà nella stanza, l’altra se potrai trasformare quella stanza senza rinunciare al passaggio che ti serve."
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Visita lo showroom BeMade di Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Visita lo showroom BeMade di Arcore",
            "href": "/showroom-arcore"
          },
          {
            "label": "Come misurare il passaggio per la consegna",
            "href": "/blog/misurare-passaggio-divano-consegna"
          }
        ]
      },
      {
        "type": "heading",
        "text": "La domanda da fare prima di confermare l’ordine"
      },
      {
        "type": "paragraph",
        "text": "Invece di chiedere soltanto quanto è lungo il letto, porta la misura del tuo vano e formula la domanda così: «Con il divano nella posizione disegnata, a quanti centimetri dalla parete arriva il letto aperto? Qual è il punto più avanzato mentre lo apro e dove devo stare per farlo?». Chiedi che la risposta si riferisca alla variante che stai ordinando, non a una simile. Se manca un dato, segnalo come da confermare e non colmarlo con una stima presa da un’altra scheda."
      },
      {
        "type": "paragraph",
        "text": "Una buona scelta non è sempre il modello più piccolo. È quello che lascia alla stanza i percorsi di cui hai bisogno quando è chiuso, il movimento necessario mentre si apre e lo spazio che userai a letto pronto. Una pianta a mano con questi tre contorni è più utile di un numero solo: ti fa vedere già adesso dove metterai i piedi, quando nel soggiorno ci saranno il letto, il tavolino e chi li usa."
      }
    ]
  },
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
    "slug": "come-scegliere-il-divano-perfetto",
    "title": "Come scegliere il divano giusto: misure, seduta e configurazione",
    "excerpt": "Misura i percorsi, prova la seduta e confronta due configurazioni. Una guida con esempi da usare negli showroom BeMade di Meda e Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/come-scegliere-il-divano-perfetto-guida.webp",
    "imageAlt": "Salotto con divano color tortora e sagoma disegnata con nastro sul pavimento.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-11-20",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Per scegliere il divano giusto non partire dal numero di posti scritto sul cartellino. Disegna prima l’ingombro che il mobile può occupare senza interrompere i percorsi, poi prova due sedute diverse simulando come le userai a casa. La larghezza esterna dice quanto spazio occupa il divano; la larghezza utile, la profondità e l’altezza della seduta spiegano molto di più su come ci starai. Il rivestimento e il colore vengono dopo, quando sai quali configurazioni puoi davvero confrontare."
      },
      {
        "type": "paragraph",
        "text": "Un acquisto riuscito tiene insieme tre cose: una stanza che si può continuare a usare, una seduta in cui le persone di casa stanno comode e una configurazione riconoscibile sul preventivo. Una bella fotografia non dà nessuna delle tre risposte. È più utile una pianta a mano con le quote nei punti giusti, una prova di qualche minuto e un foglio in cui annotare che cosa cambia passando da un modello all’altro."
      },
      {
        "type": "heading",
        "text": "Disegna la stanza mentre la usi"
      },
      {
        "type": "paragraph",
        "text": "Segna il punto in cui immagini il divano, poi disegna come ti muovi dal salotto alla cucina, alla finestra e al balcone. Indica dove aprono porte, ante e cassetti, quanto sporge il mobile della TV e dove si trova un radiatore o una presa. Non serve seguire una misura di passaggio identica in tutte le case. Prova fisicamente a passare tenendo in mano il bucato o un vassoio e verifica lo spazio per le persone che vivono lì, senza coprire percorsi o accessi che devono rimanere liberi."
      },
      {
        "type": "paragraph",
        "text": "Usa nastro rimovibile o fogli di carta per riprodurre il rettangolo del divano sul pavimento. Aggiungi un pezzo di cartone nelle zone dove sporgono penisola, poggiapiedi o letto aperto. Se il tavolino deve spostarsi ogni volta, segnalo: non è per forza un problema, ma è una cosa che dovrà succedere anche dopo l’acquisto. Per un divano con funzione relax chiedi a quale distanza va lasciato dalla parete e disegna anche la posizione in movimento, secondo i dati del modello."
      },
      {
        "type": "paragraph",
        "text": "Misura la parete dove pensi di appoggiarlo, ma non trattarla come l’unico limite. Una parete lunga può avere una sporgenza o un battiscopa che arretra lo schienale, mentre una portafinestra può restare raggiungibile solo dal lato in cui avresti voluto mettere la penisola. Se il divano sta al centro del locale, guarda anche lo schienale dalla zona pranzo e verifica che la circolazione attorno al mobile resti naturale."
      },
      {
        "type": "paragraph",
        "text": "La prova nella stanza non sostituisce il controllo del tragitto della consegna. Per un appartamento con scale o ascensore serve una verifica a parte su porte, curve, pianerottoli, colli e moduli. Tieni quindi due fogli distinti: uno mostra dove starà il divano; l’altro serve a capire come arriverà lì. Il secondo conta anche quando il primo funziona alla perfezione."
      },
      {
        "type": "heading",
        "text": "Misure esterne e spazio effettivo per sedersi"
      },
      {
        "type": "paragraph",
        "text": "Due divani larghi entrambi 230 centimetri possono avere spazio utile diverso. Come esempio, con due braccioli da 25 centimetri la distanza teorica tra i braccioli è 180; con due da 15 arriva a 200. Sono conti illustrativi, non misure di modelli in vendita. Chiedi la quota effettiva nella configurazione scelta: raccordi, cuscini, moduli d’angolo o fasce laterali possono cambiare lo spazio fruibile rispetto a una semplice sottrazione."
      },
      {
        "type": "paragraph",
        "text": "Profondità esterna e profondità utile della seduta non sono la stessa cosa. La prima occupa spazio nella stanza; la seconda va valutata rispetto allo schienale e ai cuscini nella posizione che userai. Per capire se una seduta profonda piace davvero, siediti appoggiandoti allo schienale: qualcuno vuole stare con i piedi a terra senza scivolare in avanti, un’altra persona ama raccogliere le gambe o distendersi. La scelta dipende da quell’uso, non da un numero migliore in assoluto."
      },
      {
        "type": "paragraph",
        "text": "Considera anche l’altezza di seduta, misurata rispetto al pavimento, e la risposta dell’imbottitura quando ti siedi. Chi si sente comodo su un cuscino avvolgente non è necessariamente la persona che trova facile rialzarsi da quello stesso cuscino. Non serve fissare a priori una quota universale: prova i movimenti che fai di norma e annota quando una seduta ti costringe a compensare con lo schienale, il bracciolo o un altro cuscino."
      },
      {
        "type": "paragraph",
        "text": "Se cerchi tre posti usabili nello stesso momento, prova a sederti in tre quando possibile. Un’unica seduta larga non equivale automaticamente a tre zone equivalenti, e un modulo d’angolo può offrire un tipo di appoggio diverso rispetto agli altri. Verifica anche gli appoggi laterali: un bracciolo basso può essere comodo per alcune posture e poco utile per altre. Se prevedi di sdraiarti, misura la lunghezza utile nell’assetto che intendi usare."
      },
      {
        "type": "heading",
        "text": "Lineare, angolare o componibile? Simula due configurazioni"
      },
      {
        "type": "paragraph",
        "text": "Un divano lineare permette spesso di sfruttare bene una parete e lascia libertà di aggiungere una poltrona indipendente. Un angolare può raccogliere la conversazione e offrire una zona lunga per distendersi, ma proietta più volume davanti a un lato della stanza. Un componibile rende possibile scegliere moduli diversi; per capire quanto sia flessibile, chiedi quali moduli possono essere separati, se le finiture laterali restano visibili e se lo schema di aggancio è compatibile con le modifiche che immagini."
      },
      {
        "type": "paragraph",
        "text": "Per la penisola indica sempre il verso su una pianta, non soltanto con la parola destra o sinistra. Un disegno visto dall’alto, con il nome delle porte e il lato lungo evidenziato, evita di usare due prospettive diverse. Se la penisola non è reversibile nella versione quotata, fatti confermare l’orientamento per iscritto. Lascia inoltre sulla pianta il mobile che c’è già, non solo il nuovo: è la combinazione tra due ingombri che spesso decide se quel lato funziona."
      },
      {
        "type": "paragraph",
        "text": "In un esempio ipotetico confronti un lineare da 228 per 96 centimetri e un angolare che occupa anch’esso 228 centimetri lungo la parete ma arriva a 156 sul lato della penisola. Vicino a quel lato si apre la porta del balcone. Il lineare lascia disponibile quel punto; l’angolare potrebbe funzionare girando la penisola dall’altra parte, ma allora bisogna controllare che non interferisca con il tavolo. Il dato utile non è quale mobile ha più posti: è quale configurazione lascia usabili tutte le attività che contano."
      },
      {
        "type": "heading",
        "text": "La prova seduta: portati dietro la tua vita normale"
      },
      {
        "type": "paragraph",
        "text": "Non limitarti a sederti al centro per pochi secondi. Mettiti come fai quando leggi, guardi la TV, parli con qualcuno o ti distendi. Prova il posto laterale e il modulo centrale. Se ti interessa un poggiatesta o uno schienale regolabile, usalo nelle posizioni che avresti ragione di usare davvero. Quando confronti il secondo divano, ripeti lo stesso giro: le differenze che contano si vedono più facilmente se il gesto è lo stesso."
      },
      {
        "type": "paragraph",
        "text": "Tieni una piccola scheda con tre voci: sostegno, postura e facilità di movimento. Per il sostegno scrivi dove ti appoggi e se ne senti la mancanza; per la postura nota se riesci a stare come vuoi senza aggiungere o togliere cuscini; per il movimento prova a sederti, alzarti e rientrare dal lato dove passerai tutti i giorni. La scheda non assegna voti scientifici. Serve a non dimenticare, dopo aver visto cinque modelli, che cosa ti era piaciuto del primo."
      },
      {
        "type": "paragraph",
        "text": "Nelle guide alla scelta, IKEA distingue profondità e altezza della seduta e altezza dello schienale proprio perché incidono sulla posizione. Usa queste voci per formulare domande, non per dedurre che una categoria sia sempre superiore all’altra. Se in showroom provi un modulo non identico a quello che ordinerai, verifica che tipo di imbottitura, appoggio e profondità avrà la configurazione effettiva. Rimanda la decisione se queste differenze non sono chiare."
      },
      {
        "type": "heading",
        "text": "Sul preventivo devono restare le scelte, non solo il totale"
      },
      {
        "type": "paragraph",
        "text": "Chiedi che siano indicati i moduli, il verso della penisola, le misure esterne, i codici di rivestimento e colore, le funzioni comprese e la eventuale sfoderabilità delle diverse parti. Non dare per scontato che una seduta rimovibile significhi fodera rimovibile; e una fodera rimovibile non significa che si possa lavare in lavatrice. Per il rivestimento confronta soltanto campioni identificabili e chiedi istruzioni di cura riferite al materiale realmente proposto."
      },
      {
        "type": "paragraph",
        "text": "Se confronti preventivi, porta entrambi allo stesso perimetro: divano finito, accessori, eventuale movimentazione e montaggio indicati esplicitamente, condizioni di consegna e assistenza chiarite. Chiedi come vengono gestite eventuali modifiche di misura o finitura e quali voci restano da confermare. Un nome di modello non basta a ricostruire la configurazione decisa; un disegno quotato, un codice di campione e la versione della scheda sono molto più facili da ritrovare."
      },
      {
        "type": "heading",
        "text": "Cosa portare da BeMade a Meda o ad Arcore"
      },
      {
        "type": "paragraph",
        "text": "Porta in showroom una pianta con i percorsi, due foto della stanza prese ad altezza normale e la lista delle posture che vuoi provare. Nei mesi in cui la luce cambia molto tra mattina e sera, una foto del punto in cui appoggerai il rivestimento aiuta a discutere il colore senza immaginarlo sotto un unico faretto. Se la scelta è tra due configurazioni, prepara per ciascuna la stessa scheda così i pro e i contro sono leggibili anche a casa."
      },
      {
        "type": "paragraph",
        "text": "Gli showroom BeMade si trovano a Meda, in Via Marco Polo 37, e ad Arcore, in Via Felice Matteucci 50. Consulta la pagina della sede scelta per i dettagli della visita. Se vuoi provare un preciso modello, una misura particolare o una funzione, verifica prima che cosa si può vedere: il materiale fotografico di una collezione non è un inventario di ciascuno showroom."
      },
      {
        "type": "paragraph",
        "text": "Prima di decidere, chiediti se riesci a dire in una frase perché la configurazione scelta è adatta a te. «Ci sediamo in tre, la porta del balcone resta utilizzabile e il rivestimento ha una manutenzione che possiamo fare» è una risposta migliore di «sembrava più grande in foto». Se in quella frase c’è ancora un punto incerto, è il punto da verificare prima di confermare l’ordine."
      },
      {
        "type": "heading",
        "text": "Visita e risorse utili"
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
            "label": "Come misurare il passaggio per consegnare un divano",
            "href": "/blog/misurare-passaggio-divano-consegna"
          },
          {
            "label": "Pelle o tessuto: come valutare il rivestimento",
            "href": "/blog/pelle-o-tessuto-guida-rivestimento"
          },
          {
            "label": "IKEA: guida alla scelta della seduta (in inglese)",
            "href": "https://www.ikea.com/kw/en/rooms/living-room/how-to/your-simple-guide-to-buying-a-new-sofa-pubed2c3c10/"
          }
        ]
      }
    ],
    "relatedProduct": { name: "HARVARD", image: harvardImg }
  },
  {
    "slug": "pelle-o-tessuto-guida-rivestimento",
    "title": "Divano in pelle o in tessuto? Come scegliere il rivestimento",
    "excerpt": "Confronta finitura, luce, sfoderabilità e istruzioni di cura con esempi pratici. Porta due campioni a confronto da BeMade, a Meda o ad Arcore.",
    "category": "Guida all'Acquisto",
    "image": "/blog-media/pelle-o-tessuto-guida-rivestimento-guida.webp",
    "imageAlt": "Una mano solleva un campione di pelle color cuoio accanto a un tessuto blu.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-11-05",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Scegli tra pelle e tessuto confrontando due campioni precisi, non due categorie generiche. Chiedi come è fatto il materiale, che pulizia ammette, come si comporta con la luce e se il rivestimento è removibile nelle parti che ti interessano. Una pelle con finitura più protettiva e un tessuto adatto all’uso quotidiano possono entrambi essere buone scelte, ma risolvono problemi diversi. Decidi in base a come vivi il divano, non a quale campione sembra più elegante sotto le luci del negozio."
      },
      {
        "type": "paragraph",
        "text": "Il campione offre informazioni che una foto non mostra: tono in ombra, riflesso radente, trama, tatto. Non può dirti da solo come il rivestimento reggerà anni d’uso. Per questo la prova va affiancata alla scheda tecnica e alle istruzioni scritte di cura. Se il venditore usa aggettivi come resistente, pratico o naturale, chiedi quale caratteristica precisa indicano e per quale codice è disponibile la documentazione."
      },
      {
        "type": "heading",
        "text": "Prima di tutto, descrivi che cosa succede sul tuo divano"
      },
      {
        "type": "paragraph",
        "text": "Immagina tre scene normali, non il salotto fotografato il giorno della consegna. Per esempio c’è chi mangia sul divano, chi lo usa con luce diretta nel pomeriggio e chi ha un animale che si arrampica sul bracciolo. Segna la scena più frequente e quella che causerebbe più fastidio. Con due priorità chiare è più facile escludere un rivestimento inadatto senza farsi distrarre da una caratteristica tecnica che non serve."
      },
      {
        "type": "paragraph",
        "text": "Aiuta distinguere un incidente occasionale da un’usura che si ripete ogni settimana. Una bevanda versata può richiedere un intervento tempestivo; lo sfregamento nello stesso punto della seduta è un problema diverso. Scrivi anche quanto tempo vuoi dedicare alla manutenzione e che cosa non sei disposto a fare: se alcuni trattamenti richiedono prodotti o tempi che non userai, la scelta più piacevole al tatto potrebbe non essere quella più sensata."
      },
      {
        "type": "paragraph",
        "text": "Non cambiare la prova quando passi dalla pelle al tessuto. Chiedi per entrambi alla stessa persona la scheda, il codice, la cura, le condizioni di luce e le parti sostituibili. Prendi nota delle risposte non disponibili come informazioni mancanti, non come indizi di scarsa qualità. Quando due materiali sono molto diversi è normale che i produttori diano dati diversi; sta a te ricondurli al problema che devi risolvere."
      },
      {
        "type": "heading",
        "text": "Pelle: la finitura conta più della parola sul cartellino"
      },
      {
        "type": "paragraph",
        "text": "Anilina, semianilina e pigmentata sono denominazioni che aiutano a distinguere alcuni tipi di finitura. Nella guida di Leather Naturally l’anilina è descritta come meno protetta dallo sporco rispetto alle altre due famiglie; non è una pagella della qualità. Possono piacerti molto il tatto di una superficie e la visibilità delle caratteristiche naturali, pur preferendo un’altra finitura quando il salotto è sottoposto a uso più intenso."
      },
      {
        "type": "paragraph",
        "text": "Chiedi se davanti a te c’è il campione esatto della variante e come potrebbe variare la superficie tra pannelli. Osserva il colore frontalmente e di lato. Una grana accentuata, un effetto opaco o una sensazione liscia si notano meglio alzando il campione verso la luce anziché confrontando piccole fotografie sul telefono. Se desideri un risultato molto uniforme o, al contrario, sei contento di vedere differenze di tono, dillo prima che il modello venga configurato."
      },
      {
        "type": "paragraph",
        "text": "Verifica anche dove sarà impiegata la pelle indicata: sedute, braccioli, retro e fianchi possono essere descritti in modo diverso a seconda del prodotto. Se sul preventivo c’è soltanto una dicitura generica, chiedi un riferimento preciso a materiale, finitura, colore e superfici comprese. Una dicitura precisa ti permette di ritrovare le istruzioni corrette in seguito, invece di usare un prodotto pensato per un altro rivestimento dall’aspetto simile."
      },
      {
        "type": "paragraph",
        "text": "Non assumere che la stessa routine valga per tutte le pelli. Prima di scegliere chiedi quali operazioni sono previste per la polvere, per i liquidi e per la manutenzione periodica della finitura che stai guardando. Evita prove con solventi, graffi volontari o detergenti sul campionario. Se vuoi capire meglio che cosa aspettarti, chiedi al negozio di mostrarti un campione dimostrativo o una scheda con le istruzioni ufficiali."
      },
      {
        "type": "heading",
        "text": "Tessuto: costruzione, superficie e istruzioni sono dati diversi"
      },
      {
        "type": "paragraph",
        "text": "La composizione fibrosa non dice da sola come si comporta un rivestimento. Cambiano la trama, la superficie, la presenza di un pelo e i trattamenti consentiti. Passa la mano sul campione in due direzioni per capire se cambia riflesso; guardalo vicino alla luce naturale e osservalo poi in ombra. Un tessuto che sembra uniforme sulla scheda può apparire più mosso nella stanza, cosa che può piacere o no e non costituisce da sola un difetto."
      },
      {
        "type": "paragraph",
        "text": "Se nella scheda compare un risultato di abrasione, chiedi quale prova è stata utilizzata e se stai confrontando dati ottenuti con lo stesso metodo. Martindale e Wyzenbeek non sono due etichette intercambiabili per lo stesso risultato. L’Association for Contract Textiles chiarisce che superare una certa soglia di resistenza all’abrasione non predice la durata del rivestimento. Il divano non si consuma in laboratorio: pesa anche la cucitura, la manutenzione, l’ambiente e il modo in cui viene usato."
      },
      {
        "type": "paragraph",
        "text": "Non confondere abrasione e pilling. Il pilling riguarda la formazione di piccoli grovigli superficiali; è una caratteristica diversa dalla resistenza allo sfregamento. La prova di solidità del colore alla luce risponde a un’altra domanda ancora. Se hai una finestra molto esposta, chiedi quest’ultimo dato e come è stato misurato; non dedurre la resistenza al sole dal numero di cicli di abrasione. Per uso domestico serve interpretare i dati senza trasformare le soglie di progetto in promesse sul singolo divano."
      },
      {
        "type": "paragraph",
        "text": "Chiedi se sono sfoderabili le sedute, lo schienale, i braccioli o tutta la struttura. Sono opzioni diverse. Verifica poi se la fodera rimovibile può essere lavata in casa o richiede un trattamento specifico: la presenza di una zip non certifica un lavaggio. Se pensi di ordinare una seconda fodera in futuro, chiedi come si identifica la misura corretta senza dare per scontata la disponibilità dello stesso colore o tessuto a distanza di anni."
      },
      {
        "type": "heading",
        "text": "Tre scene per capire dove cambia la scelta"
      },
      {
        "type": "paragraph",
        "text": "Nel primo esempio ipotetico un divano viene usato vicino a una portafinestra con sole nel pomeriggio. Pelle e tessuto sono entrambi gradevoli al tatto, ma per uno solo dei due il cliente ha in mano indicazioni chiare sulla luce e sulla cura. Il passo successivo non è concludere che l’altro materiale scolorirà: è chiedere informazioni comparabili, guardare entrambi i campioni nelle condizioni di casa e verificare quanto si può gestire l’esposizione della stanza."
      },
      {
        "type": "paragraph",
        "text": "Nel secondo esempio ci sono bambini e il divano è vicino al tavolo. Una famiglia confronta un tessuto dalla seduta sfoderabile con un rivestimento in pelle che ammette soltanto i trattamenti indicati nella propria scheda. Entrambi possono piacere, ma la scelta dipende dal tipo di versamenti, dal modo in cui la famiglia riesce a intervenire e da quali parti può rimuovere. «Lo pulirò subito con il metodo previsto» è più concreto di «basta passare un panno», se non si sa ancora quale panno e in quali condizioni."
      },
      {
        "type": "paragraph",
        "text": "Nel terzo esempio un animale sale ogni giorno sul divano. Non c’è un rivestimento che si possa promettere a prova di unghie. Per il tessuto osserva la struttura della superficie e le zone più esposte, senza strapparla con prove casalinghe. Per la pelle chiedi come la finitura tende a mostrare i segni e quali interventi sono previsti. In una casa in cui i segni di uso sono accettabili, il peso di questa voce può essere diverso rispetto a una casa in cui si desidera una superficie molto uniforme."
      },
      {
        "type": "heading",
        "text": "La prova colore: un campione in stanza vale più di uno schermo"
      },
      {
        "type": "paragraph",
        "text": "Se puoi portare a casa i campioni o rivederli nel tuo ambiente, orientali come sarebbero sul divano. Guardali sulla stessa parete, al mattino e con la luce artificiale che usi di sera. Accostali a pavimento, tende e cuscini, ma nota anche che cosa succede quando li guardi in piedi dalla porta. Una tinta fredda può sembrare gradevole isolata e meno adatta accanto alla luce calda del salotto. Non serve cambiare tutto: basta osservare come dialogano le superfici che restano."
      },
      {
        "type": "paragraph",
        "text": "Valuta l’effetto che vuoi ottenere e il residuo visivo più probabile. Su un fondo abbastanza uniforme una briciola o un pelo di colore opposto possono saltare all’occhio; su una trama mossa potrebbero notarsi meno, mentre una macchia resta comunque un problema diverso. Non usare il colore per compensare una manutenzione che non vuoi fare. Usa piuttosto il campione come ultima verifica dopo aver scelto materiali che sai gestire."
      },
      {
        "type": "heading",
        "text": "Porta due domande in showroom, poi fai scrivere il codice"
      },
      {
        "type": "paragraph",
        "text": "Porta una foto del punto in cui arriva più luce, un riferimento del pavimento o delle tende e l’elenco delle cose che succedono sul tuo divano. Chiedi di vedere al massimo due o tre alternative motivate. Per ciascuna annota codice, finitura o composizione, versione di cura, parti sfoderabili e dato pertinente al tuo uso. Se una risposta è ancora da confermare, segna la lacuna sullo stesso foglio invece di contare sulla memoria."
      },
      {
        "type": "paragraph",
        "text": "Da BeMade puoi preparare la visita nello showroom di Meda in Via Marco Polo 37 o in quello di Arcore in Via Felice Matteucci 50. Consulta la pagina della sede scelta per i dettagli e verifica in anticipo se il campione preciso è disponibile: non tutti i rivestimenti o le combinazioni si possono necessariamente vedere in una singola visita."
      },
      {
        "type": "paragraph",
        "text": "Prima dell’ordine ripeti a voce la descrizione completa del rivestimento e rintracciala nel preventivo. Il punto finale non è decretare un vincitore tra pelle e tessuto, ma poter spiegare perché una finitura o un tessuto preciso è adatto alla tua luce, al tuo modo di sederti e al tempo che dedicherai alla cura. Se riesci a farlo senza appoggiarti a slogan, hai trovato un confronto utile."
      },
      {
        "type": "heading",
        "text": "Visita e risorse utili"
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
            "label": "Come scegliere misure, seduta e configurazione del divano",
            "href": "/blog/come-scegliere-il-divano-perfetto"
          },
          {
            "label": "Leather Naturally: guida ai tipi di finitura della pelle (PDF in inglese)",
            "href": "https://www.leathernaturally.org/wp-content/uploads/2023/02/LN-Guide_to_leather_making_CONCISE-.pdf"
          },
          {
            "label": "Association for Contract Textiles: come interpretare le prove di abrasione (in inglese)",
            "href": "https://contracttextiles.org/performance-guidelines/abrasion-disclaimer/"
          },
          {
            "label": "Association for Contract Textiles: proprietà e prove dei tessuti (in inglese)",
            "href": "https://contracttextiles.org/performance-guidelines/"
          }
        ]
      }
    ],
    "relatedProduct": { name: "CHESTERFIELD", image: chesterfieldImg }
  },
  {
    "slug": "pulizia-manutenzione-divano-tessuto",
    "title": "Come pulire un divano in tessuto senza lasciare aloni",
    "excerpt": "Polvere, macchie e fodere: come leggere la scheda del tessuto, scegliere il trattamento e capire quando fermarsi per non lasciare aloni.",
    "category": "Cura e Manutenzione",
    "image": "/blog-media/pulizia-manutenzione-divano-tessuto-guida.webp",
    "imageAlt": "Panno bianco tenuto sopra la seduta di un divano in tessuto chiaro.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-10-28",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Se rovesci qualcosa sul divano in tessuto, assorbi subito il liquido in superficie con un panno bianco pulito, senza strofinare né bagnare nuovamente la zona. Se il rivestimento è asciutto e vuoi semplicemente ravvivarlo, comincia togliendo la polvere con l’accessorio adatto, se previsto dal produttore. Prima di introdurre acqua, detergenti o vapore, leggi la scheda del tuo rivestimento. La parola «tessuto» non basta: cotone, velluto, microfibra e intrecci misti possono avere indicazioni diverse, anche quando due divani si assomigliano."
      },
      {
        "type": "paragraph",
        "text": "La pulizia di tutti i giorni, lo smacchiamento e il lavaggio della fodera non sono tre versioni dello stesso lavoro. La prima toglie ciò che si deposita sulla superficie; la seconda interviene su uno sporco circoscritto; la terza interessa una parte intera e dipende da come è costruita. Separarle è il modo più semplice per evitare che una piccola macchia diventi un alone grande quanto il cuscino. Se non riesci a riconoscere il tessuto o a recuperare le istruzioni, limita l’intervento alla rimozione dello sporco superficiale e chiedi indicazioni."
      },
      {
        "type": "heading",
        "text": "Prima di pulire, scopri esattamente che cosa hai sul divano"
      },
      {
        "type": "paragraph",
        "text": "Cerca l’etichetta sotto uno dei cuscini, nel libretto di uso e manutenzione o sulla scheda abbinata all’ordine. Prendi nota del nome o del codice del rivestimento, non soltanto della variante di colore. Una descrizione come «sabbia», «effetto lino» o «vellutato» aiuta a ricordare l’aspetto, ma non identifica il trattamento adatto. Se l’etichetta riguarda la sola fodera, verifica anche le istruzioni del divano: imbottitura, cuciture e parti fisse non seguono necessariamente le medesime regole."
      },
      {
        "type": "paragraph",
        "text": "Una cerniera non è un via libera per mettere la fodera in lavatrice. Alcune cerniere servono al montaggio o alla manutenzione da parte del produttore. Anche quando il rivestimento è sfoderabile, l’etichetta può richiedere lavaggio professionale, un programma preciso o condizioni specifiche di asciugatura. Non estendere alle parti fisse ciò che è permesso per la seduta. Se il libretto e l’etichetta sembrano in contrasto, conserva una foto di entrambi e chiedi una conferma prima di scegliere il trattamento più comodo."
      },
      {
        "type": "paragraph",
        "text": "Il simbolo o la temperatura più evidente non è tutta l’istruzione. Controlla se l’indicazione si riferisce a lavaggio a macchina, lavaggio a mano o pulizia a secco, e leggi anche i limiti relativi a candeggio, centrifuga, asciugatura e stiratura. Non indovinare il significato di un simbolo sbiadito. La documentazione del modello o del rivestimento ha più valore di una tabella generica trovata cercando il nome del colore."
      },
      {
        "type": "heading",
        "text": "La routine leggera: meno polvere, meno interventi aggressivi"
      },
      {
        "type": "paragraph",
        "text": "Se il produttore lo consente, aspira regolarmente con una bocchetta per imbottiti e una potenza compatibile con il rivestimento. Passa senza premere sulle zone più usate, vicino alle cuciture e nello spazio tra seduta e schienale. Evita accessori rigidi o spazzole motorizzate quando le istruzioni non ne prevedono l’uso. Se un tessuto a pelo cambia colore quando cambi direzione, guarda come si comporta alla luce: l’orientamento delle fibre può far sembrare più scura una zona perfettamente pulita."
      },
      {
        "type": "paragraph",
        "text": "La frequenza dipende da come vivi la stanza. In un salotto usato tutti i giorni, vicino a una strada trafficata o con un animale che sale spesso sul divano, controllare settimanalmente i punti più esposti è un buon promemoria, non un obbligo di lavaggio. In una stanza meno usata può bastare osservare quando polvere, peli e briciole iniziano ad accumularsi. Più semplice è la routine, più è facile seguirla senza ricorrere a prodotti fuori indicazione."
      },
      {
        "type": "paragraph",
        "text": "Usa un accessorio pulito e dedicato quando possibile. La stessa spazzola passata sul pavimento può riportare sul rivestimento residui che non vedi. Se i cuscini sono mobili, sollevali senza tirare le cuciture e rimontali nella posizione prevista. Non girare sistematicamente un cuscino sagomato che ha lati diversi: segui quello che è previsto dal produttore. Piccoli gesti regolari contano più di un unico trattamento energico a fine stagione."
      },
      {
        "type": "heading",
        "text": "Una macchia fresca: cosa fare prima di prendere il detergente"
      },
      {
        "type": "paragraph",
        "text": "Con un liquido appena caduto, appoggia il panno bianco assorbente sulla zona e sollevalo, utilizzando una parte pulita a ogni passaggio. Non allargare la macchia trascinando il panno. Se ci sono frammenti visibili, sollevali delicatamente senza spingerli nella trama e rimuovi il residuo secco con il metodo previsto per quel tessuto. Fermati prima di applicare qualsiasi soluzione: un caffè, un unto e un segno d’inchiostro non richiedono necessariamente la stessa procedura."
      },
      {
        "type": "paragraph",
        "text": "Se la scheda consente un trattamento specifico, provalo prima in un punto nascosto e lascia asciugare la prova prima di valutarla. Guarda se cambia il colore, se il tessuto diventa più rigido, se resta un bordo o se il panno raccoglie colore. Non considerare riuscita una prova solo perché la zona è ancora umida e sembra più uniforme. Se noti una differenza, non ripetere sull’area visibile. Non mescolare prodotti e non rincorrere l’alone con passaggi sempre più estesi."
      },
      {
        "type": "paragraph",
        "text": "Pensa a due situazioni. Se qualche goccia cade su un cuscino e viene assorbita prima di penetrare, è sensato fermarsi, osservare e leggere la scheda. Se un bicchiere si svuota lungo una cucitura e il liquido arriva nella seduta, non trattarlo come una macchia che interessa soltanto il tessuto: segnala dove è entrato, quanto era il liquido e se la parte sottostante si è bagnata. Per chi deve aiutarti, questa distinzione vale più del nome del prodotto che avevi a portata di mano."
      },
      {
        "type": "heading",
        "text": "Fodera sfoderabile, vapore e lavaggio: decidi senza improvvisare"
      },
      {
        "type": "paragraph",
        "text": "Se la fodera può essere lavata a casa secondo le istruzioni, prima di sfilarla fotografa come si appoggia negli angoli, dove passano le cerniere e quali parti possono essere rimosse. Segui le indicazioni su programma e asciugatura, senza aumentare la temperatura per ottenere un risultato più rapido. L’obiettivo non è solo togliere lo sporco: la fodera deve tornare sul cuscino senza alterare forma, colore o aderenza. Evita il rimontaggio quando il rivestimento non è ancora asciutto, a meno che il produttore preveda espressamente una procedura diversa."
      },
      {
        "type": "paragraph",
        "text": "Su un rivestimento fisso non estendere una pulizia umida a tutto il divano solo perché un piccolo punto è venuto bene. Un trattamento esteso coinvolge superfici, cuciture e zone con maggiore difficoltà di asciugatura. Se sospetti sporco diffuso o residui di detergenti precedenti, chiedi una valutazione professionale. Quando parli con chi interviene, spiega che cosa hai già provato e su quale parte: una macchia non trattata e una passata con diversi prodotti non sono lo stesso punto di partenza."
      },
      {
        "type": "paragraph",
        "text": "Non usare la macchina a vapore come soluzione predefinita. Il calore e l’umidità non sono compatibili con tutti i rivestimenti e trapassano più facilmente nei bordi e nelle cuciture. Anche una macchina a estrazione, che introduce e recupera liquido, richiede una procedura compatibile con il materiale e la struttura. I consigli dei produttori tessili sulle loro collezioni aiutano a capire il metodo, ma non autorizzano automaticamente lo stesso intervento su altri divani."
      },
      {
        "type": "heading",
        "text": "Togliere una macchia non significa correggere ogni segno"
      },
      {
        "type": "paragraph",
        "text": "Osserva il rivestimento da lontano e a luce naturale. Se una zona cambia aspetto quando la guardi dall’altro lato, potrebbe dipendere dalla direzione del pelo o dalla luce, non da una macchia. Se è più chiara anche a tessuto asciutto e da varie angolazioni, confronta una parte esposta al sole o al contatto con una protetta. Non cercare di uniformare una possibile differenza di colore bagnando il resto del divano. Fai due foto nelle stesse condizioni e chiedi quale controllo ha senso."
      },
      {
        "type": "paragraph",
        "text": "Se compaiono pallini, un filo tirato o una cucitura che si apre, il problema non si risolve aggiungendo detergente. Non strappare il filo e non tagliare vicino a una cucitura senza indicazioni. Se il rivestimento è chiaro e noti colore trasferito da jeans o copridivani, informa chi ti assiste prima di usare uno smacchiatore generico. L’origine del segno è la prima domanda utile, non l’estetica del flacone che lo promette invisibile."
      },
      {
        "type": "heading",
        "text": "Un esempio utile: la seduta più usata non si sporca tutta allo stesso modo"
      },
      {
        "type": "paragraph",
        "text": "Immagina che il tuo posto abituale sia quello vicino al tavolino. Sul bracciolo c’è un punto più scuro dove appoggi la mano; sul cuscino c’è un segno comparso dopo una bevanda; tra seduta e schienale trovi briciole. Non trattare i tre punti insieme. Registra prima che cosa sai: le briciole sono sporco superficiale, la bevanda ha un evento preciso, il bracciolo si è modificato gradualmente. Per il primo caso può bastare la routine prevista; per il secondo conta la compatibilità dello smacchiamento. Per il terzo serve capire se si tratta di deposito, cambio della direzione del pelo o usura."
      },
      {
        "type": "paragraph",
        "text": "Un dettaglio che aiuta è fotografare il lato utilizzato e quello meno utilizzato con la stessa luce, senza filtri. Se una fodera può essere pulita secondo etichetta, chiedi come gestire il confronto con le parti fisse o con i cuscini che non stai trattando. L’obiettivo non è far sembrare nuovo solo un quadrato di tessuto: è evitare un intervento casuale che produca contrasti ancora più evidenti. Un professionista può valutare la situazione meglio se gli dici che cosa è cambiato di recente e che cosa non hai ancora toccato."
      },
      {
        "type": "heading",
        "text": "La scheda da tenere a portata di mano"
      },
      {
        "type": "paragraph",
        "text": "Annota modello, codice del rivestimento, parti sfoderabili e metodo approvato. Aggiungi il recapito del produttore o del rivenditore e, se scatta un incidente, una foto e la sostanza che pensi sia caduta. Se stai scegliendo un nuovo divano, chiedi una scheda di manutenzione per il tessuto esatto che stai guardando e fatti spiegare la differenza tra un trattamento superficiale e la possibilità di lavare la fodera. «Facile da pulire» non significa necessariamente «lavabile a macchina»."
      },
      {
        "type": "paragraph",
        "text": "Nei punti vendita BeMade di Meda e Arcore puoi portare una foto dell’etichetta o usare le domande di questa guida quando confronti due rivestimenti. Prima di andare, consulta le informazioni delle singole sedi. Se invece vuoi solo evitare il prossimo incidente, tieni a portata un panno bianco pulito, conserva la scheda del tessuto nel telefono e ricorda la sequenza: assorbi, identifica, poi tratta solo se il tuo rivestimento lo permette."
      },
      {
        "type": "heading",
        "text": "Fonti e showroom"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Kvadrat: guida alla manutenzione dei tessuti per imbottiti",
            "href": "https://www.kvadrat.dk/en/upholstery-textiles/how-to-clean-upholstery"
          },
          {
            "label": "Libretto informativo BeMade (PDF)",
            "href": "https://www.bemade.it/1758/imgs/pdf/BEMADE_LIBRETTO-INFORMATIVO-PDF.pdf"
          },
          {
            "label": "Showroom BeMade a Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade ad Arcore",
            "href": "/showroom-arcore"
          }
        ]
      }
    ],
    "relatedProduct": { name: "VENERE", image: venereImg }
  },
  {
    "slug": "divano-pelle-cura-nel-tempo",
    "title": "Come curare un divano in pelle: pulizia, sole e macchie",
    "excerpt": "Come prendersi cura del divano in pelle, riconoscere la finitura e distinguere patina, trasferimento di colore e danni superficiali.",
    "category": "Cura e Manutenzione",
    "image": "/blog-media/divano-pelle-cura-nel-tempo-guida.webp",
    "imageAlt": "Dettaglio della cucitura di un divano in pelle color cognac.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un modello BeMade né uno showroom reale.",
    "date": "2026-10-12",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Per mantenere un divano in pelle, spolvera delicatamente con un panno bianco morbido e asciutto se il produttore lo prevede, proteggi il rivestimento dal sole diretto e usa solo i prodotti indicati per la sua finitura. Se cade un liquido, assorbilo subito senza strofinare. Non applicare creme, sapone o solventi finché non hai identificato il rivestimento. Pelle pigmentata, anilina, semi-anilina e nabuk non reagiscono allo stesso modo: l’aspetto liscio o opaco non basta per scegliere un trattamento."
      },
      {
        "type": "paragraph",
        "text": "La cura comincia con un’osservazione, non con un flacone. Un cambiamento lento nelle zone che tocchi tutti i giorni, una striscia di colore trasferito e una screpolatura recente richiedono tre domande diverse. Per capire che cosa puoi fare a casa, tieni a portata il libretto, il codice del rivestimento e una foto scattata a luce naturale. Se mancano le istruzioni, non fare una prova con una goccia d’acqua per identificare la pelle: l’esperimento stesso potrebbe lasciarla segnata."
      },
      {
        "type": "heading",
        "text": "Prima di tutto, identifica la finitura"
      },
      {
        "type": "paragraph",
        "text": "Su una pelle pigmentata, la colorazione superficiale è più uniforme e la finitura aiuta a proteggere il rivestimento, ma non lo rende impermeabile. L’anilina lascia in genere più leggibili i caratteri naturali della pelle ed è spesso più sensibile ai liquidi e al trasferimento di colore. La semi-anilina abbina un aspetto naturale a una finitura più protettiva, con caratteristiche che cambiano da prodotto a prodotto. Il nabuk ha una superficie vellutata che richiede indicazioni dedicate."
      },
      {
        "type": "paragraph",
        "text": "Queste descrizioni servono per fare domande, non per assegnare una categoria guardando il divano da lontano. Un colore uniforme non dimostra che la pelle abbia una determinata protezione. Anche la sensazione al tatto può dipendere dalla finitura. Chiedi che cosa significa la denominazione usata nella tua scheda e se c’è una distinzione tra tipo di pelle, finitura e nome commerciale. Le etichette del modello e le indicazioni di chi lo ha realizzato prevalgono su una guida generale."
      },
      {
        "type": "paragraph",
        "text": "Ricostruisci la storia del divano se lo hai ricevuto da un’altra persona o non hai più l’ordine. Chiedi quando è entrato in casa e se è stato trattato con detergenti, oli o prodotti di ripristino. Fai una foto della parte esposta e di una zona poco usata. Queste informazioni non certificano la finitura, ma aiutano il produttore o un professionista a capire se quel segno era già presente e quale intervento è ragionevole valutare."
      },
      {
        "type": "heading",
        "text": "La routine normale: togliere la polvere, non lucidare a tutti i costi"
      },
      {
        "type": "paragraph",
        "text": "Controlla braccioli, cuciture e spazio tra seduta e schienale. Se le istruzioni lo permettono, passa un panno bianco morbido e asciutto, senza premere o insistere quando incontri un segno che non viene via. Il panno deve essere pulito anche se sembra innocuo: una piega che trattiene polvere o briciole può agire da abrasivo. Alcuni produttori ammettono una bocchetta morbida per i residui secchi; non usare un accessorio duro direttamente sulla superficie, né un metodo non prescritto."
      },
      {
        "type": "paragraph",
        "text": "Attenzione ai prodotti che promettono di nutrire qualunque pelle. Una crema compatibile con una determinata rifinizione può modificare tono o lucentezza di un’altra. Balsami per scarpe, oli alimentari e salviette detergenti non sono sostituti della procedura indicata. Non occorre passare un prodotto ogni volta che il divano sembra opaco: prima chiediti se stai vedendo polvere, un cambiamento naturale o residui di applicazioni precedenti."
      },
      {
        "type": "paragraph",
        "text": "Se il manuale prevede espressamente un prodotto di manutenzione, rispetta quantità, frequenza, modalità di applicazione e tempi previsti. Non scegliere il trattamento dal solo colore del divano e non ripetere una passata per correggere subito una differenza ancora umida. Se il metodo prevede una prova nascosta, falla con la procedura indicata, aspetta che sia asciutta e confronta la zona a luce naturale. Alla comparsa di rigidità, trasferimento di colore o un bordo visibile, fermati."
      },
      {
        "type": "heading",
        "text": "La posizione nella stanza conta quanto la pulizia"
      },
      {
        "type": "paragraph",
        "text": "Osserva il salotto al mattino e nel pomeriggio. Una porzione del bracciolo può ricevere sole diretto per molto tempo mentre il resto della seduta è all’ombra. Prima di acquistare un prodotto contro lo scolorimento, considera se puoi schermare la luce o modificare la posizione senza ostacolare gli spazi di passaggio. La luce diffusa in una stanza e la striscia di sole che torna ogni giorno sullo stesso cuscino sono condizioni diverse."
      },
      {
        "type": "paragraph",
        "text": "Considera anche l’aria calda che arriva da un termosifone, un camino o una bocchetta. Le distanze raccomandate variano: non usare una misura trovata sul libretto di un altro prodotto come se valesse per il tuo. Se non puoi cambiare posizione, chiedi al produttore quali misure di protezione sono appropriate. Per asciugare una zona interessata da un liquido, non usare calore diretto o phon per accelerare. Rispetta invece la procedura prevista per quella pelle."
      },
      {
        "type": "paragraph",
        "text": "Tessuti e abiti possono lasciare colore per contatto. Se usi una coperta intensa su una pelle chiara, verifica che sia appropriata e controlla periodicamente la zona sottostante. Fai attenzione anche agli oggetti appoggiati sempre nello stesso punto, per esempio una borsa con parti metalliche rigide. Prevenire un segno ripetuto costa meno fatica che tentare di uniformare una superficie una volta che il cambiamento è evidente."
      },
      {
        "type": "heading",
        "text": "Un liquido, una striscia, una screpolatura: non trattarli insieme"
      },
      {
        "type": "paragraph",
        "text": "Se hai rovesciato una bevanda, assorbi con un panno bianco asciutto tamponando con delicatezza. Prendi una parte pulita del panno quando quella usata è umida. Non allargare la zona e non inseguire la traccia con acqua o alcool. Se la bevanda è filtrata in una cucitura o è caduta in quantità importante, informa il produttore: non stai più osservando soltanto una superficie. Dì che cosa è caduto, quanto tempo è trascorso e che cosa hai fatto finora."
      },
      {
        "type": "paragraph",
        "text": "Immagina una pelle chiara con un’ombra blu sul bordo della seduta, dove si appoggiano spesso i jeans. Il colore potrebbe essere trasferito dal tessuto, ma la scelta del trattamento non si ricava dalla sola fotografia. Non tentare di cancellarlo con una gomma, un solvente o una spugna abrasiva. Osserva dopo la rimozione della polvere, se consentita, e verifica con chi conosce la finitura. Se l’ombra ritorna nello stesso punto, guarda cosa entra in contatto con la seduta prima di pensare a un secondo prodotto."
      },
      {
        "type": "paragraph",
        "text": "Una screpolatura, una pellicola che si solleva o un’area appiccicosa non sono semplicemente sporco. In questi casi evita di applicare una crema nella speranza di ricomporre la superficie. Segna il perimetro del problema con una foto, non con un nastro adesivo appoggiato sulla pelle, e controlla se la zona è vicina a una fonte di calore o a un punto di attrito. Serve una valutazione sul materiale e sui trattamenti precedenti: una pulizia domestica potrebbe rendere più difficile interpretare il danno."
      },
      {
        "type": "heading",
        "text": "Patina o danno? Guarda come è cambiata la superficie"
      },
      {
        "type": "paragraph",
        "text": "Su alcune pelli, con l’uso e il tempo si possono rendere più evidenti tonalità o zone con una lucentezza diversa. Questo non significa che qualsiasi segno debba essere accettato come patina, né che tutto vada riportato al colore iniziale. Distingui la comparsa graduale nei punti di contatto, un cambiamento netto sul lato più soleggiato e un segno che coincide con un’operazione di pulizia. Descrivere la sequenza aiuta più che cercare un’etichetta definitiva."
      },
      {
        "type": "paragraph",
        "text": "Per confrontare le foto, scattale da lontano e da vicino alla stessa ora e senza filtri, includendo se possibile un pannello meno usato. Non provare a uniformare la parte chiara trattando tutta la seduta. Se il divano ha elementi staccabili, non scambiarli senza verificare che siano davvero progettati per essere usati nello stesso modo. È preferibile conservare un riferimento non trattato così chi ti assiste può confrontare il comportamento di due zone."
      },
      {
        "type": "heading",
        "text": "Un esempio: il salotto è luminoso soltanto da un lato"
      },
      {
        "type": "paragraph",
        "text": "Un divano color cognac è vicino alla portafinestra. Il lato rivolto alla luce sembra più chiaro, mentre il bracciolo del posto abituale è più lucido. Prima di pensare a una differenza di qualità tra le due parti, osserva quando le condizioni cambiano e come usi ciascuna seduta. Sposta, se possibile, la tenda durante le ore di sole diretto e confronta le foto nel tempo. Non aspettarti di recuperare il colore con una crema generica: ridurre un’esposizione futura e ripristinare un colore già cambiato sono due lavori diversi."
      },
      {
        "type": "paragraph",
        "text": "Se scegli un divano per la stessa stanza, racconta al consulente quanto sole prende la seduta e come è disposta rispetto alle fonti di calore. La domanda non è «quale pelle non cambia mai», ma «come si comporta questa finitura in una stanza come la mia e quali indicazioni mi lasci per mantenerla?». Uscirai con un criterio più utile di una semplice preferenza per una tinta."
      },
      {
        "type": "heading",
        "text": "Le domande giuste prima dell’acquisto e quando serve aiuto"
      },
      {
        "type": "paragraph",
        "text": "Prima dell’acquisto chiedi il nome della finitura, la scheda di manutenzione e cosa fare in caso di liquido o trasferimento di colore. Porta la foto della posizione prevista: dove batte la luce, quanto è vicino il riscaldamento e quali posti saranno i più usati. Guarda il campione se possibile con una luce simile a quella di casa, ma non estrapolare la sua tolleranza ai liquidi da una dimostrazione su un altro rivestimento. Chiedi quali verifiche e prodotti si applicano esattamente alla variante che ti interessa."
      },
      {
        "type": "paragraph",
        "text": "Quando il divano è già in casa, conserva il riferimento dell’ordine e le istruzioni insieme. Se vedi un cambio rapido, il danno si allarga o hai già provato più prodotti, fermati e richiedi una valutazione indicando i fatti: finitura dichiarata, tipo di segno, superficie asciutta o bagnata, trattamenti già tentati. Una sequenza di interventi casuali può confondere il risultato. Una foto e un elenco breve aiutano chi ti risponde a dirti qual è il prossimo passo sensato."
      },
      {
        "type": "paragraph",
        "text": "Nelle sedi BeMade di Meda e Arcore puoi usare questa guida per confrontare campioni e chiedere la scheda della finitura specifica, verificando prima le informazioni della sede se intendi fare una visita. Se cerchi una regola da ricordare a casa, eccola: polvere con delicatezza, sole diretto sotto controllo, liquidi tamponati subito, prodotti soltanto quando il produttore li indica. I cambiamenti che non riesci a riconoscere meritano un controllo, non un trattamento più forte."
      },
      {
        "type": "heading",
        "text": "Fonti e showroom"
      },
      {
        "type": "links",
        "items": [
          {
            "label": "Natuzzi Italia: guida di cura e manutenzione, per tipo di pelle (PDF)",
            "href": "https://static.natuzzi.com/production/files/CARE_MAINTENANCE_NATUZZI_ITALIA.pdf"
          },
          {
            "label": "Libretto informativo BeMade (PDF)",
            "href": "https://www.bemade.it/1758/imgs/pdf/BEMADE_LIBRETTO-INFORMATIVO-PDF.pdf"
          },
          {
            "label": "Showroom BeMade a Meda",
            "href": "/showroom-meda"
          },
          {
            "label": "Showroom BeMade ad Arcore",
            "href": "/showroom-arcore"
          }
        ]
      }
    ],
    "relatedProduct": { name: "LEGEND", image: legendImg }
  },
  {
    "slug": "dal-legno-al-salotto-artigianato-bemade",
    "title": "Dal legno al salotto: come valutare un divano artigianale",
    "excerpt": "Struttura, sostegno, rivestimento e cuciture: cosa osservare in showroom per confrontare il divano esposto con quello che vuoi ordinare.",
    "category": "Artigianato",
    "image": "/blog-media/dal-legno-al-salotto-artigianato-bemade-guida.webp",
    "imageAlt": "Mani al banco da lavoro accanto al rivestimento di una seduta in tessuto chiaro.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un prodotto o uno showroom BeMade.",
    "date": "2026-09-30",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Un divano artigianale si valuta meglio seguendo il percorso delle decisioni: dalla configurazione che hai davanti in showroom alla scheda di quello che vuoi ordinare. Non basta vedere una cucitura dritta o sentire che la seduta è morbida. Bisogna capire che cosa hai provato, che cosa sarà uguale nel tuo ordine e come saranno documentate le differenze. Struttura, sostegno, rivestimento e finiture contribuiscono al risultato insieme. In questa guida le usiamo per costruire un confronto pratico, non una classifica di materiali."
      },
      {
        "type": "paragraph",
        "text": "BeMade presenta sul proprio sito la produzione di divani artigianali e la possibilità di scegliere soluzioni su misura. Questa è la descrizione pubblica del marchio. Per sapere come è costruito un modello o che cosa si può modificare, chiedi sempre conferma per la configurazione esatta: due divani con lo stesso nome possono essere presentati con rivestimenti, moduli o accessori differenti. Una visita a Meda o ad Arcore è utile se permette di trasformare una preferenza in una richiesta che un’altra persona saprebbe leggere e riconoscere."
      },
      {
        "type": "heading",
        "text": "Dal disegno alla struttura: cosa farsi spiegare"
      },
      {
        "type": "paragraph",
        "text": "Un divano inizia con un insieme di vincoli. Deve occupare un certo spazio, sostenere le persone che lo usano e convivere con gesti quotidiani come alzarsi, spostare un cuscino o raggiungere una presa. Le parti che non si vedono possono essere difficili da giudicare a occhio; chiedere come sono definite è più utile di un confronto fondato su una sola etichetta. Parti dalla disposizione proposta, poi chiedi quali componenti e giunzioni sono descritti nella scheda della variante esposta e in quella che vuoi ordinare."
      },
      {
        "type": "paragraph",
        "text": "Per esempio, un divano a due posti privo di meccanismi e una composizione angolare con più moduli possono chiedere verifiche diverse. Nella seconda interessano anche gli allineamenti, le giunzioni tra elementi e la stabilità del risultato montato. Chiedi come si riconoscono i moduli in un disegno, in quale ordine si compongono e che cosa determina l’ingombro finale. Non serve prescrivere come deve lavorare chi lo costruisce. Serve distinguere le scelte che puoi fare da quelle già definite dal sistema."
      },
      {
        "type": "paragraph",
        "text": "Se ti mostrano un campione di materiale, chiedi a quale parte corrisponde. Un pezzetto di legno appoggiato sul tavolo non dice da solo come sono fatti traversi, giunti o zone di raccordo. Anche la sensazione di solidità del campione non sostituisce la scheda del prodotto. Se una caratteristica incide sulla scelta, chiedi che venga descritta nel documento commerciale in modo leggibile, con le eventuali condizioni applicabili. Evita promesse generiche sul numero di anni che il divano dovrebbe durare senza conoscere uso e manutenzione."
      },
      {
        "type": "heading",
        "text": "Sostegno e imbottitura: prova, poi dai un nome a ciò che senti"
      },
      {
        "type": "paragraph",
        "text": "Quando ti siedi, distingui il primo contatto da quello che succede dopo qualche minuto. Una seduta può sembrarti accogliente subito e farti poi desiderare più sostegno; un’altra può apparire compatta ma facilitarti quando ti alzi. Prova con la schiena appoggiata e con i piedi a terra, poi nella posizione che usi di solito a casa. Se condividi il divano, ripeti il confronto con chi lo usa: la stessa profondità può risultare comoda a una persona e troppo abbondante a un’altra."
      },
      {
        "type": "paragraph",
        "text": "Anziché chiedere semplicemente quale seduta sia migliore, descrivi che cosa ti serve. «Mi piace appoggiare tutta la schiena ma vorrei alzarmi senza spingere troppo sui braccioli» è un’indicazione più concreta di «lo voglio comodo». Se il cuscino dell’esemplare esposto è diverso da quello previsto dal preventivo, chiedi in che cosa cambia la configurazione e se puoi provare un esempio più vicino. Non aspettarti che un piccolo campione di imbottitura riproduca il comportamento dell’intero insieme."
      },
      {
        "type": "paragraph",
        "text": "Se il divano ha elementi regolabili o mobili, prova ciascuna posizione utile, non soltanto quella fotografata. Osserva dove vanno cuscini, plaid e oggetti vicini durante il movimento. Considera anche chi potrebbe trovare scomodo quel gesto. Chiedi quali parti rimangono accessibili per la pulizia quotidiana e come si consultano le istruzioni del modello. Una finitura gradevole conta, ma conta anche poter usare il divano senza dover ogni volta riconfigurare la stanza."
      },
      {
        "type": "heading",
        "text": "Il rivestimento: dal campione steso alla superficie vera"
      },
      {
        "type": "paragraph",
        "text": "Una stoffa vista in piano su un piccolo rettangolo è diversa dalla stessa stoffa tesa su un bracciolo curvo o appoggiata sullo schienale. Sui raccordi si notano ombre e direzione della trama; sui cuscini ampi si vede come il colore reagisce vicino agli altri tessuti. Chiedi di osservare il campione più grande disponibile in verticale e in orizzontale. Confrontalo con il pavimento, le tende o una foto scattata a casa, ricordando che la fotografia non è sufficiente per confermare il colore."
      },
      {
        "type": "paragraph",
        "text": "Fatti indicare il codice esatto del rivestimento, non soltanto il nome della famiglia. Se vuoi combinare due materiali, chiedi dove comparirà ciascuno e come sarà realizzato il passaggio. Per disegni grandi o trame direzionali, domanda come vengono orientate sulle diverse superfici e che cosa è realistico aspettarsi vicino a uno spigolo. Non attribuire a una sola fotografia una precisione che non ha. È più efficace annotare la scelta e conservare l’identificazione del campione previsto per l’ordine."
      },
      {
        "type": "paragraph",
        "text": "La manutenzione entra qui nella scelta. Se hai esigenze precise, chiedi le istruzioni del rivestimento scelto prima di decidere, anche quando il materiale ha un nome commerciale rassicurante. Sfoderabile non equivale automaticamente a lavabile in lavatrice, e un’indicazione generica per il tessuto non vale per ogni parte del divano. Chiedi come si interviene sulle parti non removibili e che cosa è indicato per eventuali macchie, senza presumere che uno stesso trattamento sia adatto a materiali diversi."
      },
      {
        "type": "heading",
        "text": "Cuciture e dettagli che vale la pena osservare"
      },
      {
        "type": "paragraph",
        "text": "Guarda il divano da vicino e poi dal punto in cui lo vedrai normalmente. Un bordo può essere discreto quando osservi un piccolo tratto e diventare importante lungo un’intera seduta. Una cucitura in contrasto può evidenziare il disegno, mentre una più vicina al tono del rivestimento può far emergere soprattutto la forma. Non esiste un risultato universalmente superiore. Chiedi di vedere come un dettaglio continua sul frontale, vicino ai braccioli e verso la parte posteriore, specialmente se il divano dividerà due ambienti."
      },
      {
        "type": "paragraph",
        "text": "Controlla i punti che per la tua stanza restano in vista. Se il divano sarà a centro stanza, il retro entra nel progetto quanto il fronte. Se avrà un lato accostato a una libreria, osserva quanto spazio resta vicino al bracciolo e come puoi raggiungerlo per pulire. Annotare queste cose prima dell’ordine evita di valutare un manufatto soltanto dalla prospettiva del catalogo, che potrebbe essere diversa da quella che avrai ogni giorno dalla porta o dal tavolo."
      },
      {
        "type": "heading",
        "text": "Un esempio: la stessa forma, due richieste diverse"
      },
      {
        "type": "paragraph",
        "text": "Immagina due famiglie che apprezzano lo stesso divano esposto. Una lo mette di fronte alla televisione, l’altra lo usa come limite tra soggiorno e zona pranzo. Nel primo caso la domanda principale può riguardare l’appoggio della schiena e la distanza dal tavolino. Nel secondo possono pesare di più la vista del retro e il passaggio intorno ai moduli. La forma di partenza è la stessa, ma le due schede d’ordine non dovrebbero essere copiate l’una dall’altra."
      },
      {
        "type": "paragraph",
        "text": "Per la prima famiglia potresti scrivere quali persone hanno provato la seduta, se vogliono lo stesso sostegno e che spazio libero intendono mantenere davanti. Per la seconda, aggiungeresti la disposizione vista dalla zona pranzo, i lati visibili e la posizione delle eventuali giunzioni. Entrambe dovrebbero indicare il codice del rivestimento, il lato dei moduli e quali dettagli sono ancora da confermare. Si tratta di esempi inventati, non di configurazioni disponibili o di un servizio promesso per ogni modello."
      },
      {
        "type": "heading",
        "text": "Prima della conferma: confronta tre cose sullo stesso foglio"
      },
      {
        "type": "paragraph",
        "text": "Tieni insieme la versione provata, il disegno o la descrizione ricevuta e la configurazione richiesta. Segna differenze esplicite: una profondità diversa, un piedino diverso, un rivestimento con un altro codice. Chiedi di distinguere una preferenza non definitiva da una scelta che deve essere mantenuta. Leggi anche cosa succede se un dettaglio va confermato dopo un rilievo o dopo l’approvazione del campione. Una buona domanda finale è: «Se consegnassi questo foglio a un’altra persona, capirebbe esattamente quale divano sto ordinando?»."
      },
      {
        "type": "paragraph",
        "text": "Infine, separa ciò che riguarda l’oggetto da ciò che riguarda la consegna e l’assistenza. Le misure dei colli e l’accesso alla stanza non si deducono dalle dimensioni del divano montato. Istruzioni, modalità di consegna e condizioni commerciali vanno chieste per l’ordine concreto, non ricavate dalla descrizione generale di un articolo. Porta le foto e le misure nei punti vendita BeMade di Meda e Arcore quando vuoi fare un confronto in presenza. L’obiettivo della visita non è imparare a costruire un divano: è poter spiegare che cosa hai scelto e perché."
      },
      {
        "type": "heading",
        "text": "Come tenere traccia delle scelte dopo la visita"
      },
      {
        "type": "paragraph",
        "text": "Riprendi gli appunti quando sei a casa e puoi guardare il salotto. Segna un dettaglio che vuoi sicuramente mantenere, uno su cui sei ancora indeciso e una domanda da riportare in showroom. Per esempio, potresti confermare la vista del retro e il colore del filato, ma lasciare aperto il lato della penisola finché non hai ricontrollato la portafinestra. Se un secondo preventivo propone un’altra configurazione, confronta nello stesso ordine struttura dichiarata, tipo di seduta, codice del rivestimento e parti in vista. Così un prezzo diverso non sembra automaticamente un affare o un sovrapprezzo: puoi capire quali scelte sono state davvero preventivate e quali devono ancora essere discusse."
      },
      {
        "type": "paragraph",
        "text": "Puoi fare lo stesso anche quando non scegli subito. Conserva la data della visita e la versione del disegno, così quando riprendi il progetto sai che cosa era stato provato. Se nel frattempo cambia un arredo fisso o arriva un nuovo campione, aggiorna solo la parte interessata e ricontrolla le domande ancora aperte."
      },
      {
        "type": "heading",
        "text": "Showroom e risorse"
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
            "label": "BeMade: produzione artigianale e proposte su misura",
            "href": "https://www.bemade.it/"
          }
        ]
      }
    ],
    "relatedProduct": { name: "HARVARD", image: harvardImg }
  },
  {
    "slug": "tendenze-colore-salotto-2026",
    "title": "Colori del salotto 2026: tre palette da provare a casa",
    "excerpt": "Oliva e avorio, sabbia e ruggine, oppure blu polveroso e grigio pietra: come scegliere divano e palette con la luce reale di casa.",
    "category": "Tendenze & Design",
    "image": "/blog-media/tendenze-colore-salotto-2026-guida.webp",
    "imageAlt": "Divano verde oliva, pareti beige e campioni di tessuto su un tavolino in legno.",
    "imageCaption": "Immagine illustrativa generata con IA: non raffigura un prodotto o uno showroom BeMade.",
    "date": "2026-09-15",
    "updatedAt": "2026-12-14",
    "readTime": 8,
    "content": [
      {
        "type": "paragraph",
        "text": "Per scegliere i colori del salotto nel 2026, parti da ciò che non vuoi cambiare: pavimento, infissi, grandi mobili e luce. Scegli poi una base, un secondo colore che sostenga il divano e un accento piccolo da poter cambiare con facilità. Prova i campioni nella stanza, al mattino e con la luce artificiale della sera. È un metodo più affidabile di un elenco di colori del momento: una combinazione vista in una fotografia può apparire ben diversa vicino al tuo parquet o sotto la lampada che usi dopo cena."
      },
      {
        "type": "paragraph",
        "text": "Le palette di questa guida sono proposte pratiche, non una rilevazione di mercato né una promessa su quali rivestimenti siano disponibili in negozio. Se stai arredando un salotto a Meda, ad Arcore o altrove in Brianza, i passaggi sono gli stessi: descrivi la luce di casa, individua le superfici che restano e porta ai confronti campioni reali. Lo showroom è utile per vedere una texture più grande e provare il divano, ma l’ultima verifica di colore appartiene alla tua stanza."
      },
      {
        "type": "heading",
        "text": "Prima dei colori, fai l’inventario della stanza"
      },
      {
        "type": "paragraph",
        "text": "Scrivi cinque cose che resteranno anche dopo l’acquisto: il pavimento, per esempio, la libreria, le tende, il tavolo e le porte. Per ognuna annota se visivamente tende al caldo, al freddo o se è difficilmente classificabile. La distinzione non serve a vietare accostamenti: rende riconoscibile un contrasto che altrimenti attribuiresti per errore al solo colore del divano. Una stanza con legno miele e una con gres grigio possono entrambe accogliere un verde, ma hanno bisogno di confronti diversi."
      },
      {
        "type": "paragraph",
        "text": "Fotografa lo stesso angolo in due momenti del giorno. Le foto servono a mostrare la relazione tra mobili e superfici, non a riprodurre fedelmente i toni: telefono e schermo possono modificarli. Se puoi, porta anche un campione del pavimento, una stoffa delle tende o un elemento facilmente trasportabile. A casa, disponi i materiali nella posizione in cui li vedrai: la parete in verticale, il tappeto a terra e il tessuto appoggiato dove arriverà la seduta."
      },
      {
        "type": "paragraph",
        "text": "Prendi nota di quanta parte del pavimento rimarrà visibile. Se il tappeto copre quasi tutta la zona della conversazione, diventa una superficie importante nella palette, non soltanto un accessorio. Lo stesso vale per una parete occupata da una libreria o per tendaggi a tutta altezza. Prima di acquistare un divano molto saturo, prova a immaginarlo in relazione a questi volumi. Se ogni superficie cerca di dominare la vista, anche colori individualmente piacevoli possono far sembrare la zona più disordinata."
      },
      {
        "type": "heading",
        "text": "Palette 1: avorio caldo, oliva smorzato, legno"
      },
      {
        "type": "paragraph",
        "text": "Una base avorio caldo e un divano oliva smorzato possono funzionare quando vuoi un ambiente tranquillo ma non completamente neutro. Il legno può collegare i due toni, in particolare se è presente anche in un tavolino o in una cornice. Non serve che tutto il legno sia della stessa finitura: guarda piuttosto se un elemento molto aranciato assorbe tutta l’attenzione. Per l’accento prova prima un piccolo oggetto in terracotta, poi valuta se ripeterlo in un tessile."
      },
      {
        "type": "paragraph",
        "text": "Se la stanza è poco luminosa, verifica l’oliva nel punto più in ombra. Un tessuto che appare verde in negozio può sembrare un grigio scuro vicino alla parete di casa la sera. Non è necessariamente un problema, ma deve piacerti anche in quella condizione. Se diventa troppo cupo, prova una versione meno profonda o una parete più luminosa; non compensare automaticamente con molti accenti chiari. La scelta più semplice è spesso ridurre il contrasto tra due elementi grandi e lasciarlo a un dettaglio."
      },
      {
        "type": "heading",
        "text": "Palette 2: sabbia, ruggine, un bianco non brillante"
      },
      {
        "type": "paragraph",
        "text": "La sabbia può fare da base a una stanza che si scalda con tessuti e accessori. Un divano ruggine può essere protagonista, oppure puoi tenere il divano neutro e mettere il ruggine in uno o due elementi sostituibili. Sono due progetti diversi: nel primo investi sul colore che vuoi vedere ogni giorno, nel secondo puoi cambiare atmosfera con cuscini e piccoli oggetti. Se non sai ancora quale desideri, prova la seconda impostazione con ciò che già possiedi prima di impegnarti sulla superficie più grande."
      },
      {
        "type": "paragraph",
        "text": "Controlla il rapporto con i toni del pavimento. Sabbia e ruggine vicino a un parquet giallo possono risultare più caldi del previsto. Un bianco poco brillante su una tenda o su una grande superficie può introdurre una pausa, ma deve essere guardato vicino al resto: non tutti i bianchi si accostano nello stesso modo. Se hai già lampade calde che vuoi conservare, confronta i campioni anche alla sera. Non scegliere prima il bianco da una pagina web sperando che faccia da sfondo neutro a qualunque materiale."
      },
      {
        "type": "heading",
        "text": "Palette 3: grigio pietra, blu polveroso, ottone discreto"
      },
      {
        "type": "paragraph",
        "text": "Il blu polveroso è una possibilità per chi vuole un colore riconoscibile ma non acceso. Accanto a una base grigio pietra può rendere leggibile la forma di un divano senza staccarla troppo dal resto. Prova una finitura metallica in pochi dettagli, per esempio una lampada o una maniglia già presente, anziché aggiungere più materiali solo per completare uno schema. Un dettaglio caldo può essere interessante proprio perché è in minoranza: se lo replichi ovunque, cambia il bilanciamento."
      },
      {
        "type": "paragraph",
        "text": "Nei soggiorni dove il pavimento è già freddo e la luce entra poco, il risultato può sembrare più severo che in fotografia. Prova a inserire un elemento morbido vicino al pavimento, come un tappeto con una texture evidente, prima di sostituire tutti i colori. La consistenza di un materiale può modificare la percezione della stanza senza introdurre un’altra tinta protagonista. Se stai scegliendo anche le tende, guarda l’insieme quando sono aperte e quando filtrano la luce, perché le due condizioni possono far cambiare il contrasto."
      },
      {
        "type": "heading",
        "text": "Scala e trama: perché il campione non basta"
      },
      {
        "type": "paragraph",
        "text": "Il campione dice la direzione, non l’effetto dell’intero divano. Una superficie ampia può dare più peso alla tinta, e una trama può creare piccole ombre che fanno apparire il colore meno uniforme. Chiedi di vedere, se disponibile, un elemento rivestito più grande o un campione con la stessa lavorazione. Tienilo anche nel verso in cui sarà davanti ai tuoi occhi. Non trasformare una differenza vista su una foto di catalogo in una certezza sul tessuto che ordinerai."
      },
      {
        "type": "paragraph",
        "text": "Per la parete è utile provare un campione su un supporto mobile, vicino al punto dove si incontrano divano e pavimento. Muovilo tra una zona illuminata e una più protetta dalla luce. Appoggialo prima dietro il divano, poi vicino all’angolo con tenda e libreria. Scrivi quale combinazione funziona in entrambe le posizioni e quale solo in una. La guida del produttore di pitture citata nelle risorse propone proprio l’uso di campioni per osservare il colore sotto diverse condizioni: non sostituisce la prova con i tuoi materiali."
      },
      {
        "type": "heading",
        "text": "Due progetti ipotetici, la stessa stanza"
      },
      {
        "type": "paragraph",
        "text": "Immagina un soggiorno con parquet miele, tenda avorio e una libreria scura. La famiglia vuole una stanza calda ma non tutta marrone. In una prima proposta il divano è oliva e l’accento ruggine è piccolo. Nella seconda il divano è sabbia e il colore compare soprattutto in tessili e opere appese. Entrambe usano elementi già presenti. La differenza è dove mettono il colore meno facile da sostituire: sulla seduta grande oppure su oggetti che si possono spostare."
      },
      {
        "type": "paragraph",
        "text": "Per confrontarle, fotografa un campione delle due stoffe nella stessa posizione a metà giornata e poi con la lampada del soggiorno. Non cercare di decretare quale foto sia più bella: registra in quale condizione ciascuna combinazione perde qualcosa. L’oliva potrebbe risultare troppo scuro alla sera, mentre la sabbia potrebbe diventare troppo simile alla tenda di giorno. Anche il risultato opposto sarebbe possibile. Il caso è illustrativo, e non indica modelli specifici BeMade o disponibilità in showroom."
      },
      {
        "type": "heading",
        "text": "Prima di decidere, porta un confronto in showroom"
      },
      {
        "type": "paragraph",
        "text": "Prepara una piccola scheda: superfici da tenere, fonte di luce, due colori candidati, una preferenza per la trama e un’alternativa. Porta il campione del pavimento o il tessuto delle tende se riesci, insieme a una foto d’insieme. In showroom, confronta le superfici senza sovrapporle completamente. Se provi il divano e ti piace, chiedi il codice del rivestimento, la variante esposta e quali differenze ci sono rispetto a quella che puoi ordinare. Annota anche come si consulta la relativa scheda di manutenzione."
      },
      {
        "type": "paragraph",
        "text": "A Meda o ad Arcore puoi partire dalle pagine delle sedi per controllare i riferimenti aggiornati. Non dare per scontato che una certa variante sia esposta in entrambe: verifica prima se vuoi provare un abbinamento preciso. Tornato a casa, riguardalo con la luce di due momenti del giorno. Il criterio finale è semplice: quale combinazione ti piace nelle condizioni in cui usi davvero la stanza, con gli oggetti che vuoi conservare? Una palette convincente per il 2026 deve poter restare convincente anche quando cambia la stagione."
      },
      {
        "type": "heading",
        "text": "Se devi scegliere prima il divano che il resto"
      },
      {
        "type": "paragraph",
        "text": "Non è necessario avere già comprato tende, tappeti e lampade. Se il divano viene prima, prova la palette con il pavimento e una sola superficie di sfondo. Poi scegli una preferenza per gli elementi che arriveranno dopo, senza fissare in anticipo tutti i codici. Per esempio, puoi decidere che il tappeto sarà più chiaro della seduta e che l’accento dovrà restare in piccoli oggetti. Se invece non vuoi cambiare nulla al contorno, considera una prova in più vicino al mobile più grande. Quella è la superficie che vedrai insieme al divano ogni giorno, anche se appare appena fuori dall’inquadratura delle foto d’ispirazione."
      },
      {
        "type": "paragraph",
        "text": "Quando annoti l’alternativa, non scegliere soltanto un colore più chiaro o più scuro. Prova anche una trama meno evidente nella stessa famiglia: il cambiamento potrebbe risolvere la sensazione di disordine senza togliere il colore che ti piace."
      },
      {
        "type": "heading",
        "text": "Showroom e risorse"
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
            "label": "Benjamin Moore: come provare i campioni di colore",
            "href": "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/painting-101/choosing-paint-samples"
          }
        ]
      }
    ],
    "relatedProduct": { name: "VENERE", image: venereImg }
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
