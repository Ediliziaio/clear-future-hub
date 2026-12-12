import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sofa, Sparkles, Settings2, Armchair, Heart, Zap, ChevronLeft, ChevronRight, X, MapPin, Phone } from "lucide-react";

// Import sofa images
import infinityImg from "@/assets/divani/infinity.jpg";
import loganImg from "@/assets/divani/logan.jpg";
import legendImg from "@/assets/divani/legend.jpg";
import dylanImg from "@/assets/divani/dylan.jpg";
import diagoImg from "@/assets/divani/diago.jpg";
import harvardImg from "@/assets/divani/harvard.png";
import glamourImg from "@/assets/divani/glamour.jpg";
import gaudiImg from "@/assets/divani/gaudi.jpg";
import princetonImg from "@/assets/divani/princeton.jpg";
import lumiaImg from "@/assets/divani/lumia.jpg";
import jolieImg from "@/assets/divani/jolie.jpg";
import venereImg from "@/assets/divani/venere.jpg";
import victoriaImg from "@/assets/divani/victoria.jpg";
import diagoNewImg from "@/assets/divani/diago-new.jpg";
import chesterfieldImg from "@/assets/divani/chesterfield.jpg";
import stephanieImg from "@/assets/divani/stephanie.jpg";
import spaceImg from "@/assets/divani/space.jpg";
import dominoImg from "@/assets/divani/domino.jpg";
import denverImg from "@/assets/divani/denver.jpg";
import medaImg from "@/assets/divani/meda.jpg";

interface Product {
  name: string;
  image: string;
  gallery: string[];
  tagline: string;
  forWho: string;
  icon: typeof Sofa;
  description: string;
  extendedDescription: string;
  features: string[];
  technicalSpecs: {
    dimensions: string;
    materials: string;
    colors: string[];
    warranty: string;
  };
}

interface ProductCatalogProps {
  onOpenContact: () => void;
  heading?: string;
  eyebrow?: string;
  bookingSectionId?: string;
  contactLabel?: string;
}

const ProductCatalog = ({ onOpenContact, heading, eyebrow = "La Collezione 2025", bookingSectionId = "showroom", contactLabel = "Richiedi Preventivo" }: ProductCatalogProps) => {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const products: Product[] = [
    {
      name: "INFINITY",
      image: infinityImg,
      gallery: [infinityImg, infinityImg, infinityImg],
      tagline: "Sistema Modulare dalle Linee Essenziali",
      forWho: "Vuole libertà totale di configurazione per open space moderni",
      icon: Settings2,
      description: "Sistema modulare grigio chiaro con design minimale e linee pulite. Configurazione ad angolo con penisola. Tessuto tecnico anti-macchia perfetto per famiglie.",
      extendedDescription: "INFINITY rappresenta la massima espressione della modularità contemporanea. Nato dalla visione di creare un sistema di sedute che si adatta perfettamente ad ogni spazio, questo divano offre infinite possibilità di configurazione. Ogni modulo è progettato per combinarsi armoniosamente con gli altri, permettendoti di creare la composizione perfetta per il tuo living. L'imbottitura in poliuretano espanso a quote differenziate garantisce un comfort ottimale in ogni posizione, mentre il tessuto tecnico antimacchia rende INFINITY il compagno ideale per la vita quotidiana di tutta la famiglia.",
      features: [
        "Configurazione angolare versatile",
        "Tessuto tecnico anti-macchia",
        "Design minimale contemporaneo",
        "100% sfoderabile e lavabile",
      ],
      technicalSpecs: {
        dimensions: "Da 200cm a 400cm (configurabile)",
        materials: "Struttura in legno massello, cinghie elastiche intrecciate, poliuretano HR",
        colors: ["Grigio chiaro", "Grigio antracite", "Beige naturale", "Bianco panna"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "LOGAN",
      image: loganImg,
      gallery: [loganImg, loganImg, loganImg],
      tagline: "Forme Sinuose Che Sfidano la Geometria",
      forWho: "Cerca un pezzo scultoreo che diventi opera d'arte in salotto",
      icon: Sparkles,
      description: "Divano dalle curve organiche in velluto bordeaux pregiato. Design scultoreo unico nel suo genere, frutto di 18 mesi di ricerca per curve che nessun altro sa fare.",
      extendedDescription: "LOGAN è il risultato di 18 mesi di ricerca e sviluppo dedicati a perfezionare curve che sfidano ogni convenzione. Questo pezzo scultoreo nasce dalla collaborazione con designer italiani d'eccellenza e artigiani con decenni di esperienza. Le forme organiche ondulate richiedono una lavorazione completamente manuale: ogni curva è modellata singolarmente per garantire proporzioni perfette. Il rivestimento in velluto borgogna di altissima qualità esalta ogni sfumatura del design, creando giochi di luce unici che cambiano durante il giorno.",
      features: [
        "Forme organiche ondulate",
        "Rivestimento velluto borgogna",
        "Design sculturale esclusivo",
        "Pezzo unico d'arredamento",
      ],
      technicalSpecs: {
        dimensions: "L 280cm x P 110cm x H 75cm",
        materials: "Struttura in legno massello curvato, imbottitura memory foam, velluto 100% cotone",
        colors: ["Bordeaux", "Verde smeraldo", "Blu notte", "Oro antico"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "LEGEND",
      image: legendImg,
      gallery: [legendImg, legendImg, legendImg],
      tagline: "Il Relax Assoluto con Poggiatesta Reclinabili",
      forWho: "Vuole il massimo comfort con sedute estraibili e schienali regolabili",
      icon: Armchair,
      description: "Divano relax modulare con poggiatesta reclinabili e sedute estraibili. Imbottitura memory ad alta densità per chi cerca il relax senza compromessi.",
      extendedDescription: "LEGEND ridefinisce il concetto di comfort domestico. Progettato per chi non accetta compromessi sul relax, questo divano integra meccanismi di reclinazione silenziosi e fluidi che permettono di trovare la posizione perfetta in ogni momento. I poggiatesta regolabili in altezza e inclinazione si adattano a qualsiasi statura, mentre le sedute estraibili aumentano la profondità della seduta fino a 60cm, trasformando il divano in un vero e proprio letto day-bed. L'imbottitura memory HD a densità differenziata offre sostegno lombare ottimale e comfort che dura nel tempo.",
      features: [
        "Poggiatesta reclinabili",
        "Sedute estraibili comfort",
        "Imbottitura memory HD",
        "Sistema relax multi-posizione",
      ],
      technicalSpecs: {
        dimensions: "L 300cm x P 100-160cm x H 75-95cm",
        materials: "Meccanismo relax in acciaio, memory foam HD 50kg/m³, tessuto tecnico",
        colors: ["Grigio perla", "Sabbia", "Antracite", "Tortora"],
        warranty: "Garanzia 10 anni struttura + 5 anni meccanismi",
      },
    },
    {
      name: "DYLAN",
      image: dylanImg,
      gallery: [dylanImg, dylanImg, dylanImg],
      tagline: "Alta Sartoria Per Il Tuo Salotto",
      forWho: "Cerca eleganza assoluta con dettagli raffinati e cuciture a vista",
      icon: Heart,
      description: "Eleganza sartoriale nei minimi dettagli. Piedini cromati H.15cm, cuciture a contrasto e design contemporaneo per interni di classe che non passano inosservati.",
      extendedDescription: "DYLAN è l'espressione della tradizione sartoriale italiana applicata all'arredamento. Ogni dettaglio è curato con la stessa precisione di un abito su misura: le cuciture a contrasto sono realizzate a mano con filo di alta qualità, i piedini cromati H.15cm sollevano il divano donando leggerezza visiva e facilitando le pulizie, mentre i braccioli svasati creano un profilo elegante e distintivo. La seduta ampia e bassa invita al relax informale, perfetta per conversazioni intime o serate cinema. DYLAN è pensato per chi apprezza i dettagli che fanno la differenza.",
      features: [
        "Piedini cromati H.15cm",
        "Cuciture a contrasto",
        "Design sartoriale esclusivo",
        "Linee contemporanee eleganti",
      ],
      technicalSpecs: {
        dimensions: "L 240cm x P 95cm x H 80cm",
        materials: "Piedini in acciaio cromato, imbottitura poliuretano, tessuto misto lino",
        colors: ["Bianco ottico", "Nero", "Grigio ghiaccio", "Cammello"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "DIAGO",
      image: diagoNewImg,
      gallery: [diagoNewImg, diagoNewImg, diagoNewImg],
      tagline: "Pelle Pieno Fiore Color Cognac",
      forWho: "Ama il lusso autentico e le forme organiche avvolgenti",
      icon: Sofa,
      description: "Pelle pieno fiore color cognac lavorata a mano. Forme organiche morbide e avvolgenti per un comfort senza tempo. Per chi ama il lusso autentico vintage-luxury.",
      extendedDescription: "DIAGO celebra l'arte della pelletteria italiana nella sua forma più pura. La pelle pieno fiore color cognac proviene da concerie toscane certificate, selezionata per la sua morbidezza e la capacità di sviluppare una patina naturale che lo rende sempre più bello nel tempo. Le forme organiche morbide abbracciano chi si siede, creando un senso di protezione e intimità. Ogni divano DIAGO è unico: le naturali variazioni della pelle raccontano la storia di un materiale vivo, che invecchia con grazia. È il divano per chi cerca autenticità e rifiuta le imitazioni.",
      features: [
        "Pelle pieno fiore cognac",
        "Lavorazione artigianale",
        "Forme organiche avvolgenti",
        "Stile vintage-luxury",
      ],
      technicalSpecs: {
        dimensions: "L 260cm x P 105cm x H 78cm",
        materials: "Pelle pieno fiore italiana, imbottitura piuma/poliuretano, struttura in faggio",
        colors: ["Cognac", "Cuoio naturale", "Testa di moro", "Verde inglese"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "HARVARD",
      image: harvardImg,
      gallery: [harvardImg, harvardImg, harvardImg],
      tagline: "Sistema Versatile Total White",
      forWho: "Vuole configurazioni infinite con pouf coordinato per famiglie esigenti",
      icon: Zap,
      description: "Sistema componibile bianco/crema dalle infinite configurazioni. Include pouf coordinato. Tessuto antimacchia perfetto per famiglie esigenti che cercano versatilità.",
      extendedDescription: "HARVARD è il sistema pensato per le famiglie moderne che non vogliono rinunciare all'eleganza. La finitura total white in tessuto antimacchia di ultima generazione resiste a macchie, liquidi e usura quotidiana, mantenendo la sua bellezza intatta nel tempo. Il sistema modulare permette configurazioni infinite: lineare, angolare, con penisola, con isola centrale. Il pouf coordinato completa l'offerta, trasformandosi in seduta aggiuntiva, poggiapiedi o tavolino d'appoggio. I cuscini di schienale removibili possono essere riposizionati per creare zone relax personalizzate.",
      features: [
        "Configurazioni infinite",
        "Pouf coordinato incluso",
        "Tessuto antimacchia",
        "Design total white pulito",
      ],
      technicalSpecs: {
        dimensions: "Da 220cm a 380cm (configurabile)",
        materials: "Tessuto antimacchia Aquaclean, struttura legno massello, poliuretano indeformabile",
        colors: ["Bianco panna", "Crema", "Ghiaccio", "Latte"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "VENERE",
      image: venereImg,
      gallery: [venereImg, venereImg, venereImg],
      tagline: "Eleganza Delicata e Contemporanea",
      forWho: "Apprezza il design pulito con colori attuali e linee essenziali",
      icon: Heart,
      description: "Design pulito e contemporaneo con colori attuali. Linee essenziali che donano eleganza delicata ad ogni ambiente moderno.",
      extendedDescription: "VENERE incarna l'essenza dell'eleganza contemporanea italiana. Il suo design pulito e le linee essenziali creano un equilibrio perfetto tra forma e funzione. I colori attuali della collezione sono stati selezionati per integrarsi armoniosamente in qualsiasi ambiente, dal loft industriale all'appartamento classico rinnovato. L'imbottitura a densità progressiva garantisce un comfort immediato che si mantiene nel tempo, mentre la struttura portante in legno massello assicura stabilità e durevolezza.",
      features: [
        "Design pulito essenziale",
        "Colori contemporanei",
        "Imbottitura progressiva",
        "Made in Brianza",
      ],
      technicalSpecs: {
        dimensions: "L 220cm x P 95cm x H 82cm",
        materials: "Struttura in legno massello, poliuretano HR, tessuto misto cotone",
        colors: ["Grigio perla", "Blu polvere", "Rosa cipria", "Verde salvia"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "JOLIE",
      image: jolieImg,
      gallery: [jolieImg, jolieImg, jolieImg],
      tagline: "Componibilità dalle Mille Anime",
      forWho: "Cerca versatilità assoluta tra configurazione lineare e angolare",
      icon: Settings2,
      description: "Sistema componibile versatile disponibile in versione lineare e angolare. Mille anime diverse per adattarsi ad ogni esigenza abitativa.",
      extendedDescription: "JOLIE è il divano che si trasforma con te. La sua struttura modulare permette infinite combinazioni: oggi lineare, domani angolare, dopodomani con chaise longue. Ogni modulo è autonomo e può essere riposizionato in base alle esigenze del momento. I braccioli sottili massimizzano la superficie di seduta senza sacrificare il comfort, mentre i cuscini di schienale removibili permettono di personalizzare l'aspetto e la sensazione di morbidezza. JOLIE cresce e cambia insieme alla tua famiglia.",
      features: [
        "Configurazione lineare/angolare",
        "Moduli indipendenti",
        "Braccioli sottili eleganti",
        "Cuscini removibili",
      ],
      technicalSpecs: {
        dimensions: "Da 180cm a 340cm (configurabile)",
        materials: "Struttura modulare in legno, cinghie elastiche, poliuretano espanso",
        colors: ["Bianco", "Grigio chiaro", "Beige", "Antracite"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "LUMIA",
      image: lumiaImg,
      gallery: [lumiaImg, lumiaImg, lumiaImg],
      tagline: "Design Unico e Comfort Senza Pari",
      forWho: "Desidera personalizzazione totale con design distintivo",
      icon: Sparkles,
      description: "Design unico personalizzabile in ogni dettaglio. Comfort senza pari grazie all'imbottitura premium studiata per ore di relax.",
      extendedDescription: "LUMIA nasce dalla volontà di offrire un'esperienza di seduta completamente personalizzabile. Dal tessuto alle dimensioni, dai braccioli ai piedini, ogni elemento può essere configurato secondo i propri gusti. Il design distintivo con linee morbide e proporzioni equilibrate crea un oggetto d'arredo che attira lo sguardo senza essere invadente. L'imbottitura premium multi-strato garantisce un comfort avvolgente che si adatta al corpo, offrendo il sostegno ideale in ogni posizione.",
      features: [
        "Personalizzazione totale",
        "Imbottitura multi-strato",
        "Design distintivo",
        "Proporzioni equilibrate",
      ],
      technicalSpecs: {
        dimensions: "L 250cm x P 100cm x H 80cm (personalizzabile)",
        materials: "Struttura in legno, imbottitura memory/poliuretano, rivestimento a scelta",
        colors: ["Palette completa disponibile", "Oltre 200 tessuti", "Pelle naturale", "Ecopelle"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "PRINCETON",
      image: princetonImg,
      gallery: [princetonImg, princetonImg, princetonImg],
      tagline: "Lusso Discreto nei Dettagli",
      forWho: "Apprezza il lusso raffinato e minimalista",
      icon: Heart,
      description: "Lusso discreto che si rivela nei dettagli. Design minimalista raffinato per chi cerca eleganza senza ostentazione.",
      extendedDescription: "PRINCETON è l'espressione del lusso discreto all'italiana. A prima vista appare come un divano dalle linee semplici ed essenziali, ma avvicinandosi si scoprono dettagli di altissima fattura: cuciture invisibili, bordi perfettamente definiti, proporzioni studiate al millimetro. L'imbottitura in piuma d'oca e poliuretano offre un comfort avvolgente che invita al relax più profondo. I tessuti della collezione sono selezionati tra le migliori produzioni tessili italiane.",
      features: [
        "Dettagli di alta fattura",
        "Cuciture invisibili",
        "Imbottitura piuma/poliuretano",
        "Tessuti premium italiani",
      ],
      technicalSpecs: {
        dimensions: "L 230cm x P 98cm x H 78cm",
        materials: "Piuma d'oca, poliuretano HR, tessuti italiani certificati",
        colors: ["Grigio tortora", "Beige naturale", "Blu notte", "Verde bosco"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "GAUDÌ",
      image: gaudiImg,
      gallery: [gaudiImg, gaudiImg, gaudiImg],
      tagline: "Tradizione Incontra Design Contemporaneo",
      forWho: "Ama l'artigianalità brianzola con tocco contemporaneo",
      icon: Sofa,
      description: "L'eccellenza artigianale della Brianza incontra il design contemporaneo. Un divano che unisce tradizione e innovazione.",
      extendedDescription: "GAUDÌ rende omaggio alla grande tradizione artigianale della Brianza, culla del mobile italiano. Ogni divano è realizzato da maestri artigiani con tecniche tramandate da generazioni, ma reinterpretate in chiave contemporanea. La struttura in legno massello è assemblata con giunzioni tradizionali, l'imbottitura è stratificata a mano, e la rifinitura finale richiede ore di lavoro meticoloso. Il risultato è un divano che racconta una storia di sapere antico e visione moderna.",
      features: [
        "Artigianalità brianzola",
        "Giunzioni tradizionali",
        "Imbottitura stratificata a mano",
        "Design contemporaneo",
      ],
      technicalSpecs: {
        dimensions: "L 240cm x P 100cm x H 85cm",
        materials: "Legno massello di faggio, imbottitura mista, tessuto bouclé",
        colors: ["Crema", "Tortora", "Grigio medio", "Terra"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "GLAMOUR",
      image: glamourImg,
      gallery: [glamourImg, glamourImg, glamourImg],
      tagline: "Eleganza con Sistema Relax Integrato",
      forWho: "Vuole eleganza sofisticata con poggiatesta e sedute estraibili",
      icon: Armchair,
      description: "Eleganza sofisticata con sistema relax integrato. Poggiatesta regolabili e sedute estraibili per il massimo comfort.",
      extendedDescription: "GLAMOUR unisce l'eleganza formale dei divani classici al comfort tecnologico dei sistemi relax più avanzati. I poggiatesta regolabili permettono di trovare la posizione ideale per guardare la TV o leggere, mentre le sedute estraibili trasformano il divano in un comodo day-bed. Nonostante la tecnologia integrata, le linee rimangono pulite ed eleganti, perfette per salotti raffinati dove il comfort non deve compromettere l'estetica.",
      features: [
        "Poggiatesta regolabili",
        "Sedute estraibili",
        "Linee eleganti pulite",
        "Tecnologia nascosta",
      ],
      technicalSpecs: {
        dimensions: "L 280cm x P 95-160cm x H 75-95cm",
        materials: "Meccanismo in acciaio, memory foam, tessuto vellutato",
        colors: ["Champagne", "Grigio perla", "Verde petrolio", "Bordeaux"],
        warranty: "Garanzia 10 anni struttura + 5 anni meccanismi",
      },
    },
    {
      name: "MEDA",
      image: medaImg,
      gallery: [medaImg, medaImg, medaImg],
      tagline: "Comfort e Stile Inconfondibili",
      forWho: "Cerca un classico artigianale dal comfort garantito",
      icon: Sofa,
      description: "Comfort e stile inconfondibili nella tradizione del divano artigianale italiano. Un classico senza tempo.",
      extendedDescription: "MEDA prende il nome dalla storica cittadina brianzola, cuore del distretto del mobile italiano. Questo divano rappresenta l'essenza dell'artigianalità locale: proporzioni classiche, comfort garantito, materiali di qualità. L'imbottitura generosa accoglie in un abbraccio morbido, mentre la struttura solida garantisce anni di utilizzo quotidiano. MEDA è il divano per chi apprezza le cose fatte bene, destinate a durare nel tempo.",
      features: [
        "Tradizione brianzola",
        "Imbottitura generosa",
        "Struttura solida",
        "Comfort garantito",
      ],
      technicalSpecs: {
        dimensions: "L 220cm x P 95cm x H 82cm",
        materials: "Legno massello, poliuretano HR 35kg/m³, tessuto antimacchia",
        colors: ["Grigio chiaro", "Beige", "Blu", "Verde"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "DENVER",
      image: denverImg,
      gallery: [denverImg, denverImg, denverImg],
      tagline: "Forme Morbide e Accoglienti",
      forWho: "Ama divani moderni e grintosi dalle forme accoglienti",
      icon: Sparkles,
      description: "Forme morbide e accoglienti per un divano moderno e grintoso. Design che fa la differenza in ogni ambiente.",
      extendedDescription: "DENVER porta un'energia nuova nel salotto contemporaneo. Le sue forme morbide e arrotondate creano un contrasto interessante con gli interni minimali, aggiungendo personalità senza eccessi. L'imbottitura calibrata offre un sostegno deciso ma confortevole, perfetto per chi preferisce una seduta più ferma. I braccioli larghi fungono da comodi poggiabraccia e creano zone relax individuali anche su un divano condiviso.",
      features: [
        "Forme arrotondate moderne",
        "Braccioli larghi comodi",
        "Seduta ferma e sostenuta",
        "Design grintoso",
      ],
      technicalSpecs: {
        dimensions: "L 260cm x P 105cm x H 78cm",
        materials: "Struttura in legno, poliuretano a densità differenziata, tessuto tecnico",
        colors: ["Antracite", "Blu elettrico", "Arancio", "Verde acido"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "DOMINO",
      image: dominoImg,
      gallery: [dominoImg, dominoImg, dominoImg],
      tagline: "Design Moderno, Comfort Assoluto",
      forWho: "Cerca il relax quotidiano con design contemporaneo",
      icon: Armchair,
      description: "Design moderno pensato per il comfort assoluto nel relax quotidiano. Il divano perfetto per ogni giorno.",
      extendedDescription: "DOMINO è progettato per la vita di tutti i giorni. Il design moderno e pulito si integra in qualsiasi contesto, mentre l'imbottitura studiata ergonomicamente offre un comfort che dura ore. La profondità della seduta è calibrata per permettere di sedersi correttamente o rannicchiarsi per una maratona di film. I cuscini di schienale morbidi ma strutturati sostengono la schiena in ogni posizione. DOMINO è il divano dove vorrai passare ogni momento libero.",
      features: [
        "Ergonomia quotidiana",
        "Seduta profonda versatile",
        "Schienale strutturato",
        "Design integrato",
      ],
      technicalSpecs: {
        dimensions: "L 240cm x P 100cm x H 80cm",
        materials: "Struttura in legno, memory foam, tessuto sfoderabile",
        colors: ["Grigio medio", "Beige caldo", "Verde oliva", "Blu denim"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "VICTORIA",
      image: victoriaImg,
      gallery: [victoriaImg, victoriaImg, victoriaImg],
      tagline: "Schienale Avvolgente con Cuscini",
      forWho: "Desidera comfort ergonomico con schienale avvolgente",
      icon: Heart,
      description: "Schienale avvolgente con cuscini generosi per un comfort ergonomico superiore. Design che abbraccia.",
      extendedDescription: "VICTORIA ridefinisce il comfort dello schienale. I cuscini generosamente imbottiti creano un effetto avvolgente che sostiene la schiena dalla zona lombare fino alle spalle. La forma curva dello schienale segue la naturale curvatura della colonna, offrendo un supporto ergonomico che riduce la tensione muscolare. I braccioli morbidi invitano a posizioni rilassate, perfette per la lettura o le conversazioni.",
      features: [
        "Schienale curvo ergonomico",
        "Cuscini extra morbidi",
        "Supporto lombare naturale",
        "Braccioli comfort",
      ],
      technicalSpecs: {
        dimensions: "L 250cm x P 98cm x H 88cm",
        materials: "Struttura ergonomica, fibra siliconata, tessuto morbido al tatto",
        colors: ["Panna", "Rosa antico", "Azzurro polvere", "Grigio perla"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "SPACE",
      image: spaceImg,
      gallery: [spaceImg, spaceImg, spaceImg],
      tagline: "Contenitore Integrato Smart",
      forWho: "Ha bisogno di spazio extra per coperte e cuscini",
      icon: Zap,
      description: "Contenitore integrato smart per massimizzare lo spazio. Funzionalità e ordine senza rinunciare al design.",
      extendedDescription: "SPACE risolve il problema dello spazio in modo elegante. Il contenitore integrato, accessibile con un semplice movimento, offre ampio spazio per coperte, cuscini extra, giochi dei bambini o qualsiasi cosa tu voglia tenere a portata di mano ma fuori dalla vista. Il meccanismo è silenzioso e robusto, progettato per migliaia di utilizzi. Il design esterno non tradisce la presenza del contenitore, mantenendo linee pulite ed eleganti.",
      features: [
        "Contenitore capiente",
        "Meccanismo silenzioso",
        "Design pulito",
        "Organizzazione smart",
      ],
      technicalSpecs: {
        dimensions: "L 230cm x P 95cm x H 80cm",
        materials: "Struttura con vano contenitore, meccanismo in metallo, tessuto antimacchia",
        colors: ["Grigio", "Beige", "Blu", "Marrone"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "STEPHANIE",
      image: stephanieImg,
      gallery: [stephanieImg, stephanieImg, stephanieImg],
      tagline: "Artigianalità nei Dettagli",
      forWho: "Apprezza la cura maniacale per i dettagli",
      icon: Heart,
      description: "Artigianalità che si esprime in ogni dettaglio. Un divano elegante e curato per intenditori.",
      extendedDescription: "STEPHANIE è dedicato a chi sa riconoscere la qualità nei dettagli. Le cuciture sono realizzate con precisione millimetrica, i bordi sono perfettamente definiti, le proporzioni sono studiate per creare armonia visiva. Ogni elemento è curato con la stessa attenzione: dalla scelta dei tessuti alla finitura dei piedini. STEPHANIE è il divano per chi non si accontenta, per chi cerca l'eccellenza artigianale in ogni aspetto della propria casa.",
      features: [
        "Cuciture di precisione",
        "Proporzioni armoniche",
        "Finiture curate",
        "Qualità premium",
      ],
      technicalSpecs: {
        dimensions: "L 240cm x P 95cm x H 82cm",
        materials: "Legno massello, imbottitura premium, tessuti selezionati",
        colors: ["Bianco", "Grigio chiaro", "Tortora", "Cammello"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
    {
      name: "CHESTERFIELD",
      image: chesterfieldImg,
      gallery: [chesterfieldImg, chesterfieldImg, chesterfieldImg],
      tagline: "Icona Senza Tempo del Design",
      forWho: "Ama lo stile classico inglese con lavorazione capitonné",
      icon: Sofa,
      description: "L'icona senza tempo del design classico. Lavorazione capitonné artigianale per un'eleganza che non passa mai di moda.",
      extendedDescription: "CHESTERFIELD è molto più di un divano: è un simbolo di eleganza intramontabile. La lavorazione capitonné, realizzata interamente a mano dai nostri artigiani, richiede ore di lavoro meticoloso per ogni pezzo. I bottoni sono posizionati singolarmente e fissati con la tecnica tradizionale, creando quel pattern distintivo che ha reso questo modello un'icona del design mondiale. Disponibile in pelle o tessuto, CHESTERFIELD porta un tocco di classe britannica nel cuore dell'artigianalità italiana.",
      features: [
        "Capitonné artigianale",
        "Design iconico inglese",
        "Lavorazione tradizionale",
        "Eleganza senza tempo",
      ],
      technicalSpecs: {
        dimensions: "L 220cm x P 90cm x H 75cm",
        materials: "Pelle pieno fiore o tessuto, imbottitura tradizionale, struttura in faggio",
        colors: ["Cognac", "Verde inglese", "Blu notte", "Bordeaux"],
        warranty: "Garanzia 10 anni sulla struttura",
      },
    },
  ];

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) => 
        prev === selectedProduct.gallery.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProduct.gallery.length - 1 : prev - 1
      );
    }
  };

  return (
    <>
      <section id="collezione" ref={ref} className="py-16 md:py-32 bg-card relative overflow-hidden">
        {/* Decorative elements */}
        <div className="hidden md:block absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="hidden md:block absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
            <p 
              className={`text-secondary font-body text-xs md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] mb-3 md:mb-4 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {eyebrow}
            </p>
            <h2 
              className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-4 md:mb-6 transition-all duration-700 delay-100 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {heading ?? <>20 Capolavori Per 20 Modi Diversi di{" "}<span className="text-primary">Vivere il Relax</span></>}
            </h2>
            <p 
              className={`text-base md:text-lg text-cream/60 transition-all duration-700 delay-200 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Ogni divano BeMade racconta una storia diversa. Scopri quale è nato per te.
            </p>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 max-w-7xl mx-auto">
            {products.map((product, index) => (
              <div 
                key={product.name}
                onClick={() => openProductModal(product)}
                className={`group bg-background/50 border border-border rounded-lg md:rounded-xl overflow-hidden transition-all duration-700 hover:border-primary/50 hover:shadow-bordeaux cursor-pointer ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Product Image */}
                <div className="relative aspect-square md:aspect-[4/3] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={`Divano ${product.name} - BeMade`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                  
                  {/* Model name badge */}
                  <div className="absolute top-2 md:top-4 left-2 md:left-4">
                    <span className="bg-primary/90 text-cream px-2 md:px-3 py-1 text-[10px] md:text-xs font-heading uppercase tracking-wider rounded">
                      {product.name}
                    </span>
                  </div>

                  {/* Click hint - desktop only */}
                  <div className="hidden md:block absolute bottom-4 right-4 bg-cream/10 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-cream text-xs">Clicca per dettagli</span>
                  </div>
                  
                  {/* Hover overlay with "for who" info - desktop only */}
                  <div className="hidden md:flex absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 items-end p-4">
                    <p className="text-cream/90 text-sm">
                      <span className="text-secondary font-medium">Per chi:</span> {product.forWho}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3 md:p-6">
                  <h3 className="font-heading text-lg md:text-2xl text-cream mb-1 md:mb-2">{product.name}</h3>
                  <p className="text-primary text-xs md:text-sm italic mb-2 md:mb-4 line-clamp-1">{product.tagline}</p>
                  <p className="hidden md:block text-cream/70 text-sm leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features - desktop only */}
                  <ul className="hidden md:block space-y-2 mb-6">
                    {product.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-cream/60">
                        <span className="w-1 h-1 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button 
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProductModal(product);
                    }}
                    className="w-full border-primary/30 text-cream hover:bg-primary/10 hover:border-primary text-xs md:text-sm min-h-[40px] md:min-h-[36px]"
                  >
                    Scopri di più
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal - Fullscreen on mobile */}
      <Dialog open={!!selectedProduct} onOpenChange={closeProductModal}>
        <DialogContent className="max-w-4xl w-full h-[100dvh] md:h-auto md:max-h-[90vh] overflow-y-auto bg-background border-border p-0 rounded-none md:rounded-lg">
          {selectedProduct && (
            <>
              {/* Close button */}
              <button 
                onClick={closeProductModal}
                className="fixed md:absolute top-4 right-4 z-50 w-11 h-11 md:w-10 md:h-10 rounded-full bg-charcoal/90 md:bg-charcoal/80 hover:bg-charcoal flex items-center justify-center transition-colors"
                aria-label="Chiudi"
              >
                <X className="w-5 h-5 text-cream" />
              </button>

              {/* Image Gallery */}
              <div className="relative aspect-[4/3] md:aspect-video bg-charcoal">
                <img 
                  src={selectedProduct.gallery[currentImageIndex]} 
                  alt={`${selectedProduct.name} - Immagine ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation arrows (shown only if multiple images) */}
                {selectedProduct.gallery.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-charcoal/80 hover:bg-charcoal flex items-center justify-center transition-colors"
                      aria-label="Immagine precedente"
                    >
                      <ChevronLeft className="w-6 h-6 text-cream" />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-charcoal/80 hover:bg-charcoal flex items-center justify-center transition-colors"
                      aria-label="Immagine successiva"
                    >
                      <ChevronRight className="w-6 h-6 text-cream" />
                    </button>
                  </>
                )}

                {/* Image dots */}
                {selectedProduct.gallery.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedProduct.gallery.map((_, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2.5 h-2.5 md:w-2 md:h-2 rounded-full transition-colors ${
                          idx === currentImageIndex ? "bg-primary" : "bg-cream/50"
                        }`}
                        aria-label={`Vai all'immagine ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}

                {/* Badge */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="bg-primary text-cream px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-heading uppercase tracking-wider rounded">
                    {selectedProduct.name}
                  </span>
                  <span className="hidden sm:block bg-secondary/20 text-secondary px-2 md:px-3 py-1.5 md:py-2 text-[10px] md:text-xs font-medium rounded">
                    Made in Brianza
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-8">
                <DialogHeader className="mb-5 md:mb-6">
                  <DialogTitle className="font-heading text-2xl md:text-4xl text-cream">
                    {selectedProduct.name}
                  </DialogTitle>
                  <p className="text-primary text-base md:text-lg italic mt-2">{selectedProduct.tagline}</p>
                </DialogHeader>

                {/* Extended Description */}
                <div className="mb-6 md:mb-8">
                  <h4 className="text-secondary text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">Descrizione</h4>
                  <p className="text-cream/80 text-sm md:text-base leading-relaxed">
                    {selectedProduct.extendedDescription}
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
                  {/* Features */}
                  <div>
                    <h4 className="text-secondary text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-4">Caratteristiche</h4>
                    <ul className="space-y-2 md:space-y-3">
                      {selectedProduct.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-cream/70 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical Specs */}
                  <div>
                    <h4 className="text-secondary text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-4">Scheda Tecnica</h4>
                    <div className="space-y-2 md:space-y-3 text-sm">
                      <div>
                        <span className="text-cream/50">Dimensioni:</span>
                        <p className="text-cream/80">{selectedProduct.technicalSpecs.dimensions}</p>
                      </div>
                      <div>
                        <span className="text-cream/50">Materiali:</span>
                        <p className="text-cream/80">{selectedProduct.technicalSpecs.materials}</p>
                      </div>
                      <div>
                        <span className="text-cream/50">Colori disponibili:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {selectedProduct.technicalSpecs.colors.map((color, i) => (
                            <span key={i} className="bg-card px-2 py-1 rounded text-cream/70 text-xs">
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-cream/50">Garanzia:</span>
                        <p className="text-cream/80">{selectedProduct.technicalSpecs.warranty}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons - stacked on mobile */}
                <div className="flex flex-col gap-3 md:flex-row md:gap-4 pt-5 md:pt-6 border-t border-border">
                  <Button 
                    onClick={() => {
                      closeProductModal();
                      onOpenContact();
                    }}
                    size="lg"
                    className="w-full md:flex-1 bg-primary hover:bg-bordeaux-light text-cream glow-bordeaux min-h-[52px]"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {contactLabel}
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      closeProductModal();
                      document.getElementById(bookingSectionId)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full md:flex-1 border-secondary/30 text-cream hover:bg-secondary/10 min-h-[52px]"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Prenota Visita Showroom
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProductCatalog;
