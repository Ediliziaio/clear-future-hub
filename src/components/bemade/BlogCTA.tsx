import { Link } from "react-router-dom";
import { Clock, Phone, MessageCircle, ArrowRight } from "lucide-react";

interface BlogCTAProps {
  title?: string;
  subtitle?: string;
}

const BlogCTA = ({
  title = "Pronto a trovare il tuo divano?",
  subtitle = "Vieni a vedere e toccare con mano i nostri divani nei showroom-fabbrica di Meda e Arcore, oppure prenota una visita personalizzata: ti seguiamo passo passo nella scelta.",
}: BlogCTAProps) => {
  return (
    <section className="border-t border-border bg-card/20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
            {title}
          </h2>
          <p className="text-cream/70 text-sm md:text-base mb-5 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex items-center justify-center gap-2 text-cream/50 text-xs md:text-sm mb-8">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>Showroom aperti Lun - Dom: 10:00 - 19:00</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/#showroom"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
            >
              Prenota Visita in Showroom
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+3903621583295"
              className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/40 text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4" />
              Chiama Ora
            </a>
            <a
              href="https://wa.me/393400567815"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-secondary/40 text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              Scrivi su WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogCTA;
