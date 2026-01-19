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
      tagline: "Il Divano Che Si Adatta a Infinite Configurazioni",
      forWho: "Vuole libertà totale di configurazione e ama cambiare",
      icon: Settings2,
      description: "Sistema modulare con 24 elementi combinabili. Oggi un divano lineare. Domani una composizione ad angolo.",
      features: [
        "24 elementi combinabili",
        "Braccioli cuscino o vassoio in rovere",
        "2 porte USB-C + ricarica wireless",
        "100% sfoderabile",
      ],
    },
    {
      name: "LOGAN",
      image: loganImg,
      tagline: "18 Mesi di Ricerca Per Curve Che Nessun Altro Sa Fare",
      forWho: "Cerca forme uniche e ama distinguersi",
      icon: Sparkles,
      description: "Linee morbide e avvolgenti che sembrano abbracciarti. 25 moduli indipendenti da ricomporre a piacimento.",
      features: [
        "Forme organiche uniche",
        "25 moduli riconfigurabili",
        "Consolle con linee curve",
        "Piedini legno verniciato metallizzato",
      ],
    },
    {
      name: "LEGEND",
      image: legendImg,
      tagline: "7 Posizioni Diverse Per 7 Modi Diversi di Rilassarti",
      forWho: "Vuole il massimo del comfort relax",
      icon: Armchair,
      description: "Meccanismo brevettato a 7 movimenti. Dalla posizione verticale a quella quasi orizzontale.",
      features: [
        "Meccanismo relax 7 posizioni",
        "Seduta scorrevole",
        "Struttura acciaio personalizzabile",
        "Ruote integrate",
      ],
    },
    {
      name: "DYLAN",
      image: dylanImg,
      tagline: "Alta Sartoria Per Il Tuo Salotto",
      forWho: "Cerca eleganza assoluta senza rinunciare al comfort",
      icon: Heart,
      description: "Ogni dettaglio parla di alta sartoria. Sistema ergonomico anti-pressione brevettato.",
      features: [
        "Design sartoriale esclusivo",
        "Piedini cromo nero H.15cm",
        "Sistema ergonomico brevettato",
        "Cucitura paperina di serie",
      ],
    },
    {
      name: "DIAGO",
      image: diagoImg,
      tagline: "Morbidezza Estrema, Zero Compromessi",
      forWho: "Vuole sprofondarci dentro e non alzarsi mai più",
      icon: Sofa,
      description: "Schienale alto per totale appoggio. Seduta morbidissima con il giusto sostegno.",
      features: [
        "Schienale alto spalle-nuca",
        "Imbottitura extra-morbida",
        "Pelle Martin esclusiva",
        "Braccioli avvolgenti organici",
      ],
    },
    {
      name: "HARVARD",
      image: harvardImg,
      tagline: "Non È Un Divano. È Un Sistema Completo.",
      forWho: "Vuole versatilità estrema e ama sorprendere",
      icon: Zap,
      description: "Sistema trasformabile con cinghia in pelle artigianale. Include pouf Rockaway coordinato.",
      features: [
        "Configurazioni multiple",
        "Cinghia pelle personalizzabile",
        "Pouf Rockaway incluso",
        "Struttura metallo profilato",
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
