import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import bemadeLogo from "@/assets/bemade-logo.png";

const BeMadeFooter = () => {
  return (
    <footer className="bg-card border-t border-border">
      {/* Urgency reminder */}
      <div className="bg-primary/10 border-b border-primary/20 py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-cream text-sm">
            ⚠️ <span className="font-bold">RICORDA:</span> Questa offerta scade a fine mese. 
            Lo sconto del 50% scompare. Non lasciare che succeda.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <img 
              src={bemadeLogo} 
              alt="BeMade - Divani Artigianali" 
              className="h-14 w-auto mb-4"
            />
            <p className="text-cream/70 text-sm leading-relaxed max-w-md mb-4">
              Divani Artigianali Made in Brianza. Dal nostro laboratorio, al tuo salotto. 
              Senza intermediari.
            </p>
            <p className="text-secondary text-sm font-medium">
              La capitale mondiale del mobile dal 1700.
            </p>
          </div>

          {/* Showroom Meda */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Showroom Meda
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream/70">
                  Via Marco Polo, 37<br />
                  20821 - Meda (Monza Brianza)
                </span>
              </li>
              <li>
                <a href="tel:+390362158329" className="flex items-center gap-3 group">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-cream/70 group-hover:text-cream transition-colors">
                    +39 0362-1583295
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom Arcore */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Showroom Arcore
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream/70">
                  Via Felice Matteucci, 50<br />
                  20862 - Arcore (Monza Brianza)
                </span>
              </li>
              <li>
                <a href="tel:+393400567815" className="flex items-center gap-3 group">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-cream/70 group-hover:text-cream transition-colors">
                    +39 340 056 7815
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Hours & Email */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-cream/60 text-sm">
                <Clock className="w-4 h-4 text-secondary" />
                <span>Lun - Sab: 9:00 - 19:00</span>
              </div>
              <a href="mailto:info@bemade.it" className="flex items-center gap-2 text-cream/60 text-sm hover:text-cream transition-colors">
                <Mail className="w-4 h-4 text-secondary" />
                <span>info@bemade.it</span>
              </a>
            </div>

            {/* Quick contact */}
            <div className="flex items-center gap-4">
              <a 
                href="tel:+390362158329"
                className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 text-cream text-sm hover:bg-primary/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Chiama Ora</span>
              </a>
              <a 
                href="https://wa.me/393400567815"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-4 py-2 text-cream text-sm hover:bg-secondary/20 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-cream/50">
              © {new Date().getFullYear()} BeMade Divani Artigianali. Tutti i diritti riservati.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-cream/50 hover:text-cream transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-cream/50 hover:text-cream transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="text-xs text-cream/50 hover:text-cream transition-colors">
                Condizioni di Vendita
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default BeMadeFooter;
