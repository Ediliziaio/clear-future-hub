import { useInView } from "@/hooks/useInView";
import { Quote, Star } from "lucide-react";

const LettiTestimonialsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const testimonials = [
    {
      text: "Il nostro nuovo letto matrimoniale è stato consegnato stamattina… STUPENDO!!!! Materasso perfetto, finalmente dormiamo bene. Siamo super entusiasti dell'esperienza con BeMade: personale gentile e qualificato.",
      name: "Cliente verificato",
      location: "Trustpilot",
      product: "Letto matrimoniale + materasso",
    },
    {
      text: "Finalmente dormiamo bene! Il materasso su misura con le zone differenziate ha cambiato le nostre notti. I ragazzi che ci hanno consegnato e montato il letto sono stati puntuali, precisi e gentilissimi.",
      name: "Cliente verificato",
      location: "Meda",
      product: "Sistema letto completo",
    },
    {
      text: "Da quando abbiamo il nuovo letto BeMade, mi sveglio riposato come non succedeva da anni. Il materasso con rigidità personalizzata è stata una rivelazione per la mia schiena. Qualità eccezionale.",
      name: "Cliente verificato",
      location: "Trustpilot",
      product: "Letto contenitore + materasso",
    },
    {
      text: "Ho provato decine di materassi nei negozi, questo è l'unico che mi ha risolto i dolori alla schiena. I consulenti BeMade hanno capito subito le mie esigenze. Su misura e unico, a prezzi accessibili.",
      name: "Cliente verificato",
      location: "Meda",
      product: "Materasso ortopedico su misura",
    },
    {
      text: "Assistenza pre e post acquisto eccezionale. Hanno saputo soddisfare tutte le nostre esigenze per la camera da letto. Il letto è di ottima qualità e il materasso è favoloso.",
      name: "Cliente verificato",
      location: "Trustpilot",
      product: "Letto con testiera imbottita",
    },
    {
      text: "Qualità Made in Brianza anche per i letti, proprio come i divani che avevamo già comprato. Esperienza di acquisto molto positiva: bellezza e qualità dei prodotti. Complimenti a questa bella realtà!",
      name: "Cliente verificato",
      location: "Arcore",
      product: "Camera completa",
    },
  ];

  return (
    <section id="testimonianze" ref={ref} className="py-16 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative quote marks - smaller on mobile */}
      <div className="absolute top-10 md:top-20 left-4 md:left-10 opacity-5">
        <Quote className="w-20 h-20 md:w-40 md:h-40 text-primary" />
      </div>
      <div className="absolute bottom-10 md:bottom-20 right-4 md:right-10 opacity-5 rotate-180">
        <Quote className="w-20 h-20 md:w-40 md:h-40 text-primary" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <p 
            className={`text-secondary font-body text-xs md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] mb-3 md:mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Testimonianze Verificate
          </p>
          <h2 
            className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-5 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Cosa Dicono Chi Ha Già Scelto{" "}
            <span className="text-primary">I Nostri Letti</span>
          </h2>

          {/* Trustpilot badge - more compact on mobile */}
          <a 
            href="https://it.trustpilot.com/review/bemade.it" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-card border border-border hover:border-green-500/50 transition-all duration-500 group ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < 4 ? "text-green-500 fill-green-500" : "text-green-500 fill-green-500/50"}`} 
                />
              ))}
            </div>
            <span className="text-cream text-xs md:text-sm">
              <strong className="text-green-500">4.6/5</strong> <span className="hidden sm:inline">su Trustpilot — </span>Leggi le recensioni
            </span>
          </a>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-card/30 border border-border/50 rounded-xl p-4 md:p-6 transition-all duration-700 hover:border-primary/30 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-3 md:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-500 fill-green-500" />
                ))}
              </div>
              
              {/* Quote text - line clamp on mobile */}
              <blockquote className="text-cream/80 text-sm leading-relaxed mb-4 md:mb-6 line-clamp-4 md:line-clamp-none">
                "{testimonial.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 md:gap-4 border-t border-border/30 pt-3 md:pt-4">
                {/* Avatar placeholder */}
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-green-500/30 to-secondary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-cream font-heading text-xs md:text-sm">
                    ✓
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-cream font-medium text-sm truncate">{testimonial.name}</p>
                  <p className="text-cream/50 text-xs">{testimonial.location}</p>
                  <p className="text-secondary text-xs truncate">{testimonial.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LettiTestimonialsSection;