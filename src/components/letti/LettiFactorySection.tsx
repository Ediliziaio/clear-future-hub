import { useInView } from "@/hooks/useInView";
import { Factory, Users, Hammer, Layers } from "lucide-react";

// Import factory images
import controlloQualita from "@/assets/factory/controllo-qualita.jpg";
import artigianoBemade from "@/assets/factory/artigiano-bemade.jpg";
import preparazioneSpedizione from "@/assets/factory/preparazione-spedizione.jpg";
import magazzinoTelai from "@/assets/factory/magazzino-telai.jpg";
import montaggioMeccanismo from "@/assets/factory/montaggio-meccanismo.jpg";
import assemblaggioDivano from "@/assets/factory/assemblaggio-divano.jpg";
import sparachiodi from "@/assets/factory/sparachiodi.jpg";

const LettiFactorySection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const features = [
    {
      icon: Factory,
      title: "Controllo Totale della Filiera",
      description: "Dalla materia prima al letto finito, tutto nasce nelle nostre mani. Zero intermediari.",
    },
    {
      icon: Users,
      title: "Artigiani con 20+ Anni di Esperienza",
      description: "Maestri artigiani che hanno dedicato la vita all'arte del riposo.",
    },
    {
      icon: Layers,
      title: "Materiali Selezionati a Mano",
      description: "Ogni tessuto, legno e imbottitura viene scelto personalmente dai nostri esperti.",
    },
    {
      icon: Hammer,
      title: "Lavorazione 100% Artigianale",
      description: "Ogni cucitura, ogni giunzione, ogni dettaglio è fatto a mano nel nostro laboratorio.",
    },
  ];

  const numbers = [
    { value: "20+", label: "Anni di Esperienza" },
    { value: "15.000+", label: "Letti Realizzati" },
    { value: "100+", label: "Tessuti Disponibili" },
    { value: "100%", label: "Made in Brianza" },
  ];

  return (
    <section id="la-fabbrica" ref={ref} className="py-16 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements - hidden on mobile */}
      <div className="hidden md:block absolute top-20 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="hidden md:block absolute bottom-20 right-0 w-1/3 h-px bg-gradient-to-l from-transparent via-secondary/30 to-transparent" />
      <div className="hidden md:block absolute top-1/4 right-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
      <div className="hidden md:block absolute bottom-1/4 left-10 w-80 h-80 bg-secondary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Main headline */}
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <div 
            className={`inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 md:mb-6 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Factory className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
            <span className="text-xs md:text-sm text-primary font-medium">Dal Laboratorio alla Tua Camera</span>
          </div>
          
          <h2 
            className={`font-heading text-2xl md:text-4xl lg:text-5xl text-cream mb-4 md:mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Non Siamo Rivenditori.{" "}
            <span className="text-primary">Siamo la Fabbrica.</span>
          </h2>
          
          <p 
            className={`text-base md:text-xl text-cream/70 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Produciamo ogni singolo letto e materasso nel nostro laboratorio in Brianza. 
            Quando acquisti da noi, stai comprando direttamente dal produttore — 
            <span className="text-secondary"> nessun ricarico, nessun passaggio intermedio</span>.
          </p>
        </div>

        {/* Numbers grid */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-20 transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {numbers.map((item, index) => (
            <div 
              key={index}
              className="text-center p-4 md:p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-2xl md:text-5xl font-bold text-primary mb-1 md:mb-2">
                {item.value}
              </div>
              <p className="text-xs md:text-sm text-cream/60 uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Features grid - 2x2 on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group p-4 md:p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-700 hover:shadow-bordeaux ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              </div>
              <h3 className="font-heading text-sm md:text-lg text-cream mb-1 md:mb-2">
                {feature.title}
              </h3>
              <p className="text-xs md:text-sm text-cream/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Factory photo gallery */}
        <div 
          className={`mt-10 md:mt-16 transition-all duration-700 delay-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Main featured image */}
          <div className="rounded-xl md:rounded-2xl overflow-hidden mb-3 md:mb-4">
            <img 
              src={controlloQualita} 
              alt="Controllo qualità artigianale del letto" 
              className="w-full h-[200px] md:h-[400px] object-cover"
            />
          </div>
          
          {/* Photo grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {[
              { src: montaggioMeccanismo, alt: "Montaggio struttura letto" },
              { src: sparachiodi, alt: "Lavorazione con sparachiodi" },
              { src: magazzinoTelai, alt: "Magazzino telai in legno" },
              { src: assemblaggioDivano, alt: "Assemblaggio struttura" },
              { src: artigianoBemade, alt: "Artigiano BeMade al lavoro" },
              { src: preparazioneSpedizione, alt: "Preparazione spedizione" },
            ].map((photo, index) => (
              <div 
                key={index}
                className="rounded-lg md:rounded-xl overflow-hidden aspect-square group"
              >
                <img 
                  src={photo.src} 
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiFactorySection;