import { Button } from "@/components/ui/button";
import { ChevronDown, Star, Factory, Play } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useState } from "react";

interface BeMadeHeroProps {
  onOpenContact: () => void;
  headline?: React.ReactNode;
  subHeadline?: React.ReactNode;
  ctaLabel?: string;
}

const BeMadeHero = ({ onOpenContact, headline, subHeadline, ctaLabel }: BeMadeHeroProps) => {
  const { ref } = useInView({ threshold: 0.1 });
  const isInView = true; // Hero content visible immediately for performance
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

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

      {/* Decorative elements - hidden on mobile for performance */}
      <div className="hidden md:block absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-orb-1" />
      <div className="hidden md:block absolute bottom-1/4 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-orb-2" />
      <div className="hidden md:block absolute top-1/2 right-1/4 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-orb-3" />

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
            className={`text-secondary font-body text-xs md:text-base uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 transition-all duration-500 delay-75 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Finalmente svelato il segreto dei salotti più ammirati della Brianza
          </p>

          {/* Main Headline */}
          <h1 
            className={`font-heading text-3xl md:text-5xl lg:text-6xl xl:text-7xl text-cream leading-tight mb-4 md:mb-6 transition-all duration-500 delay-75 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {headline ?? (
              <>
                Il Divano Che i Tuoi Ospiti Non Smetteranno di{" "}
                <span className="text-primary">Toccare, Ammirare</span> e...{" "}
                <span className="italic">Invidiarti</span>
              </>
            )}
          </h1>

          {/* Sub-headline */}
          <p 
            className={`text-base md:text-xl text-cream/80 mb-4 transition-all duration-500 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {subHeadline ?? "(E Che Questo Mese Puoi Portarti a Casa con uno Sconto Fino al 50%)"}
          </p>

          {/* Hero Video */}
          <div 
            className={`relative max-w-3xl mx-auto mb-6 md:mb-8 transition-all duration-500 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative aspect-[16/10] md:aspect-video rounded-xl md:rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl">
              {!isVideoPlaying ? (
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="absolute inset-0 w-full h-full group cursor-pointer"
                >
                  {/* Video Thumbnail */}
                  <img 
                    src="https://img.youtube.com/vi/-AmLHlk-Pq4/hqdefault.jpg"
                    loading="lazy"
                    alt="Video BeMade"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/30 transition-colors duration-300" />
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-primary/90 group-hover:bg-primary flex items-center justify-center transition-all duration-300 group-hover:scale-110 glow-bordeaux">
                      <Play className="w-7 h-7 md:w-10 md:h-10 text-cream fill-cream ml-1" />
                    </div>
                  </div>
                </button>
              ) : (
                <iframe
                  src="https://www.youtube.com/embed/-AmLHlk-Pq4?autoplay=1&rel=0"
                  title="Video BeMade"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              )}
            </div>
          </div>

          {/* Description */}
          <p 
            className={`text-sm md:text-lg text-cream/60 max-w-2xl mx-auto mb-8 md:mb-10 transition-all duration-500 delay-150 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Divani artigianali Made in Brianza, costruiti uno ad uno dai maestri tappezzieri 
            più richiesti d'Italia. Zero intermediari. Zero compromessi. 100% su misura per te.
          </p>

          {/* CTA */}
          <div 
            className={`flex flex-col gap-3 md:flex-row md:items-center md:justify-center md:gap-4 transition-all duration-500 delay-150 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button 
              onClick={onOpenContact}
              size="lg"
              className="w-full md:w-auto bg-primary hover:bg-bordeaux-light text-cream text-base md:text-lg px-8 md:px-10 py-6 glow-bordeaux min-h-[52px]"
            >
              {ctaLabel ?? "Prenota la Tua Visita Gratuita"}
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("collezione")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full md:w-auto border-cream/30 text-cream hover:bg-cream/10 text-base md:text-lg px-8 md:px-10 py-6 min-h-[52px]"
            >
              Scopri la Collezione
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={scrollToContent}
          className={`absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-cream/50 hover:text-cream transition-all duration-500 delay-200 min-w-[44px] min-h-[44px] flex items-center justify-center ${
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

export default BeMadeHero;
