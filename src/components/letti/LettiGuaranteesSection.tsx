import { useInView } from "@/hooks/useInView";
import { Shield, RefreshCcw } from "lucide-react";

const LettiGuaranteesSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const guarantees = [
    {
      icon: Shield,
      title: "Garanzia 15 Anni sul Materasso",
      description: "Il nostro materasso è costruito per durare. Se qualcosa va storto, lo ripariamo o sostituiamo. Senza discussioni.",
      highlight: "GARANZIA TOTALE",
    },
    {
      icon: RefreshCcw,
      title: "30 Notti di Prova",
      description: "Dormi sul tuo nuovo materasso per 30 notti. Se non ti convince, lo ritiriamo e ti rimborsiamo. Senza domande.",
      highlight: "SODDISFATTI O RIMBORSATI",
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-secondary/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Zero rischi
          </p>
          <h2 
            className={`font-heading text-2xl md:text-3xl lg:text-4xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Dormi <span className="text-secondary">Tranquillo</span>. In Tutti i Sensi.
          </h2>
        </div>

        {/* Guarantees grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {guarantees.map((guarantee, index) => (
            <div 
              key={index}
              className={`bg-background/50 border border-secondary/20 rounded-xl p-8 text-center transition-all duration-700 hover:border-secondary/40 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6">
                <guarantee.icon className="w-8 h-8 text-secondary" />
              </div>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                {guarantee.highlight}
              </span>
              <h3 className="font-heading text-xl text-cream mb-3">{guarantee.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{guarantee.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LettiGuaranteesSection;
