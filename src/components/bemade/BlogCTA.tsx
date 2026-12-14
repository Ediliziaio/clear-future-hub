import ShowroomHours from "@/components/bemade/ShowroomHours";
import { Clock, Phone, MessageCircle, ArrowRight } from "lucide-react";
import artigianoImg from "@/assets/blog/artigiano-bemade-cover.jpg";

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
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1 rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-elegant">
            <img
              src={artigianoImg}
              alt="Artigiano BeMade al lavoro nel laboratorio di Meda"
              className="w-full h-64 md:h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="order-1 md:order-2 text-center md:text-left">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
              {title}
            </h2>
            <p className="text-cream/70 text-sm md:text-base mb-5 leading-relaxed">
              {subtitle}
            </p>

            <div className="flex items-center justify-center md:justify-start gap-2 text-cream/50 text-xs md:text-sm mb-6">
              <Clock className="w-4 h-4 flex-shrink-0" />
              <ShowroomHours />
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#showroom"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px] w-full"
              >
                Prenota Visita in Showroom
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+3903621583295"
                  className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/40 text-cream font-body font-medium rounded-full px-4 py-3 transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  Chiama
                </a>
                <a
                  href="https://wa.me/393773060029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-secondary/40 text-cream font-body font-medium rounded-full px-4 py-3 transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogCTA;
