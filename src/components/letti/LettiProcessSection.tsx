import { useInView } from "@/hooks/useInView";
import { MessageSquare, Pencil, Palette, Hammer, CheckCircle2, Truck } from "lucide-react";

const LettiProcessSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Consulenza Personalizzata",
      description: "Ti ascoltiamo per capire le tue esigenze di riposo, la tua postura e come dormi.",
    },
    {
      number: "02",
      icon: Pencil,
      title: "Progettazione Su Misura",
      description: "Disegniamo insieme il letto perfetto per te: dimensioni, rigidità materasso, dettagli. Tutto personalizzabile.",
    },
    {
      number: "03",
      icon: Palette,
      title: "Selezione Materiali Premium",
      description: "Scegli tra 100+ tessuti e rivestimenti pregiati. Tocca con mano la qualità nel nostro showroom.",
    },
    {
      number: "04",
      icon: Hammer,
      title: "Lavorazione Artigianale",
      description: "I nostri maestri artigiani creano il tuo letto e materasso pezzo per pezzo, con cura maniacale.",
    },
    {
      number: "05",
      icon: CheckCircle2,
      title: "Controllo Qualità Triplo",
      description: "Tre verifiche indipendenti prima della consegna. Nessun difetto passa inosservato.",
    },
    {
      number: "06",
      icon: Truck,
      title: "Consegna e Installazione",
      description: "Portiamo il tuo letto a casa e lo installiamo con cura. Ritiriamo anche il vecchio.",
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent hidden lg:block" />
      
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Il Nostro Processo
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Dal Primo Incontro al{" "}
            <span className="text-primary">Letto dei Tuoi Sogni</span>
          </h2>
          <p 
            className={`text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Un percorso semplice e trasparente. Tu scegli, noi creiamo. 
            Ogni passo è pensato per garantirti il riposo perfetto.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`group relative transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Step card */}
              <div className="p-6 rounded-xl bg-background/50 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-bordeaux h-full">
                {/* Step number and icon */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {step.number}
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <step.icon className="w-6 h-6 text-secondary" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl text-cream mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-cream/60 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector arrow (hidden on mobile and last items of each row) */}
              {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-border to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LettiProcessSection;