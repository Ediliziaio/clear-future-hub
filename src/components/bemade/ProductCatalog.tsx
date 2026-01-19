import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Sofa, Sparkles, Settings2, Armchair, Heart, Zap } from "lucide-react";

// Import sofa images
import infinityImg from "@/assets/divani/infinity.jpg";
import loganImg from "@/assets/divani/logan.jpg";
import legendImg from "@/assets/divani/legend.jpg";
import dylanImg from "@/assets/divani/dylan.jpg";
import diagoImg from "@/assets/divani/diago.jpg";
import harvardImg from "@/assets/divani/harvard.png";

interface ProductCatalogProps {
  onOpenContact: () => void;
}

const ProductCatalog = ({ onOpenContact }: ProductCatalogProps) => {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const products = [
    {
      name: "INFINITY",
      image: infinityImg,
      tagline: "Sistema Modulare dalle Linee Essenziali",
      forWho: "Vuole libertà totale di configurazione per open space moderni",
      icon: Settings2,
      description: "Sistema modulare grigio chiaro con design minimale e linee pulite. Configurazione ad angolo con penisola. Tessuto tecnico anti-macchia perfetto per famiglie.",
      features: [
        "Configurazione angolare versatile",
        "Tessuto tecnico anti-macchia",
        "Design minimale contemporaneo",
        "100% sfoderabile e lavabile",
      ],
    },
    {
      name: "LOGAN",
      image: loganImg,
      tagline: "Forme Sinuose Che Sfidano la Geometria",
      forWho: "Cerca un pezzo scultoreo che diventi opera d'arte in salotto",
      icon: Sparkles,
      description: "Divano dalle curve organiche in velluto bordeaux pregiato. Design scultoreo unico nel suo genere, frutto di 18 mesi di ricerca per curve che nessun altro sa fare.",
      features: [
        "Forme organiche ondulate",
        "Rivestimento velluto borgogna",
        "Design sculturale esclusivo",
        "Pezzo unico d'arredamento",
      ],
    },
    {
      name: "LEGEND",
      image: legendImg,
      tagline: "Il Relax Assoluto con Poggiatesta Reclinabili",
      forWho: "Vuole il massimo comfort con sedute estraibili e schienali regolabili",
      icon: Armchair,
      description: "Divano relax modulare con poggiatesta reclinabili e sedute estraibili. Imbottitura memory ad alta densità per chi cerca il relax senza compromessi.",
      features: [
        "Poggiatesta reclinabili",
        "Sedute estraibili comfort",
        "Imbottitura memory HD",
        "Sistema relax multi-posizione",
      ],
    },
    {
      name: "DYLAN",
      image: dylanImg,
      tagline: "Alta Sartoria Per Il Tuo Salotto",
      forWho: "Cerca eleganza assoluta con dettagli raffinati e cuciture a vista",
      icon: Heart,
      description: "Eleganza sartoriale nei minimi dettagli. Piedini cromati H.15cm, cuciture a contrasto e design contemporaneo per interni di classe che non passano inosservati.",
      features: [
        "Piedini cromati H.15cm",
        "Cuciture a contrasto",
        "Design sartoriale esclusivo",
        "Linee contemporanee eleganti",
      ],
    },
    {
      name: "DIAGO",
      image: diagoImg,
      tagline: "Pelle Pieno Fiore Color Cognac",
      forWho: "Ama il lusso autentico e le forme organiche avvolgenti",
      icon: Sofa,
      description: "Pelle pieno fiore color cognac lavorata a mano. Forme organiche morbide e avvolgenti per un comfort senza tempo. Per chi ama il lusso autentico vintage-luxury.",
      features: [
        "Pelle pieno fiore cognac",
        "Lavorazione artigianale",
        "Forme organiche avvolgenti",
        "Stile vintage-luxury",
      ],
    },
    {
      name: "HARVARD",
      image: harvardImg,
      tagline: "Sistema Versatile Total White",
      forWho: "Vuole configurazioni infinite con pouf coordinato per famiglie esigenti",
      icon: Zap,
      description: "Sistema componibile bianco/crema dalle infinite configurazioni. Include pouf coordinato. Tessuto antimacchia perfetto per famiglie esigenti che cercano versatilità.",
      features: [
        "Configurazioni infinite",
        "Pouf coordinato incluso",
        "Tessuto antimacchia",
        "Design total white pulito",
      ],
    },
  ];

  return (
    <section id="collezione" ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            La Collezione 2025
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            6 Capolavori Per 6 Modi Diversi di{" "}
            <span className="text-primary">Vivere il Relax</span>
          </h2>
          <p 
            className={`text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ogni divano BeMade racconta una storia diversa. Scopri quale è nato per te.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div 
              key={product.name}
              className={`group bg-background/50 border border-border rounded-xl overflow-hidden transition-all duration-700 hover:border-primary/50 hover:shadow-bordeaux ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={`Divano ${product.name} - BeMade`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                
                {/* Model name badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-cream px-3 py-1 text-xs font-heading uppercase tracking-wider rounded">
                    {product.name}
                  </span>
                </div>
                
                {/* Hover overlay with "for who" info */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <p className="text-cream/90 text-sm">
                    <span className="text-secondary font-medium">Per chi:</span> {product.forWho}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl text-cream mb-2">{product.name}</h3>
                <p className="text-primary text-sm italic mb-4">{product.tagline}</p>
                <p className="text-cream/70 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, i) => (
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
                  onClick={onOpenContact}
                  className="w-full border-primary/30 text-cream hover:bg-primary/10 hover:border-primary"
                >
                  Richiedi Informazioni
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;
