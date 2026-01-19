import { useInView } from "@/hooks/useInView";
import { Shield, RefreshCcw, Lock } from "lucide-react";

const GuaranteesSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const guarantees = [
    {
      icon: Shield,
      title: "Struttura 20 Anni",
      description: "Le strutture dei nostri divani sono garantite 20 anni. Non 2. Non 5. Venti. Se succede qualcosa alla struttura portante, interveniamo noi. Gratuitamente.",
      highlight: "20 ANNI",
    },
    {
      icon: RefreshCcw,
      title: "Soddisfatto o Rimborsato",
      description: "Hai 30 giorni dal momento della consegna per decidere. Siediti, usalo, fallo provare a tutta la famiglia. Se non sei soddisfatto al 100%, ti restituiamo ogni centesimo.",
      highlight: "30 GIORNI",
    },
    {
      icon: Lock,
      title: "Prezzo Bloccato",
      description: "Il preventivo che ricevi oggi resta valido fino a fine mese. Anche se i costi delle materie prime aumentano, il tuo prezzo non cambia.",
      highlight: "GARANTITO",
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Zero Rischi
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Le 3 Garanzie Che Eliminano{" "}
            <span className="text-primary">Ogni Tuo Rischio</span>
          </h2>
          <p 
            className={`text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            "Tutto molto bello, ma come faccio a essere sicuro?" — È la domanda giusta. 
            Ecco 3 risposte concrete.
          </p>
        </div>

        {/* Guarantees grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {guarantees.map((guarantee, index) => (
            <div 
              key={index}
              className={`text-center transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Icon with glow */}
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center glow-teal">
                  <guarantee.icon className="w-10 h-10 text-secondary" />
                </div>
              </div>

              {/* Highlight badge */}
              <div className="inline-block bg-secondary/10 border border-secondary/30 rounded-full px-4 py-1 mb-4">
                <span className="text-secondary text-sm font-bold">{guarantee.highlight}</span>
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl text-cream mb-4">{guarantee.title}</h3>
              <p className="text-cream/70 text-sm leading-relaxed">{guarantee.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuaranteesSection;
