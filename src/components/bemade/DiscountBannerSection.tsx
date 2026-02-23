import { useInView } from "@/hooks/useInView";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Clock, Sparkles, Gift, Tag, Star, Truck, Shield, CreditCard, Droplets } from "lucide-react";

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

  const benefits = [
    { icon: Truck, text: "Consegna e montaggio inclusi*" },
    { icon: Shield, text: "Garanzia 10 anni" },
    { icon: CreditCard, text: "Pagamento personalizzato" },
    { icon: Droplets, text: "Tessuti antimacchia inclusi" },
  ];

  return (
    <section 
      ref={ref} 
      className="relative py-16 md:py-24 overflow-hidden"
    >
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-bordeaux-dark to-background" />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Elegant badge */}
          <div 
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/15 border border-secondary/30 mb-8 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Gift className="w-4 h-4 text-secondary" />
            <span className="text-sm text-secondary font-medium uppercase tracking-wider">
              Solo Questo Mese
            </span>
            <Sparkles className="w-4 h-4 text-secondary" />
          </div>

          {/* Main headline */}
          <div 
            className={`mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <Star className="w-6 h-6 md:w-8 md:h-8 text-secondary" />
              <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-cream font-bold">
                PROMOZIONE ESCLUSIVA
              </h2>
              <Star className="w-6 h-6 md:w-8 md:h-8 text-secondary" />
            </div>
            <p className="font-heading text-5xl md:text-7xl lg:text-8xl text-secondary font-bold">
              -50%
            </p>
          </div>

          {/* Sub-headline */}
          <p 
            className={`text-lg md:text-xl text-cream/80 mb-10 max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Porta a casa il divano dei tuoi sogni a metà prezzo. 
            <span className="text-secondary font-medium"> L'occasione che aspettavi è finalmente qui.</span>
          </p>

          {/* Countdown timer */}
          <div 
            className={`mb-10 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-sm text-cream/60 uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              L'offerta scade tra
            </p>
            <div className="flex items-center justify-center gap-2 md:gap-4">
              {timeBlocks.map((block, index) => (
                <div key={block.label} className="flex items-center gap-2 md:gap-4">
                  <div className="bg-background/60 backdrop-blur-sm border border-primary/30 rounded-xl p-3 md:p-5 min-w-[65px] md:min-w-[90px] shadow-lg">
                    <div className="text-2xl md:text-4xl font-bold text-cream font-heading">
                      {String(block.value).padStart(2, "0")}
                    </div>
                    <div className="text-xs text-cream/50 uppercase tracking-wider mt-1">
                      {block.label}
                    </div>
                  </div>
                  {index < timeBlocks.length - 1 && (
                    <span className="text-2xl md:text-3xl text-secondary/60 font-light">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div 
            className={`mb-10 transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              onClick={onOpenContact}
              size="lg"
              className="bg-secondary hover:bg-teal-light text-background text-lg md:text-xl px-10 md:px-14 py-6 md:py-7 font-bold uppercase tracking-wide shadow-teal glow-teal transition-all hover:scale-105"
            >
              <Tag className="w-5 h-5 mr-2" />
              Scopri la Tua Offerta
            </Button>
          </div>

          {/* Benefits grid */}
          <div 
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto transition-all duration-700 delay-500 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex flex-col items-center gap-2 p-3 rounded-lg bg-background/20 border border-cream/10"
              >
                <benefit.icon className="w-5 h-5 text-secondary" />
                <span className="text-xs text-cream/70 text-center leading-tight">
                  {benefit.text}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-cream/40 mt-4">
            * Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DiscountBannerSection;
