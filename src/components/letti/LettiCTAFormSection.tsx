import ShowroomHours from "@/components/bemade/ShowroomHours";
import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, MapPin, Clock, Phone, MessageSquare } from "lucide-react";

const LettiCTAFormSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [showroomChoice, setShowroomChoice] = useState("meda");

  const benefits = [
    "Ricevi conferma immediata via email/WhatsApp",
    "Un consulente ti chiama per capire le tue esigenze di riposo",
    "Quando arrivi, tutto è già pronto per te",
    "Consulenza posturale GRATUITA inclusa",
    "Preventivo personalizzato con lo sconto del 30%",
  ];

  return (
    <section id="showroom" ref={ref} className="py-16 md:py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="hidden md:block absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-1/4 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
          <h2 
            className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-4 md:mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ora Hai Due Scelte.{" "}
            <span className="text-primary">Una Sola</span> Porta al Letto dei Tuoi Sogni.
          </h2>
          <p 
            className={`text-base md:text-lg text-cream/70 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Se hai letto fino a qui, il tuo istinto ti ha già detto cosa fare.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Left: Benefits */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-xl md:text-2xl text-cream mb-6 md:mb-8">
              Cosa succede quando prenoti:
            </h3>

            <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-cream/80 text-sm md:text-base">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Showroom locations */}
            <div className="space-y-3 md:space-y-4">
              <h4 className="font-heading text-base md:text-lg text-cream flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                I Nostri Showroom
              </h4>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-card/50 border border-border rounded-lg p-3 md:p-4">
                  <p className="text-cream font-medium text-sm md:text-base">MEDA</p>
                  <p className="text-cream/60 text-xs md:text-sm">Via Marco Polo, 37</p>
                </div>
                <div className="bg-card/50 border border-border rounded-lg p-3 md:p-4">
                  <p className="text-cream font-medium text-sm md:text-base">ARCORE</p>
                  <p className="text-cream/60 text-xs md:text-sm">Via Felice Matteucci, 50</p>
                </div>
              </div>
            </div>

            {/* Operating hours */}
            <div className="mt-4 md:mt-6 flex items-center gap-2 text-cream/60 text-sm">
              <Clock className="w-4 h-4" />
              <ShowroomHours />
            </div>
          </div>

          {/* Right: Form */}
          <div 
            className={`bg-card/50 border border-border rounded-xl md:rounded-2xl p-5 md:p-8 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-xl md:text-2xl text-cream mb-5 md:mb-6 text-center">
              Prenota la Tua Visita Gratuita
            </h3>

            <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-cream text-sm">Nome e Cognome</Label>
                  <Input 
                    id="name" 
                    placeholder="Mario Rossi" 
                    className="bg-background/50 border-border text-cream placeholder:text-cream/40 h-12 md:h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-cream text-sm">Telefono</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+39 333 1234567" 
                    className="bg-background/50 border-border text-cream placeholder:text-cream/40 h-12 md:h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-cream text-sm">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="mario.rossi@email.com" 
                  className="bg-background/50 border-border text-cream placeholder:text-cream/40 h-12 md:h-10"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-cream text-sm">Showroom preferito</Label>
                <RadioGroup 
                  value={showroomChoice} 
                  onValueChange={setShowroomChoice}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="meda" id="meda" className="border-cream text-primary w-5 h-5" />
                    <Label htmlFor="meda" className="text-cream/80 cursor-pointer text-base">Meda</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="arcore" id="arcore" className="border-cream text-primary w-5 h-5" />
                    <Label htmlFor="arcore" className="text-cream/80 cursor-pointer text-base">Arcore</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-cream text-sm">Giorno preferito per la visita</Label>
                <Input 
                  id="date" 
                  type="date" 
                  className="bg-background/50 border-border text-cream h-12 md:h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-cream text-sm">Note aggiuntive (opzionale)</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Raccontaci cosa stai cercando per la tua camera da letto..." 
                  className="bg-background/50 border-border text-cream placeholder:text-cream/40 resize-none min-h-[80px]"
                  rows={3}
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-bordeaux-light text-cream text-base md:text-lg py-6 md:py-6 glow-bordeaux min-h-[56px]"
              >
                Prenota la Mia Visita Gratuita + Sconto 30%
              </Button>

              <p className="text-center text-cream/50 text-xs">
                Cliccando prenoti la visita senza impegno. Nessun obbligo d'acquisto.
              </p>
            </form>
          </div>
        </div>

        {/* Direct contact options */}
        <div 
          className={`mt-10 md:mt-16 text-center transition-all duration-700 delay-400 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-cream/60 mb-4 text-sm md:text-base">Preferisci contattarci direttamente?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a 
              href="tel:+3903621583295"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card/50 border border-border rounded-full px-6 py-3 text-cream hover:border-primary/50 transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+39 0362-1583295</span>
            </a>
            <a 
              href="https://wa.me/393773060029"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-6 py-3 text-cream hover:bg-secondary/20 transition-colors min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4 text-secondary" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiCTAFormSection;