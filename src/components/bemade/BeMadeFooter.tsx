import ShowroomHours from "@/components/bemade/ShowroomHours";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import bemadeLogo from "@/assets/bemade-logo.png";
import { zoneLombardia } from "@/lib/zone-lombardia";

const BeMadeFooter = () => {
  return (
    <footer className="bg-card border-t border-border">
      {/* Urgency reminder */}
      <div className="bg-primary/10 border-b border-primary/20 py-3 md:py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-cream text-xs md:text-sm">
            ⚠️ <span className="font-bold">RICORDA:</span> Questa offerta scade a fine mese. 
            <span className="hidden sm:inline"> Lo sconto del 50% scompare. Non lasciare che succeda.</span>
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div className="md:col-span-2 text-center md:text-left">
            <img 
              src={bemadeLogo} 
              alt="BeMade - Divani Artigianali" 
              className="h-12 md:h-14 w-auto mb-4 mx-auto md:mx-0"
            />
            <p className="text-cream/70 text-sm leading-relaxed max-w-md mb-4 mx-auto md:mx-0">
              Divani Artigianali Made in Brianza. Dal nostro laboratorio, al tuo salotto. 
              Senza intermediari.
            </p>
            <p className="text-secondary text-sm font-medium">
              La capitale mondiale del mobile dal 1700.
            </p>
          </div>

          {/* Showroom Meda */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Showroom Meda
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream/70">
                  Via Marco Polo, 37<br />
                  20821 - Meda (MB)
                </span>
              </li>
              <li>
                <a href="tel:+3903621583295" className="flex items-center gap-3 group justify-center md:justify-start min-h-[44px]">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-cream/70 group-hover:text-cream transition-colors">
                    +39 0362-1583295
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom Arcore */}
          <div className="text-center md:text-left">
            <h4 className="font-heading text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Showroom Arcore
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream/70">
                  Via Felice Matteucci, 50<br />
                  20862 - Arcore (MB)
                </span>
              </li>
              <li>
                <a href="tel:+393400567815" className="flex items-center gap-3 group justify-center md:justify-start min-h-[44px]">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-cream/70 group-hover:text-cream transition-colors">
                    +39 340 056 7815
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Zone servite */}
        <div className="border-t border-border mt-8 md:mt-12 pt-6 md:pt-8">
          <h4 className="font-heading text-sm font-semibold text-cream uppercase tracking-wider mb-4 text-center md:text-left">
            Divani su misura in Lombardia
          </h4>
          <ul className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2">
            {zoneLombardia.map((zona) => (
              <li key={zona.slug}>
                <Link
                  to={`/divani-su-misura/${zona.slug}`}
                  className="text-xs text-cream/50 hover:text-cream transition-colors"
                >
                  Divani {zona.preposizione}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/divani-su-misura"
                className="text-xs text-secondary hover:text-cream transition-colors"
              >
                Tutte le zone
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact bar */}
        <div className="border-t border-border mt-8 md:mt-12 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            {/* Hours & Email */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <div className="flex items-center gap-2 text-cream/60 text-sm">
                <Clock className="w-4 h-4 text-secondary" />
                <ShowroomHours />
              </div>
              <a href="mailto:info@bemade.it" className="flex items-center gap-2 text-cream/60 text-sm hover:text-cream transition-colors">
                <Mail className="w-4 h-4 text-secondary" />
                <span>info@bemade.it</span>
              </a>
            </div>

            {/* Quick contact */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <a 
                href="tel:+3903621583295"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2.5 text-cream text-sm hover:bg-primary/20 transition-colors min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span>Chiama</span>
              </a>
              <a 
                href="https://wa.me/393773060029"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-4 py-2.5 text-cream text-sm hover:bg-secondary/20 transition-colors min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-6 md:mt-8 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-cream/50 text-center md:text-left space-y-1">
              <p>© {new Date().getFullYear()} BeMade S.r.l. — Tutti i diritti riservati.</p>
              <p>P.IVA 12261400969 — Sede legale: Via Marco Polo 37, 20821 Meda (MB)</p>
            </div>
            <div className="flex items-center gap-4 md:gap-6">
              <Link to="/blog" className="text-xs text-cream/50 hover:text-cream transition-colors min-h-[44px] flex items-center">
                Blog
              </Link>
              <Link to="/privacy-policy" className="text-xs text-cream/50 hover:text-cream transition-colors min-h-[44px] flex items-center">
                Privacy Policy
              </Link>
              <Link to="/cookie-policy" className="text-xs text-cream/50 hover:text-cream transition-colors min-h-[44px] flex items-center">
                Cookie Policy
              </Link>
              <Link to="/condizioni" className="text-xs text-cream/50 hover:text-cream transition-colors min-h-[44px] flex items-center">
                Condizioni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default BeMadeFooter;
