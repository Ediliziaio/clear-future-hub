import { useInView } from "@/hooks/useInView";
import { Factory, Award, Users, Hammer, Layers, CheckCircle2 } from "lucide-react";

const FactorySection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const features = [
    {
      icon: Factory,
      title: "Controllo Totale della Filiera",
      description: "Dalla materia prima al divano finito, tutto nasce nelle nostre mani. Zero intermediari.",
    },
    {
      icon: Users,
      title: "Artigiani con 20+ Anni di Esperienza",
      description: "Maestri tappezzieri che hanno dedicato la vita all'arte del divano.",
    },
    {
      icon: Layers,
      title: "Materiali Selezionati a Mano",
      description: "Ogni tessuto, pelle e imbottitura viene scelto personalmente dai nostri esperti.",
    },
    {
      icon: Hammer,
      title: "Lavorazione 100% Artigianale",
      description: "Ogni cucitura, ogni piega, ogni dettaglio è fatto a mano nel nostro laboratorio.",
    },
  ];

  const numbers = [
    { value: "20+", label: "Anni di Esperienza" },
    { value: "1000+", label: "Divani Realizzati" },
    { value: "200+", label: "Tessuti Disponibili" },
    { value: "100%", label: "Made in Brianza" },
  ];

  return (
    <section id="la-fabbrica" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-20 right-0 w-1/3 h-px bg-gradient-to-l from-transparent via-secondary/30 to-transparent" />
      <div className="absolute top-1/4 right-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-secondary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Main headline */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Factory className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Dal Laboratorio al Tuo Salotto</span>
          </div>
          
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Non Siamo Rivenditori.{" "}
            <span className="text-primary">Siamo la Fabbrica.</span>
          </h2>
          
          <p 
            className={`text-lg md:text-xl text-cream/70 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Dal 2003, produciamo ogni singolo divano nel nostro laboratorio in Brianza. 
            Quando acquisti da noi, stai comprando direttamente dal produttore — 
            <span className="text-secondary"> nessun ricarico, nessun passaggio intermedio</span>.
          </p>
        </div>

        {/* Numbers grid */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {numbers.map((item, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {item.value}
              </div>
              <p className="text-sm text-cream/60 uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-700 hover:shadow-bordeaux ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg text-cream mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-cream/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Factory image placeholder */}
        <div 
          className={`mt-16 rounded-2xl overflow-hidden bg-gradient-to-br from-muted to-background border border-border aspect-[21/9] flex items-center justify-center transition-all duration-700 delay-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center">
            <Factory className="w-16 h-16 text-primary/30 mx-auto mb-4" />
            <p className="text-cream/40 text-sm">Inserire foto del laboratorio / artigiani al lavoro</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FactorySection;
