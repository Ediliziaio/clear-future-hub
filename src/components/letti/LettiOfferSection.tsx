import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Gift, Clock, CheckCircle2 } from "lucide-react";

interface LettiOfferSectionProps {
  onOpenContact: () => void;
}

const LettiOfferSection = ({ onOpenContact }: LettiOfferSectionProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const reasons = [
    {
      icon: Gift,
      title: "Lancio Collezione Notte",
      description: "Stiamo introducendo la nuova linea letti. Vogliamo che le prime case la provino e ne parlino.",
    },
    {
      icon: Clock,
      title: "Saturare la Produzione",
      description: "In questo periodo i nostri artigiani hanno più disponibilità. Preferiamo abbassare i margini che fermare il laboratorio.",
    },
    {
      icon: CheckCircle2,
      title: "Creare Clienti a Vita",
      description: "Chi prova un nostro letto, poi torna per le poltrone, il letto degli ospiti, la cameretta dei figli. È un investimento sul futuro.",
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-card relative overflow-hidden">
      {/* Animated border effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-secondary/5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Warning badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-8 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-secondary animate-pulse" />
            <span className="text-sm text-secondary font-medium">Offerta a Tempo Limitato</span>
          </div>

          {/* Main offer */}
          <h2 
            className={`font-heading text-3xl md:text-5xl lg:text-6xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            30% di Sconto su{" "}
            <span className="text-secondary">Letti e Materassi Artigianali</span>
          </h2>

          <p 
            className={`text-lg md:text-xl text-cream/70 mb-10 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Un letto artigianale Made in Brianza al prezzo di un materasso industriale. 
            <span className="text-cream font-medium"> Come è possibile?</span>
          </p>

          {/* Reasons grid */}
          <div 
            className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {reasons.map((reason, index) => (
              <div 
                key={index}
                className="bg-background/50 border border-border rounded-xl p-6 text-left"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-heading text-lg text-cream mb-2">{reason.title}</h3>
                <p className="text-cream/60 text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>

          {/* Urgency message */}
          <p 
            className={`text-cream/50 text-sm mb-8 transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            ⚠️ L'offerta è valida <strong className="text-cream">solo fino a fine mese</strong>. 
            Dopo, i prezzi torneranno regolari senza preavviso.
          </p>

          {/* CTA */}
          <div 
            className={`transition-all duration-700 delay-500 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              onClick={onOpenContact}
              size="lg"
              className="bg-secondary hover:bg-teal-light text-background text-lg px-10 py-7 font-bold glow-teal transition-all hover:scale-105"
            >
              Voglio la Mia Offerta del 30%
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiOfferSection;
