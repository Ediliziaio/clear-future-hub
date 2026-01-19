import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Bed, Moon, Layers, Sparkles } from "lucide-react";

interface LettiProductCatalogProps {
  onOpenContact: () => void;
}

const LettiProductCatalog = ({ onOpenContact }: LettiProductCatalogProps) => {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const products = [
    {
      name: "LETTO AURORA",
      tagline: "Testiera Imbottita Capitonné",
      forWho: "Cerca eleganza senza tempo con dettagli sartoriali",
      icon: Bed,
      description: "Struttura in legno massello con testiera imbottita capitonné. Lavorazione completamente artigianale. Disponibile con contenitore.",
      features: [
        "Testiera capitonné artigianale",
        "Legno massello certificato",
        "Contenitore opzionale",
        "Misure su misura",
      ],
    },
    {
      name: "LETTO NUVOLA",
      tagline: "Design Minimale Flottante",
      forWho: "Ama le linee pulite e l'effetto sospeso",
      icon: Moon,
      description: "Design contemporaneo con effetto flottante. Base arretrata che crea l'illusione di leggerezza. Perfetto per camere moderne.",
      features: [
        "Effetto flottante",
        "Design minimale",
        "Base nascosta",
        "LED perimetrale opzionale",
      ],
    },
    {
      name: "MATERASSO EQUILIBRIO",
      tagline: "7 Zone Differenziate Memory",
      forWho: "Cerca il massimo supporto ergonomico personalizzato",
      icon: Layers,
      description: "Materasso a 7 zone con memory foam a densità differenziata. Adattamento anatomico perfetto. Fodera sfoderabile e lavabile.",
      features: [
        "7 zone di comfort",
        "Memory foam HD",
        "Fodera anallergica",
        "Garanzia 15 anni",
      ],
    },
    {
      name: "MATERASSO NATURA",
      tagline: "Lattice Naturale Certificato",
      forWho: "Preferisce materiali 100% naturali e sostenibili",
      icon: Sparkles,
      description: "Lattice 100% naturale certificato. Traspirante, antibatterico, ecologico. Per chi cerca il sonno più naturale possibile.",
      features: [
        "Lattice 100% naturale",
        "Certificato OEKO-TEX",
        "Antibatterico naturale",
        "Altamente traspirante",
      ],
    },
  ];

  return (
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
            La Collezione Notte 2025
          </p>
          <h2 
            className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-4 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Letti e Materassi Per{" "}
            <span className="text-secondary">Dormire Come Meriti</span>
          </h2>
          <p 
            className={`text-base md:text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ogni prodotto BeMade è costruito su misura per te. Vieni in showroom per provarli.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {products.map((product, index) => (
            <div 
              key={product.name}
              className={`group bg-background/50 border border-border rounded-xl overflow-hidden transition-all duration-700 hover:border-secondary/50 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Product placeholder image */}
              <div className="relative aspect-[16/9] bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center">
                <product.icon className="w-16 h-16 text-secondary/30" />
                {/* Model name badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-secondary/90 text-background px-3 py-1 text-xs font-heading uppercase tracking-wider rounded">
                    {product.name}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl text-cream mb-1">{product.name}</h3>
                <p className="text-secondary text-sm italic mb-3">{product.tagline}</p>
                <p className="text-cream/70 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                
                <p className="text-cream/50 text-xs mb-3">
                  <span className="text-secondary font-medium">Per chi:</span> {product.forWho}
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
                  className="w-full border-secondary/30 text-cream hover:bg-secondary/10 hover:border-secondary text-sm"
                >
                  Richiedi Informazioni
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p 
          className={`text-center text-cream/50 text-sm max-w-2xl mx-auto transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          📷 <strong className="text-cream/70">Foto prodotti in arrivo!</strong> Nel frattempo, 
          vieni a provarli dal vivo nei nostri showroom di Meda e Arcore.
        </p>
      </div>
    </section>
  );
};

export default LettiProductCatalog;
