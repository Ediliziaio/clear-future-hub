import { Link } from "react-router-dom";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { showrooms } from "@/lib/showrooms";

const WHATSAPP_URL = "https://wa.me/393400567815";
const EMAIL = "info@bemade.it";

interface ContattiShowroomProps {
  /** "a Milano": compare nel titolo per contestualizzare la zona. */
  preposizione?: string;
}

/**
 * Blocco contatti interamente in HTML, senza iframe ne script: resta
 * leggibile anche quando il modulo incorporato non viene caricato e viene
 * indicizzato dai crawler che non eseguono JavaScript.
 */
const ContattiShowroom = ({ preposizione }: ContattiShowroomProps) => (
  <section id="contatti" className="border-t border-border bg-card/20 scroll-mt-20">
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
          Contatti e showroom{preposizione ? ` per chi vive ${preposizione}` : ""}
        </h2>
        <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-8">
          Puoi scriverci, chiamarci o passare direttamente in showroom negli orari di apertura.
          La consulenza è gratuita e non comporta alcun obbligo di acquisto.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mb-8">
          {Object.entries(showrooms).map(([id, showroom]) => (
            <div key={id} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-semibold text-cream mb-4">
                Showroom {showroom.name}
              </h3>
              <address className="not-italic space-y-3">
                <span className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm text-cream/80">
                    {showroom.address}
                    <br />
                    {showroom.city}
                  </span>
                </span>
                <a
                  href={showroom.phone}
                  className="flex items-center gap-3 text-sm text-cream/80 hover:text-cream transition-colors min-h-[44px]"
                >
                  <Phone className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                  {showroom.phone.replace("tel:", "")}
                </a>
                <span className="flex items-start gap-3 text-sm text-cream/70">
                  <Clock
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>
                    {showroom.hours.map((riga) => (
                      <span key={riga} className="block">
                        {riga}
                      </span>
                    ))}
                  </span>
                </span>
              </address>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={showroom.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-cream transition-colors hover:border-secondary/40 min-h-[48px]"
                >
                  <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  Apri su Google Maps
                </a>
                <Link
                  to={showroom.path}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-bordeaux-light min-h-[48px]"
                >
                  Prenota {showroom.preposition}
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-cream transition-colors hover:border-secondary/40 min-h-[48px]"
          >
            <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            Scrivici su WhatsApp
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-cream transition-colors hover:border-primary/40 min-h-[48px]"
          >
            <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            {EMAIL}
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default ContattiShowroom;
