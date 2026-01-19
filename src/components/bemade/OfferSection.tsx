import { useInView } from "@/hooks/useInView";
import { AlertTriangle, Clock, TrendingUp, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OfferSectionProps {
  onOpenContact: () => void;
}

const OfferSection = ({ onOpenContact }: OfferSectionProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const reasons = [
    {
      icon: Package,
      text: "I materiali li abbiamo già acquistati ai prezzi del 2024",
    },
    {
      icon: TrendingUp,
      text: "La capacità produttiva aggiuntiva va riempita ORA",
    },
    {
      icon: Clock,
      text: "Dal mese prossimo i costi aumentano",
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-bordeaux-dark/20 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      {/* Animated border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Warning badge */}
          <div 
            className={`inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
              isInView ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm text-cream font-medium">SOLO FINO A FINE MESE</span>
            <AlertTriangle className="w-4 h-4 text-primary animate-pulse" />
          </div>

          {/* Main offer */}
          <h2 
            className={`font-heading text-4xl md:text-5xl lg:text-6xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Sconto Fino al{" "}
            <span className="text-primary text-5xl md:text-6xl lg:text-7xl">50%</span>
            <br />
            Su Tutta La Collezione
          </h2>

          <p 
            className={`text-xl text-cream/70 mb-12 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Questa non è un'offerta che facciamo sempre. 
            E probabilmente non la faremo mai più a queste condizioni.
          </p>

          {/* Reasons */}
          <div 
            className={`bg-card/50 border border-border rounded-2xl p-8 md:p-12 mb-12 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-2xl text-cream mb-8">Perché questa offerta?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <reason.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <p className="text-cream/80 text-sm">{reason.text}</p>
                </div>
              ))}
            </div>
            <p className="text-cream/60 text-sm mt-8 italic">
              Non è marketing. È matematica.
            </p>
          </div>

          {/* Urgency message */}
          <div 
            className={`mb-10 transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-cream text-lg mb-2">
              Quando il calendario segna il primo del mese prossimo...
            </p>
            <p className="text-primary text-xl font-heading">
              Questa pagina scompare. I prezzi tornano normali.
            </p>
            <p className="text-cream/60 mt-2">
              E tu avrai perso l'occasione di una vita.
            </p>
          </div>

          {/* CTA */}
          <Button 
            onClick={onOpenContact}
            size="lg"
            className={`bg-primary hover:bg-bordeaux-light text-cream text-lg px-12 py-7 glow-bordeaux animate-glow-pulse transition-all duration-700 delay-500 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Blocca il Tuo Sconto del 50%
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
