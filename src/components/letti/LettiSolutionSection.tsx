import { useInView } from "@/hooks/useInView";
import { 
  Layers, 
  Award, 
  Banknote, 
  Truck, 
  Ruler,
  CheckCircle2
} from "lucide-react";

const LettiSolutionSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const usps = [
    {
      icon: Layers,
      title: "MATERASSI A ZONE DIFFERENZIATE",
      subtitle: "(Supporto Anatomico Personalizzato)",
      description: "Non un materasso uguale per tutti. Ogni zona del tuo corpo ha bisogno di un supporto diverso: spalle, lombare, fianchi. Il nostro sistema a 7 zone si adatta alla TUA fisionomia.",
      highlights: ["7 zone di comfort", "Rigidità personalizzabile", "Test posturale incluso"],
    },
    {
      icon: Award,
      title: "STRUTTURE IN LEGNO MASSELLO",
      subtitle: "(Niente Cigolii, Stabilità Assoluta)",
      description: "I nostri letti sono costruiti con legno massello certificato FSC. Doghe flessibili ad alta resistenza. Zero cigolii, anche dopo 20 anni. Garantito.",
      highlights: ["Legno massello certificato", "Doghe flessibili ammortizzate", "Garanzia struttura 20 anni"],
    },
    {
      icon: Ruler,
      title: "MISURE SU MISURA",
      subtitle: "(Al Centimetro)",
      description: "Camera piccola? Mansarda? Nicchia particolare? Realizziamo il letto perfetto per il TUO spazio. Non ti adatti tu al letto. Il letto si adatta a te.",
      highlights: ["Qualsiasi misura", "Testiera personalizzata", "Contenitore opzionale"],
    },
    {
      icon: Banknote,
      title: "ZERO INTERMEDIARI = PREZZO GIUSTO",
      subtitle: "",
      description: "Compri direttamente dalla fabbrica. Stesso letto e materasso artigianale, stessa qualità premium, ma a un prezzo che può essere del 30-40% inferiore ai marchi famosi.",
      highlights: ["Niente showroom faraonici", "Niente pubblicità milionarie", "Dal laboratorio a te"],
    },
    {
      icon: Truck,
      title: "CONSEGNA E MONTAGGIO PREMIUM",
      subtitle: "(Non Ti Abbandoniamo)",
      description: "Arrivano i nostri installatori BeMade. Montaggio professionale nella tua camera, ritiro del vecchio letto e materasso. Camera pronta per la prima notte.",
      highlights: ["Installatori dedicati", "Ritiro vecchio letto", "Camera pronta in giornata"],
    },
  ];

  return (
    <section id="chi-siamo" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            La soluzione
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ecco Perché Abbiamo Creato{" "}
            <span className="text-secondary">La Collezione Notte BeMade</span>
          </h2>
          <p 
            className={`text-xl text-cream/70 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Il Riposo Che Meriti, Senza Compromessi
          </p>
        </div>

        {/* Origin story */}
        <div 
          className={`max-w-3xl mx-auto mb-20 transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-card/50 border border-border rounded-xl p-8 md:p-12">
            {/* Founder highlight */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-secondary">DC</span>
              </div>
              <div>
                <h3 className="font-heading text-xl text-cream font-semibold">Daniele Corti</h3>
                <p className="text-secondary text-sm">Fondatore BeMade • Da oltre 20 anni crea sistemi letto artigianali</p>
              </div>
            </div>
            
            <p className="text-cream/80 text-lg leading-relaxed mb-6">
              Dopo anni a creare arredi di qualità per le case più belle d'Italia, ci siamo chiesti:
              perché non portare la stessa qualità artigianale anche nella camera da letto? 
              Dove passiamo un terzo della vita?
            </p>
            <p className="text-cream/80 text-lg leading-relaxed mb-6">
              Nasce così la <span className="text-secondary font-medium">Collezione Notte BeMade</span>: 
              letti e materassi costruiti con la stessa ossessione per i dettagli, 
              la stessa qualità senza compromessi, lo stesso rapporto diretto dalla fabbrica a te.
            </p>
            <p className="text-cream/80 text-lg leading-relaxed">
              Nel cuore della <span className="text-secondary font-medium">Brianza</span>, 
              dove la tradizione del mobile si tramanda da 300 anni.
            </p>
          </div>
        </div>

        {/* USP Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 
            className={`font-heading text-2xl md:text-3xl text-cream text-center mb-12 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            I 5 Motivi Per Cui Un Letto BeMade È in{" "}
            <span className="text-secondary">Una Categoria a Parte</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((usp, index) => (
              <div 
                key={index}
                className={`bg-card/30 border border-border/50 rounded-xl p-6 transition-all duration-700 hover:border-secondary/30 hover:bg-card/50 ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                } ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <usp.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-cream">{usp.title}</h4>
                    {usp.subtitle && (
                      <p className="text-sm text-cream/50">{usp.subtitle}</p>
                    )}
                  </div>
                </div>
                <p className="text-cream/70 text-sm leading-relaxed mb-4">
                  {usp.description}
                </p>
                <ul className="space-y-2">
                  {usp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-secondary">
                      <CheckCircle2 className="w-4 h-4" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                {usp.icon === Truck && (
                  <p className="text-xs text-cream/40 mt-3">
                    * Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiSolutionSection;
