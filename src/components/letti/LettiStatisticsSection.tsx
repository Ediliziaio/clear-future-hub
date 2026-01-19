import { useInView } from "@/hooks/useInView";
import { Star } from "lucide-react";

const LettiStatisticsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const stats = [
    {
      value: "+500",
      label: "Recensioni Google",
      sublabel: "4.8 stelle",
      hasStars: true,
    },
    {
      value: "20+",
      label: "Anni di Esperienza",
      sublabel: "Dal 2003",
      hasStars: false,
    },
    {
      value: "15.000+",
      label: "Letti Realizzati",
      sublabel: "E contando",
      hasStars: false,
    },
    {
      value: "100+",
      label: "Tessuti e Rivestimenti",
      sublabel: "Disponibili",
      hasStars: false,
    },
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 bg-gradient-to-r from-primary/10 via-background to-secondary/10 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] animate-orb-1" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] animate-orb-2" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`text-center p-6 md:p-8 rounded-2xl bg-card/30 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-700 hover:shadow-bordeaux group ${
                isInView ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Stars for reviews */}
              {stat.hasStars && (
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < 5 ? "text-yellow-400 fill-yellow-400" : "text-cream/30"}`} 
                    />
                  ))}
                </div>
              )}

              {/* Value */}
              <div className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-2 transition-all duration-300 ${
                stat.hasStars ? "text-yellow-400" : "text-primary"
              } group-hover:scale-110`}>
                {stat.value}
              </div>

              {/* Label */}
              <p className="text-cream text-sm md:text-base font-medium mb-1">
                {stat.label}
              </p>

              {/* Sublabel */}
              <p className="text-cream/50 text-xs md:text-sm">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>

        {/* Google badge callout */}
        <div 
          className={`mt-10 text-center transition-all duration-700 delay-500 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a 
            href="https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border hover:border-yellow-400/50 transition-all duration-300 group"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-cream text-sm">
              <strong className="text-yellow-400">4.8</strong> su Google — Leggi le recensioni
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default LettiStatisticsSection;