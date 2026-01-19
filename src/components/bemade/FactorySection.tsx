import { useInView } from "@/hooks/useInView";
import { Factory, Users, Hammer, Layers, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

// Import real factory images
import controlloCuscinoImg from "@/assets/laboratorio/controllo-cuscino.jpg";
import magazzinoStruttureImg from "@/assets/laboratorio/magazzino-strutture.jpg";
import avvitaturaMeccanismoImg from "@/assets/laboratorio/avvitatura-meccanismo.jpg";
import montaggioSedutaImg from "@/assets/laboratorio/montaggio-seduta.jpg";
import tappezzeriaSparachiodiImg from "@/assets/laboratorio/tappezzeria-sparachiodi.jpg";

const FactorySection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    { src: controlloCuscinoImg, caption: "Controllo qualità dei cuscini" },
    { src: tappezzeriaSparachiodiImg, caption: "Tappezzeria artigianale" },
    { src: avvitaturaMeccanismoImg, caption: "Montaggio meccanismi relax" },
    { src: montaggioSedutaImg, caption: "Assemblaggio sedute" },
    { src: magazzinoStruttureImg, caption: "Strutture in legno massello" },
  ];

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
    { value: "20.000+", label: "Divani Realizzati" },
    { value: "200+", label: "Tessuti Disponibili" },
    { value: "100%", label: "Made in Brianza" },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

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
            <span className="text-xs md:text-sm text-primary font-medium">Dal Laboratorio al Tuo Salotto</span>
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
            Produciamo ogni singolo divano nel nostro laboratorio in Brianza. 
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

        {/* Factory Gallery */}
        <div 
          className={`mb-12 md:mb-20 transition-all duration-700 delay-400 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Main Image with Navigation */}
          <div className="relative rounded-xl md:rounded-2xl overflow-hidden border border-border group">
            <div className="aspect-[16/9] md:aspect-[21/9]">
              <img 
                src={galleryImages[currentImageIndex].src}
                alt={galleryImages[currentImageIndex].caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>

            {/* Navigation arrows */}
            <button 
              onClick={prevImage}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-charcoal/80 hover:bg-charcoal flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 md:opacity-100"
              aria-label="Immagine precedente"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-cream" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-charcoal/80 hover:bg-charcoal flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 md:opacity-100"
              aria-label="Immagine successiva"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-cream" />
            </button>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
              <p className="text-cream text-sm md:text-base font-medium">
                {galleryImages[currentImageIndex].caption}
              </p>
            </div>

            {/* Image dots */}
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex gap-2">
              {galleryImages.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-colors ${
                    idx === currentImageIndex ? "bg-primary" : "bg-cream/50"
                  }`}
                  aria-label={`Vai all'immagine ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnail strip - desktop only */}
          <div className="hidden md:grid grid-cols-5 gap-3 mt-4">
            {galleryImages.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`aspect-[16/9] rounded-lg overflow-hidden border-2 transition-all ${
                  idx === currentImageIndex 
                    ? "border-primary shadow-bordeaux" 
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img 
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Features grid - 2x2 on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group p-4 md:p-6 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-700 hover:shadow-bordeaux ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${500 + index * 100}ms` }}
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
      </div>
    </section>
  );
};

export default FactorySection;
