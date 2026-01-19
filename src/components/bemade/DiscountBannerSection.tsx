import { useInView } from "@/hooks/useInView";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Flame, Clock, Percent, AlertTriangle } from "lucide-react";

interface DiscountBannerSectionProps {
  onOpenContact: () => void;
}

const DiscountBannerSection = ({ onOpenContact }: DiscountBannerSectionProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Calculate end of current month
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const updateTimer = () => {
      const currentTime = new Date();
      const difference = endOfMonth.getTime() - currentTime.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { value: timeLeft.days, label: "Giorni" },
    { value: timeLeft.hours, label: "Ore" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <section 
      ref={ref} 
      className="relative py-16 md:py-24 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-bordeaux-dark to-primary bg-[length:200%_100%] animate-shimmer" />
      
      {/* Glowing overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />
      <div className="absolute top-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-pulse animation-delay-500" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 mb-6 animate-pulse transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-secondary" />
            <span className="text-sm text-secondary font-semibold uppercase tracking-wider">
              Offerta Limitata — Ultimi Pezzi Disponibili
            </span>
          </div>

          {/* Main headline */}
          <div 
            className={`flex items-center justify-center gap-4 mb-4 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Flame className="w-10 h-10 md:w-14 md:h-14 text-secondary animate-pulse" />
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl text-cream font-bold">
              SCONTI FINO AL{" "}
              <span className="text-secondary relative">
                50%
                <Percent className="absolute -top-2 -right-6 w-6 h-6 text-secondary/70" />
              </span>
            </h2>
            <Flame className="w-10 h-10 md:w-14 md:h-14 text-secondary animate-pulse" />
          </div>

          {/* Sub-headline */}
          <p 
            className={`text-xl md:text-2xl text-cream/90 mb-8 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Affrettati! L'offerta scade a fine mese. Non lasciarti sfuggire il divano dei tuoi sogni.
          </p>

          {/* Countdown timer */}
          <div 
            className={`flex items-center justify-center gap-2 md:gap-4 mb-10 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Clock className="w-6 h-6 text-secondary hidden md:block" />
            {timeBlocks.map((block, index) => (
              <div key={block.label} className="flex items-center gap-2 md:gap-4">
                <div className="bg-background/90 backdrop-blur-sm border border-secondary/30 rounded-xl p-3 md:p-4 min-w-[70px] md:min-w-[90px] shadow-lg">
                  <div className="text-3xl md:text-5xl font-bold text-cream font-heading">
                    {String(block.value).padStart(2, "0")}
                  </div>
                  <div className="text-xs text-cream/60 uppercase tracking-wider">
                    {block.label}
                  </div>
                </div>
                {index < timeBlocks.length - 1 && (
                  <span className="text-3xl md:text-4xl text-secondary font-bold">:</span>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div 
            className={`transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              onClick={onOpenContact}
              size="lg"
              className="bg-secondary hover:bg-teal-light text-background text-lg md:text-xl px-10 md:px-16 py-6 md:py-8 font-bold uppercase tracking-wider shadow-teal glow-teal animate-pulse hover:animate-none transition-all"
            >
              <Flame className="w-5 h-5 mr-2" />
              Blocca il Tuo Sconto Ora
              <Flame className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Additional info */}
          <p 
            className={`text-sm text-cream/60 mt-6 transition-all duration-700 delay-500 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            ✓ Consegna gratuita &nbsp; ✓ Garanzia 10 anni &nbsp; ✓ Pagamento personalizzato
          </p>
        </div>
      </div>
    </section>
  );
};

export default DiscountBannerSection;
