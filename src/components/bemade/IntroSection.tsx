import { useInView } from "@/hooks/useInView";

const IntroSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="intro" ref={ref} className="py-16 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-gradient-to-b from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Opening question */}
          <p 
            className={`text-xl md:text-3xl font-heading text-cream italic mb-6 md:mb-8 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Lascia che ti faccia una domanda scomoda...
          </p>

          <div className={`space-y-5 md:space-y-6 text-cream/80 text-base md:text-lg leading-relaxed transition-all duration-700 delay-100 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <p>
              Quante volte sei entrato in un salotto e hai pensato:{" "}
              <span className="text-cream font-medium">"Wow, qui sì che sanno vivere"</span>?
            </p>

            <p>
              Quel momento in cui ti siedi su un divano e capisci <strong className="text-primary">SUBITO</strong> che 
              non è roba da centro commerciale. La pelle che respira. I cuscini che ti abbracciano nel punto giusto. 
              I dettagli che parlano di qualcuno che ha scelto con cura.
            </p>

            <p>
              Ecco. Quel divano racconta una storia. Racconta chi sei tu, cosa hai ottenuto nella vita, 
              il tuo gusto. Comunica ai tuoi ospiti — senza bisogno di dire una parola — che{" "}
              <span className="text-cream font-medium">tu non ti accontenti</span>.
            </p>
          </div>

          {/* Second question */}
          <p 
            className={`text-xl md:text-3xl font-heading text-cream italic mt-10 md:mt-12 mb-6 md:mb-8 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ora, lascia che ti faccia un'altra domanda...
          </p>

          <div className={`space-y-5 md:space-y-6 text-cream/80 text-base md:text-lg leading-relaxed transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <p>
              Il divano che hai adesso nel tuo salotto...{" "}
              <span className="text-primary font-medium">racconta la storia giusta?</span>
            </p>

            <p>
              O è un divano che "andava bene per ora", comprato di fretta, scelto tra quattro opzioni 
              tutte uguali, con quella stoffa che dopo due anni già mostra i segni?
            </p>

            <p className="text-cream text-lg md:text-xl font-medium">
              Se la risposta ti ha fatto storcere un po' il naso... continua a leggere.
            </p>

            <p>
              Perché quello che sto per rivelarti potrebbe trasformare il tuo salotto nel punto focale della tua casa. 
              Il luogo dove vorrai passare ogni momento di relax. Dove accoglierai i tuoi ospiti sapendo che 
              li stai impressionando.
            </p>

            <p className="text-secondary text-lg md:text-xl font-medium">
              E, solo per questo mese, potrai farlo risparmiando fino al 50%.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
