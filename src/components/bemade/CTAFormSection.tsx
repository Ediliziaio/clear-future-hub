import { useEffect } from "react";
import { useInView } from "@/hooks/useInView";
import { CheckCircle2, MapPin, Clock, Phone, MessageSquare } from "lucide-react";

const CTAFormSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  // Load LeadConnector form script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://link.msgsndr.com/js/form_embed.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const benefits = [
    "Ricevi conferma immediata via email/WhatsApp",
    "Un consulente ti chiama per capire le tue esigenze",
    "Quando arrivi, tutto è già pronto per te",
    "Consulenza di interior design GRATUITA inclusa",
    "Preventivo personalizzato con lo sconto del 50%",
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
            <span className="text-primary">Una Sola</span> Porta al Divano dei Tuoi Sogni.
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
                  <p className="text-cream/60 text-xs md:text-sm">Il cuore del design brianzolo</p>
                </div>
                <div className="bg-card/50 border border-border rounded-lg p-3 md:p-4">
                  <p className="text-cream font-medium text-sm md:text-base">ARCORE</p>
                  <p className="text-cream/60 text-xs md:text-sm">Showroom ampliato</p>
                </div>
              </div>
            </div>

            {/* Operating hours */}
            <div className="mt-4 md:mt-6 flex items-center gap-2 text-cream/60 text-sm">
              <Clock className="w-4 h-4" />
              <span>Lun-Sab 9:00-19:00</span>
            </div>
          </div>

          {/* Right: LeadConnector Form */}
          <div 
            className={`bg-card/50 border border-border rounded-xl md:rounded-2xl p-5 md:p-8 transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="font-heading text-xl md:text-2xl text-cream mb-5 md:mb-6 text-center">
              Prenota la Tua Visita Gratuita
            </h3>

            <iframe
              src="https://api.leadconnectorhq.com/widget/form/ltshID1edv7EC9ElGsEq"
              style={{ width: '100%', height: '478px', border: 'none', borderRadius: '4px' }}
              id="inline-ltshID1edv7EC9ElGsEq"
              data-layout='{"id":"INLINE"}'
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Modulo Contatto Store"
              data-height="478"
              data-layout-iframe-id="inline-ltshID1edv7EC9ElGsEq"
              data-form-id="ltshID1edv7EC9ElGsEq"
              title="Modulo Contatto Store"
            />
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
              href="tel:+390362158329"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card/50 border border-border rounded-full px-6 py-3 text-cream hover:border-primary/50 transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+39 0362-1583295</span>
            </a>
            <a 
              href="https://wa.me/393400567815"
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

export default CTAFormSection;
