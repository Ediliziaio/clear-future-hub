import { useInView } from "@/hooks/useInView";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const ShowroomMapSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const showrooms = [
    {
      name: "Showroom Meda",
      address: "Via Marco Polo, 37",
      city: "20821 - Meda (Monza Brianza)",
      phone: "+39 0362-1583295",
      phoneLink: "tel:+390362158329",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Via+Marco+Polo+37+20821+Meda+MB",
      description: "Il cuore pulsante del design Made in Brianza",
      coords: { lat: 45.6603, lng: 9.1545 },
    },
    {
      name: "Showroom Arcore",
      address: "Via Felice Matteucci, 50",
      city: "20862 - Arcore (Monza Brianza)",
      phone: "+39 340 056 7815",
      phoneLink: "tel:+393400567815",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Via+Felice+Matteucci+50+20862+Arcore+MB",
      description: "Showroom ampliato con tutta la collezione",
      coords: { lat: 45.6275, lng: 9.3200 },
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-32 bg-card relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
      <div className="hidden md:block absolute top-1/3 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      <div className="hidden md:block absolute bottom-1/4 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
          <p 
            className={`text-secondary font-body text-xs md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] mb-3 md:mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Vieni a Trovarci
          </p>
          <h2 
            className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-4 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            I Nostri <span className="text-primary">Showroom</span>
          </h2>
          <p 
            className={`text-base md:text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Due location esclusive nel cuore della Brianza, la capitale mondiale del mobile.
          </p>
        </div>

        {/* Map embed with both markers */}
        <div 
          className={`mb-8 md:mb-12 rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-elegant transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d89254.26891741!2d9.23!3d45.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sBeMade+divani+Meda+Arcore!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit&markers=color:red%7Clabel:M%7C45.6603,9.1545&markers=color:red%7Clabel:A%7C45.6275,9.3200"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 md:h-[400px]"
            title="Mappa Showroom BeMade - Meda e Arcore"
          />
        </div>

        {/* Location indicators */}
        <div className="flex items-center justify-center gap-6 mb-6 md:mb-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-sm text-cream/70">Meda</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <span className="text-sm text-cream/70">Arcore</span>
          </div>
        </div>

        {/* Showroom cards */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto">
          {showrooms.map((showroom, index) => (
            <div 
              key={index}
              className={`bg-background/50 border border-border rounded-xl md:rounded-2xl p-5 md:p-8 transition-all duration-700 hover:border-primary/30 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              {/* Showroom name */}
              <h3 className="font-heading text-xl md:text-2xl text-cream mb-1 md:mb-2">{showroom.name}</h3>
              <p className="text-secondary text-xs md:text-sm mb-4 md:mb-6">{showroom.description}</p>

              {/* Address */}
              <div className="flex items-start gap-3 mb-3 md:mb-4">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-cream text-sm md:text-base">{showroom.address}</p>
                  <p className="text-cream/70 text-xs md:text-sm">{showroom.city}</p>
                </div>
              </div>

              {/* Phone */}
              <a 
                href={showroom.phoneLink}
                className="flex items-center gap-3 mb-3 md:mb-4 group min-h-[44px]"
              >
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-cream text-sm md:text-base group-hover:text-primary transition-colors">{showroom.phone}</span>
              </a>

              {/* Hours */}
              <div className="flex flex-col gap-1 mb-4 md:mb-6">
                <div className="flex items-center gap-3 text-cream/60 text-xs md:text-sm">
                  <Clock className="w-5 h-5 flex-shrink-0" />
                  <span>Lun - Sab: 10:00 - 19:00</span>
                </div>
                <div className="flex items-center gap-3 text-cream/50 text-xs ml-8">
                  <span>Domenica su appuntamento</span>
                </div>
              </div>

              {/* CTA */}
              <a 
                href={showroom.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 text-cream hover:bg-primary/10 hover:border-primary min-h-[48px]"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Ottieni Indicazioni
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <p 
          className={`text-center text-cream/50 text-xs md:text-sm mt-8 md:mt-12 max-w-xl mx-auto transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          Parcheggio gratuito disponibile presso entrambi gli showroom. 
          Ti consigliamo di prenotare la visita per assicurarti una consulenza dedicata.
        </p>
      </div>
    </section>
  );
};

export default ShowroomMapSection;
