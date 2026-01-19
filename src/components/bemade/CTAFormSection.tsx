import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, MapPin, Clock, Phone, MessageSquare } from "lucide-react";

const CTAFormSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [showroomChoice, setShowroomChoice] = useState("meda");

  const benefits = [
    "Ricevi conferma immediata via email/WhatsApp",
    "Un consulente ti chiama per capire le tue esigenze",
    "Quando arrivi, tutto è già pronto per te",
    "Consulenza di interior design GRATUITA inclusa",
    "Preventivo personalizzato con lo sconto del 50%",
  ];

  return (
    <section id="showroom" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ora Hai Due Scelte.{" "}
            <span className="text-primary">Una Sola</span> Porta al Divano dei Tuoi Sogni.
          </h2>
          <p 
            className={`text-lg text-cream/70 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Se hai letto fino a qui, il tuo istinto ti ha già detto cosa fare.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Benefits */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-2xl text-cream mb-8">
              Cosa succede quando prenoti:
            </h3>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-cream/80">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Showroom locations */}
            <div className="space-y-4">
              <h4 className="font-heading text-lg text-cream flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                I Nostri Showroom
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card/50 border border-border rounded-lg p-4">
                  <p className="text-cream font-medium">MEDA</p>
                  <p className="text-cream/60 text-sm">Il cuore pulsante del design Made in Brianza</p>
                </div>
                <div className="bg-card/50 border border-border rounded-lg p-4">
                  <p className="text-cream font-medium">ARCORE</p>
                  <p className="text-cream/60 text-sm">Showroom ampliato con tutta la collezione</p>
                </div>
              </div>
            </div>

            {/* Operating hours */}
            <div className="mt-6 flex items-center gap-2 text-cream/60 text-sm">
              <Clock className="w-4 h-4" />
              <span>Lun-Sab 9:00-19:00</span>
            </div>
          </div>

          {/* Right: Form */}
          <div 
            className={`bg-card/50 border border-border rounded-2xl p-8 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-2xl text-cream mb-6 text-center">
              Prenota la Tua Visita Gratuita
            </h3>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-cream">Nome e Cognome</Label>
                  <Input 
                    id="name" 
                    placeholder="Mario Rossi" 
                    className="bg-background/50 border-border text-cream placeholder:text-cream/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-cream">Telefono</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+39 333 1234567" 
                    className="bg-background/50 border-border text-cream placeholder:text-cream/40"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-cream">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="mario.rossi@email.com" 
                  className="bg-background/50 border-border text-cream placeholder:text-cream/40"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-cream">Showroom preferito</Label>
                <RadioGroup 
                  value={showroomChoice} 
                  onValueChange={setShowroomChoice}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="meda" id="meda" className="border-cream text-primary" />
                    <Label htmlFor="meda" className="text-cream/80 cursor-pointer">Meda</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="arcore" id="arcore" className="border-cream text-primary" />
                    <Label htmlFor="arcore" className="text-cream/80 cursor-pointer">Arcore</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-cream">Giorno preferito per la visita</Label>
                <Input 
                  id="date" 
                  type="date" 
                  className="bg-background/50 border-border text-cream"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-cream">Note aggiuntive (opzionale)</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Raccontaci cosa stai cercando..." 
                  className="bg-background/50 border-border text-cream placeholder:text-cream/40 resize-none"
                  rows={3}
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-bordeaux-light text-cream text-lg py-6 glow-bordeaux"
              >
                Prenota la Mia Visita Gratuita + Sconto 50%
              </Button>

              <p className="text-center text-cream/50 text-xs">
                Cliccando prenoti la visita senza impegno. Nessun obbligo d'acquisto.
              </p>
            </form>
          </div>
        </div>

        {/* Direct contact options */}
        <div 
          className={`mt-16 text-center transition-all duration-700 delay-400 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-cream/60 mb-4">Preferisci contattarci direttamente?</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href="tel:+390362158329"
              className="inline-flex items-center gap-2 bg-card/50 border border-border rounded-full px-6 py-3 text-cream hover:border-primary/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+39 0362-1583295</span>
            </a>
            <a 
              href="https://wa.me/393400567815"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-6 py-3 text-cream hover:bg-secondary/20 transition-colors"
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

export default CTAFormSection;
