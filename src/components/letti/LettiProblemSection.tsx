import { useInView } from "@/hooks/useInView";
import { XCircle, AlertTriangle } from "lucide-react";

const LettiProblemSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const problems = [
    {
      title: "I materassi da grande distribuzione",
      issues: [
        '"Provalo 5 minuti in negozio, vai tranquillo." — Come se 5 minuti bastassero a capire 8 ore di sonno.',
        '"È ortopedico, va bene per tutti." — Nessun materasso va bene per tutti.',
        '"Spedizione in 48h!" — Perché è prodotto in serie, come le merendine.',
      ],
      result: "Dopo 2 anni ha già la gobba. Dopo 3 lo butti. E ricominci.",
    },
    {
      title: "Il materasso \"di marca\"",
      issues: [
        "Prezzi gonfiati da pubblicità milionarie",
        "Venditori a provvigione che ti spingono il modello più costoso",
        "Qualità media mascherata da marketing premium",
      ],
      result: "Paghi il nome, non il riposo. E la differenza si sente. Ogni notte.",
    },
  ];

  const hiddenCosts = [
    {
      title: "Ti costa la schiena",
      description: "Quelle imbottiture che cedono, quel supporto che manca... dopo qualche mese inizi a svegliarti con dolori che prima non avevi. E pensi sia l'età.",
    },
    {
      title: "Ti costa l'energia",
      description: "Dormi 7-8 ore ma ti svegli stanco. La qualità del sonno è pessima. E l'intera giornata ne risente: meno lucido, meno produttivo, più irritabile.",
    },
    {
      title: "Ti costa la relazione",
      description: "Materasso che cigola. Partner che si muove e ti sveglia. Temperature diverse. Un buon letto risolve tutto questo. Uno mediocre lo amplifica.",
    },
    {
      title: "Ti costa soldi veri",
      description: 'Quel materasso "economico" da 300€? Tra 3 anni è da buttare. In 10 anni avrai speso il triplo di un materasso artigianale che dura 15-20 anni.',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Perché il 90% degli Italiani Dorme Su Materassi Che{" "}
            <span className="text-secondary">Li Stanno Distruggendo</span>
          </h2>
          <p 
            className={`text-xl text-cream/60 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            (Anche Se Non Se Ne Rendono Conto)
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
                  <li key={i} className="text-cream/70 italic pl-4 border-l-2 border-secondary/30">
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
            <div className="inline-flex items-center gap-2 text-secondary mb-4">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm uppercase tracking-wider font-body">Il costo nascosto</span>
            </div>
            <h3 className="font-heading text-2xl md:text-3xl text-cream">
              Un materasso sbagliato non ti costa solo soldi.{" "}
              <span className="text-secondary">Ti costa la vita.</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {hiddenCosts.map((cost, index) => (
              <div 
                key={index}
                className={`bg-background/30 border border-border/50 rounded-lg p-6 transition-all duration-700 hover:border-secondary/30 ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <h4 className="font-heading text-xl text-secondary mb-3">{cost.title}</h4>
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
            <span className="text-secondary">investire nel tuo riposo</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LettiProblemSection;
