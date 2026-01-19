import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Bed, Layers } from "lucide-react";

interface LettiProductCatalogProps {
  onOpenContact: () => void;
}

const LettiProductCatalog = ({ onOpenContact }: LettiProductCatalogProps) => {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const beds = [
    {
      name: "BOSTON",
      tagline: "Morbido e Confortevole",
      description: "Letto imbottito con contenitore, design accogliente e funzionale per il massimo comfort.",
    },
    {
      name: "HERO",
      tagline: "Comfort ed Eleganza",
      description: "Comodo, elegante e con contenitore. Massimo comfort e design raffinato per la tua camera.",
    },
    {
      name: "WASHINGTON",
      tagline: "Comfort Imbattibile",
      description: "Spazio extra con contenitore integrato per massimo comfort e praticità quotidiana.",
    },
    {
      name: "MALIBÙ",
      tagline: "Soffice Abbraccio",
      description: "Testata soffice che ti accoglie in un morbido abbraccio ogni sera.",
    },
    {
      name: "STANFORD",
      tagline: "Design Elegante",
      description: "Imbottito con contenitore. Massimo comfort e stile in camera da letto.",
    },
    {
      name: "MIAMI",
      tagline: "Tocco Glamour",
      description: "Moderno ed elegante con cuscinatura testata raffinata per un tocco glamour.",
    },
    {
      name: "BELFAST",
      tagline: "Stile Moderno",
      description: "Design moderno con pratico contenitore per organizzare al meglio la tua camera.",
    },
    {
      name: "NEW YORK",
      tagline: "Cuciture Orizzontali",
      description: "Testata come un grande cuscino con cuciture orizzontali per un effetto unico.",
    },
    {
      name: "ORLANDO",
      tagline: "Lavorazione Capitonné",
      description: "Effetto morbido con testata capitonné artigianale per un'eleganza senza tempo.",
    },
    {
      name: "PHILADELPHIA",
      tagline: "Comfort Lettura",
      description: "Cuscini generosamente imbottiti per una postura ottimale durante la lettura.",
    },
    {
      name: "SEATTLE",
      tagline: "Pratico e Raffinato",
      description: "Modello pratico e raffinato con contenitore per uno stile contemporaneo.",
    },
    {
      name: "SOMMIER",
      tagline: "Raffinata Semplicità",
      description: "Ideale per ambienti contemporanei o tradizionali, essenziale e versatile.",
    },
    {
      name: "CHICAGO",
      tagline: "Testiera Ultrasoft",
      description: "Testiera ultra morbida con pratico contenitore per il massimo relax.",
    },
  ];

  const mattresses = [
    {
      name: "EQUILIBRIO",
      tagline: "7 Zone Differenziate Memory",
      description: "Materasso a 7 zone con memory foam a densità differenziata. Adattamento anatomico perfetto.",
      features: ["7 zone di comfort", "Memory foam HD", "Fodera anallergica", "Garanzia 15 anni"],
    },
    {
      name: "NATURA",
      tagline: "Lattice Naturale Certificato",
      description: "Lattice 100% naturale certificato. Traspirante, antibatterico, ecologico.",
      features: ["Lattice 100% naturale", "Certificato OEKO-TEX", "Antibatterico naturale", "Altamente traspirante"],
    },
  ];

  const bedFeatures = ["Contenitore integrato", "Imbottitura artigianale", "Personalizzabile", "Made in Brianza"];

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

        {/* Beds Section */}
        <div className="mb-16">
          <h3 
            className={`text-lg md:text-xl text-cream/80 font-heading mb-6 flex items-center gap-3 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Bed className="w-5 h-5 text-secondary" />
            Letti Imbottiti con Contenitore
            <span className="text-cream/40 text-sm font-body">({beds.length} modelli)</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {beds.map((bed, index) => (
              <div 
                key={bed.name}
                className={`group bg-background/50 border border-border rounded-xl overflow-hidden transition-all duration-700 hover:border-secondary/50 ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + index * 50}ms` }}
              >
                {/* Product placeholder image */}
                <div className="relative aspect-[16/10] bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center">
                  <Bed className="w-12 h-12 text-secondary/30" />
                  {/* Model name badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-secondary/90 text-background px-2.5 py-1 text-xs font-heading uppercase tracking-wider rounded">
                      {bed.name}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-5">
                  <h4 className="font-heading text-lg text-cream mb-1">{bed.name}</h4>
                  <p className="text-secondary text-sm italic mb-2">{bed.tagline}</p>
                  <p className="text-cream/60 text-sm leading-relaxed mb-4">
                    {bed.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {bedFeatures.slice(0, 3).map((feature, i) => (
                      <span key={i} className="text-xs text-cream/50 bg-cream/5 px-2 py-0.5 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    variant="outline"
                    size="sm"
                    onClick={onOpenContact}
                    className="w-full border-secondary/30 text-cream hover:bg-secondary/10 hover:border-secondary text-sm"
                  >
                    Richiedi Info
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mattresses Section */}
        <div className="mb-12">
          <h3 
            className={`text-lg md:text-xl text-cream/80 font-heading mb-6 flex items-center gap-3 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Layers className="w-5 h-5 text-secondary" />
            Materassi Artigianali
            <span className="text-cream/40 text-sm font-body">({mattresses.length} modelli)</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-3xl">
            {mattresses.map((mattress, index) => (
              <div 
                key={mattress.name}
                className={`group bg-background/50 border border-border rounded-xl overflow-hidden transition-all duration-700 hover:border-secondary/50 ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${800 + index * 100}ms` }}
              >
                {/* Product placeholder image */}
                <div className="relative aspect-[16/10] bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center">
                  <Layers className="w-12 h-12 text-secondary/30" />
                  {/* Model name badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-secondary/90 text-background px-2.5 py-1 text-xs font-heading uppercase tracking-wider rounded">
                      {mattress.name}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-5">
                  <h4 className="font-heading text-lg text-cream mb-1">{mattress.name}</h4>
                  <p className="text-secondary text-sm italic mb-2">{mattress.tagline}</p>
                  <p className="text-cream/60 text-sm leading-relaxed mb-4">
                    {mattress.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-4">
                    {mattress.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-cream/50">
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
                    Richiedi Info
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <p 
          className={`text-center text-cream/50 text-sm max-w-2xl mx-auto transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          📷 <strong className="text-cream/70">Foto prodotti in arrivo!</strong> Nel frattempo, 
          vieni a provarli dal vivo nei nostri showroom di Meda e Arcore.
        </p>
      </div>
    </section>
  );
};

export default LettiProductCatalog;
