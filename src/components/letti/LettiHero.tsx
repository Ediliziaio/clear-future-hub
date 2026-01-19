import { Button } from "@/components/ui/button";
import { ChevronDown, Star, Factory, Moon } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface LettiHeroProps {
  onOpenContact: () => void;
}

const LettiHero = ({ onOpenContact }: LettiHeroProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const scrollToContent = () => {
    const element = document.getElementById("intro");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden"
    >
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-hero">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23EDDDD5' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Decorative elements */}
      <div className="hidden md:block absolute top-1/4 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-orb-1" />
      <div className="hidden md:block absolute bottom-1/4 right-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-orb-2" />
      <div className="hidden md:block absolute top-1/2 right-1/4 w-40 h-40 bg-secondary/5 rounded-full blur-2xl animate-orb-3" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Google Reviews Badge - Mobile */}
          <div 
            className={`md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 border border-border mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-[10px] text-cream">
              <strong className="text-yellow-400">4.8</strong> +500 recensioni
            </span>
          </div>

          {/* Factory Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Factory className="w-3.5 md:w-4 h-3.5 md:h-4 text-secondary" />
            <span className="text-[10px] md:text-sm text-secondary font-medium">Direttamente dalla Fabbrica — Zero Intermediari</span>
          </div>

          {/* Pre-headline */}
          <p 
            className={`text-secondary font-body text-xs md:text-base uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Finalmente svelato il segreto delle notti più riposanti della Brianza
          </p>

          {/* Main Headline */}
          <h1 
            className={`font-heading text-3xl md:text-5xl lg:text-6xl xl:text-7xl text-cream leading-tight mb-4 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Il Letto Che Ti Farà Dimenticare Cosa Significa{" "}
            <span className="text-secondary">Svegliarsi Stanchi</span>
          </h1>

          {/* Sub-headline */}
          <p 
            className={`text-base md:text-xl text-cream/80 mb-6 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            (E Questo Mese Lo Porti a Casa con uno Sconto del 30%)
          </p>

          {/* Hero visual - Moon/bed icon */}
          <div 
            className={`relative max-w-xs mx-auto mb-6 md:mb-8 transition-all duration-700 delay-250 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative aspect-square max-w-[200px] mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/10 rounded-full blur-2xl" />
              <Moon className="w-24 h-24 md:w-32 md:h-32 text-secondary relative z-10" />
            </div>
          </div>

          {/* Description */}
          <p 
            className={`text-sm md:text-lg text-cream/60 max-w-2xl mx-auto mb-8 md:mb-10 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Letti artigianali e materassi Made in Brianza, costruiti uno ad uno dai maestri artigiani 
            più richiesti d'Italia. Zero intermediari. Zero compromessi. 100% su misura per il tuo riposo.
          </p>

          {/* CTA */}
          <div 
            className={`flex flex-col gap-3 md:flex-row md:items-center md:justify-center md:gap-4 transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button 
              onClick={onOpenContact}
              size="lg"
              className="w-full md:w-auto bg-secondary hover:bg-teal-light text-background text-base md:text-lg px-8 md:px-10 py-6 glow-teal min-h-[52px]"
            >
              Prenota la Tua Visita Gratuita
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("collezione")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full md:w-auto border-cream/30 text-cream hover:bg-cream/10 text-base md:text-lg px-8 md:px-10 py-6 min-h-[52px]"
            >
              Scopri la Collezione Notte
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={scrollToContent}
          className={`absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-cream/50 hover:text-cream transition-all duration-700 delay-500 min-w-[44px] min-h-[44px] flex items-center justify-center ${
            isInView ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Scorri verso il basso"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default LettiHero;
