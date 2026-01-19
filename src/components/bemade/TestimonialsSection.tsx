import { useInView } from "@/hooks/useInView";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const testimonials = [
    {
      text: "Quando è arrivato il divano Infinity, mia moglie ha pianto. Non scherzo. Dopo anni di divani \"così così\", finalmente abbiamo qualcosa di cui siamo orgogliosi. Gli ospiti lo notano sempre, chiedono sempre dove l'abbiamo preso. E noi sorridiamo.",
      name: "Marco T.",
      location: "Monza",
      product: "Divano Infinity configurazione angolare",
    },
    {
      text: "Avevo un budget preciso e pensavo di dovermi accontentare. Poi sono entrata nello showroom di Meda. Stessa qualità che avevo visto in un negozio di design a Milano, ma a metà prezzo. Non ci credevo. Adesso ho il mio Dylan in salotto e ogni sera mi complimento da sola per la scelta.",
      name: "Francesca M.",
      location: "Como",
      product: "Divano Dylan 3 posti",
    },
    {
      text: "Sono un medico. La schiena per me non è un optional. Dopo 2 divani sbagliati che mi hanno peggiorato i dolori cervicali, ho trovato BeMade. Il Legend con il meccanismo a 7 posizioni mi ha cambiato la vita. La sera mi siedo, regolo l'inclinazione perfetta, e finalmente mi rilasso davvero.",
      name: "Dott. Alessandro R.",
      location: "Lecco",
      product: "Divano Legend con chaise longue",
    },
    {
      text: "Il Logan è un'opera d'arte. Ogni volta che entro in salotto mi fermo a guardarlo. Le curve, i colori, la qualità dei materiali... è esattamente quello che avevo sempre desiderato ma non pensavo esistesse. Grazie BeMade.",
      name: "Valentina B.",
      location: "Bergamo",
      product: "Divano Logan configurazione ad angolo",
    },
  ];

  return (
    <section id="testimonianze" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative quote marks */}
      <div className="absolute top-20 left-10 opacity-5">
        <Quote className="w-40 h-40 text-primary" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-5 rotate-180">
        <Quote className="w-40 h-40 text-primary" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Testimonianze
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Cosa Dicono I Clienti Che Hanno Già{" "}
            <span className="text-primary">Scelto BeMade</span>
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-card/30 border border-border/50 rounded-xl p-8 transition-all duration-700 hover:border-primary/30 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/50 mb-4" />
              
              {/* Quote text */}
              <blockquote className="text-cream/80 text-base leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                  <span className="text-cream font-heading text-lg">
                    {testimonial.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="text-cream font-medium">{testimonial.name}</p>
                  <p className="text-cream/50 text-sm">{testimonial.location}</p>
                  <p className="text-secondary text-xs">{testimonial.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
