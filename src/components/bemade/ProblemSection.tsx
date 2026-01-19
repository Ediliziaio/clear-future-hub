import { useInView } from "@/hooks/useInView";
import { XCircle, AlertTriangle } from "lucide-react";

const ProblemSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const problems = [
    {
      title: "I grandi mobilifici",
      issues: [
        '"Lo vuole in un altro colore? Mi spiace, è disponibile solo nelle varianti a catalogo."',
        '"Misura diversa? Impossibile, la produzione è standardizzata."',
        '"Consegna? Tra 8-12 settimane, se va bene."',
      ],
      result: "Un corriere sconosciuto che ti scarica lo scatolone alla porta e sparisce.",
    },
    {
      title: "L'artigiano \"vecchio stile\"",
      issues: [
        "Tempi di attesa biblici (4-6 mesi, se ti va bene)",
        "Prezzi completamente fuori controllo",
        '"Le faccio sapere io quando è pronto"',
      ],
      result: "La maggior parte delle persone si arrende e si accontenta.",
    },
  ];

  const hiddenCosts = [
    {
      title: "Ti costa la schiena",
      description: "Quelle imbottiture economiche che cedono, quegli schienali che non supportano... dopo qualche mese inizi a svegliarti con dolori che prima non avevi.",
    },
    {
      title: "Ti costa il relax",
      description: "Torni a casa dopo una giornata di lavoro, vuoi solo sdraiarti... e il tuo divano è scomodo. Non ti accoglie. Non ti avvolge.",
    },
    {
      title: "Ti costa la faccia",
      description: "Arrivano ospiti a cena. Li fai accomodare. E nel profondo sai che quel divano non ti rappresenta. Non comunica chi sei veramente.",
    },
    {
      title: "Ti costa soldi veri",
      description: 'Quel divano "economico"? Tra 3-4 anni sarà da buttare. E ricomincerai da capo. Altro divano mediocre, altri soldi buttati.',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Perché il 90% degli Italiani Ha in Casa un Divano di cui{" "}
            <span className="text-primary">Si Vergogna</span>
          </h2>
          <p 
            className={`text-xl text-cream/60 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            (Anche Se Non Lo Ammetterebbe Mai)
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className={`bg-background/50 border border-border rounded-lg p-8 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <h3 className="font-heading text-2xl text-cream mb-6 flex items-center gap-3">
                <XCircle className="w-6 h-6 text-primary" />
                {problem.title}
              </h3>
              <ul className="space-y-4 mb-6">
                {problem.issues.map((issue, i) => (
                  <li key={i} className="text-cream/70 italic pl-4 border-l-2 border-primary/30">
                    {issue}
                  </li>
                ))}
              </ul>
              <p className="text-cream/50 text-sm">
                <strong className="text-cream/70">Risultato:</strong> {problem.result}
              </p>
            </div>
          ))}
        </div>

        {/* Hidden costs section */}
        <div className="max-w-4xl mx-auto">
          <div 
            className={`text-center mb-12 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="inline-flex items-center gap-2 text-primary mb-4">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm uppercase tracking-wider font-body">Il costo nascosto</span>
            </div>
            <h3 className="font-heading text-2xl md:text-3xl text-cream">
              Un divano sbagliato non ti costa solo soldi.{" "}
              <span className="text-primary">Ti costa molto di più.</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {hiddenCosts.map((cost, index) => (
              <div 
                key={index}
                className={`bg-background/30 border border-border/50 rounded-lg p-6 transition-all duration-700 hover:border-primary/30 ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <h4 className="font-heading text-xl text-primary mb-3">{cost.title}</h4>
                <p className="text-cream/70 text-sm leading-relaxed">{cost.description}</p>
              </div>
            ))}
          </div>

          {/* Closing statement */}
          <p 
            className={`text-center text-xl text-cream mt-12 font-heading transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "900ms" }}
          >
            È un ciclo infinito. E l'unico modo per spezzarlo è{" "}
            <span className="text-secondary">fare una scelta diversa</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
