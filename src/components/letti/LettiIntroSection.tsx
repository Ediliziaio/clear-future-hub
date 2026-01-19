import { useInView } from "@/hooks/useInView";

const LettiIntroSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="intro" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* First part */}
          <div className="mb-16">
            <p 
              className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              La verità che nessuno ti dice
            </p>
            <h2 
              className={`font-heading text-2xl md:text-3xl lg:text-4xl text-cream mb-6 leading-relaxed transition-all duration-700 delay-100 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Dormi un terzo della tua vita.
              <br />
              <span className="text-secondary">Su cosa lo stai facendo?</span>
            </h2>
            <p 
              className={`text-lg text-cream/70 leading-relaxed transition-all duration-700 delay-200 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Passi <strong className="text-cream">25 anni della tua vita</strong> a letto. 
              Non su una sedia. Non sul divano. Sul tuo materasso. 
              Eppure, la maggior parte delle persone investe più tempo a scegliere lo smartphone 
              che il letto su cui si sveglia ogni mattina.
            </p>
          </div>

          {/* Second part */}
          <div className="mb-16">
            <h3 
              className={`font-heading text-xl md:text-2xl text-cream mb-6 leading-relaxed transition-all duration-700 delay-300 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Cosa ti rubano le notti sbagliate?
            </h3>
            <p 
              className={`text-lg text-cream/70 leading-relaxed mb-6 transition-all duration-700 delay-400 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Un materasso sbagliato non ti toglie solo il sonno. Ti toglie <strong className="text-cream">energia</strong>. 
              <strong className="text-cream"> Concentrazione</strong>. <strong className="text-cream">Umore</strong>. 
              Ti svegli già stanco, con quella sensazione di non aver riposato davvero. 
              E poi ti chiedi perché la giornata sembra sempre in salita.
            </p>
            <p 
              className={`text-lg text-cream/70 leading-relaxed transition-all duration-700 delay-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              I mal di schiena che ti accompagnano. Le notti a cercare la posizione giusta. 
              Quel sudare anche d'inverno. Non sono "normali". Sono <strong className="text-secondary">sintomi</strong> di un letto che non fa il suo lavoro.
            </p>
          </div>

          {/* Closing */}
          <div 
            className={`bg-card/30 border border-secondary/20 rounded-xl p-6 md:p-8 transition-all duration-700 delay-600 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xl md:text-2xl text-cream font-heading text-center">
              Questo mese, con lo <span className="text-secondary font-bold">sconto del 30%</span>, 
              hai l'occasione di rivoluzionare le tue notti. Per sempre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiIntroSection;
