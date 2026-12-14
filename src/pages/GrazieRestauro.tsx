import { Helmet } from "react-helmet-async";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import LuminescentBackground from "@/components/bemade/LuminescentBackground";
import { CheckCircle2, MapPin, Clock, Phone, Navigation, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const GrazieRestauro = () => {
  const showrooms = [
    {
      name: "Showroom Meda",
      address: "Via Marco Polo, 37",
      city: "20821 - Meda (Monza Brianza)",
      phone: "+39 0362-1583295",
      phoneLink: "tel:+3903621583295",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Via+Marco+Polo+37+20821+Meda+MB",
    },
    {
      name: "Showroom Arcore",
      address: "Via Felice Matteucci, 50",
      city: "20862 - Arcore (Monza Brianza)",
      phone: "+39 340 056 7815",
      phoneLink: "tel:+393400567815",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Via+Felice+Matteucci+50+20862+Arcore+MB",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Grazie per la tua richiesta di restauro | BeMade</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <LuminescentBackground />
      <BeMadeHeader onOpenContact={() => {}} />

      <main className="min-h-screen pt-24 md:pt-32 pb-16 md:pb-24 relative z-10">
        <div className="container mx-auto px-4">
          {/* Thank you message */}
          <div className="max-w-2xl mx-auto text-center mb-12 md:mb-20">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8">
              <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 text-secondary" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 mb-4 md:mb-6">
              <Wrench className="w-4 h-4 text-secondary" />
              <span className="text-xs md:text-sm text-secondary font-medium uppercase tracking-wider">
                Restauro Divani — Made in Brianza
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-cream mb-4 md:mb-6">
              Grazie per la tua richiesta!
            </h1>

            <p className="text-lg md:text-xl text-cream/80 mb-2">
              Un nostro maestro tappezziere valuterà il tuo divano e ti contatterà nelle prossime ore con un preventivo gratuito.
            </p>
            <p className="text-base md:text-lg text-cream/60">
              Nel frattempo, perché non venirci a trovare in negozio?
            </p>
          </div>

          {/* CTA: Visit our stores */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="font-heading text-2xl md:text-4xl text-cream mb-3 md:mb-4">
                Vienici a Trovare in <span className="text-primary">Negozio</span>
              </h2>
              <p className="text-cream/60 text-base md:text-lg">
                Due showroom esclusivi nel cuore della Brianza
              </p>
            </div>

            {/* Map */}
            <div className="mb-8 md:mb-12 rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-elegant">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d89254.26891741!2d9.23!3d45.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sBeMade+divani+Meda+Arcore!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 md:h-[350px]"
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
            <div className="grid md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
              {showrooms.map((showroom, index) => (
                <div
                  key={index}
                  className="bg-card/50 border border-border rounded-xl md:rounded-2xl p-5 md:p-8 hover:border-primary/30 transition-colors"
                >
                  <h3 className="font-heading text-xl md:text-2xl text-cream mb-4 md:mb-6">{showroom.name}</h3>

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
                    className="flex items-center gap-3 mb-4 md:mb-6 group min-h-[44px]"
                  >
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-cream text-sm md:text-base group-hover:text-primary transition-colors">{showroom.phone}</span>
                  </a>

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

            {/* Opening hours */}
            <div className="bg-secondary/10 border border-secondary/30 rounded-xl md:rounded-2xl p-6 md:p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-secondary" />
                <h3 className="font-heading text-lg md:text-xl text-cream">Siamo Aperti Tutti i Giorni</h3>
              </div>
              <p className="text-cream/80 text-base md:text-lg">
                <span className="font-semibold text-cream">Lun - Dom: 10:00 - 19:00</span>
              </p>
              <p className="text-cream/60 text-sm mt-2">
                Sabato e Domenica compresi!
              </p>
            </div>
          </div>
        </div>
      </main>

      <BeMadeFooter />
    </>
  );
};

export default GrazieRestauro;
