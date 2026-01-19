import { useInView } from "@/hooks/useInView";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Image, Video } from "lucide-react";

// Import laboratory photos
import sparachiodi from "@/assets/laboratorio/sparachiodi.jpg";
import magazzinoTelai from "@/assets/laboratorio/magazzino-telai.jpg";
import cinghieElastiche from "@/assets/laboratorio/cinghie-elastiche.jpg";
import taglioTessuto from "@/assets/laboratorio/taglio-tessuto.jpg";
import montaggio from "@/assets/laboratorio/montaggio.jpg";
import cucitura from "@/assets/laboratorio/cucitura.jpg";
import meccanismoRelax from "@/assets/laboratorio/meccanismo-relax.jpg";
import controlloQualita from "@/assets/laboratorio/controllo-qualita.jpg";
import divanoFinito from "@/assets/laboratorio/divano-finito.jpg";
import fabbricaAerea from "@/assets/laboratorio/fabbrica-aerea.jpg";

const LettiProductionGallerySection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const galleryImages = [
    { id: 1, src: fabbricaAerea, title: "La nostra fabbrica" },
    { id: 2, src: magazzinoTelai, title: "Telai in legno massello" },
    { id: 3, src: cinghieElastiche, title: "Sistema di molleggio premium" },
    { id: 4, src: sparachiodi, title: "Assemblaggio struttura" },
    { id: 5, src: taglioTessuto, title: "Taglio tessuti" },
    { id: 6, src: montaggio, title: "Montaggio componenti" },
    { id: 7, src: cucitura, title: "Cucitura artigianale" },
    { id: 8, src: meccanismoRelax, title: "Meccanismi motorizzati" },
    { id: 9, src: controlloQualita, title: "Controllo qualità" },
    { id: 10, src: divanoFinito, title: "Il risultato finale" },
  ];

  // YouTube video ID - Titolare presentation
  const youtubeVideoId = "uV969PlBLsU";

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section ref={ref} className="py-16 md:py-24 bg-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Dietro le Quinte
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Il Nostro <span className="text-primary">Laboratorio</span>
          </h2>
          <p 
            className={`text-lg text-cream/60 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Scopri dove nascono i letti più riposanti della Brianza. Ogni giorno, i nostri artigiani 
            trasformano materiali pregiati in opere d'arte per la tua camera da letto.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Photo Gallery Carousel */}
          <div 
            className={`transition-all duration-700 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <Image className="w-5 h-5 text-primary" />
              <h3 className="font-heading text-xl text-cream">Galleria Foto</h3>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden bg-background/50 border border-border aspect-[4/3] group">
              {/* Main slide */}
              <div className="absolute inset-0">
                <img 
                  src={galleryImages[currentSlide].src} 
                  alt={galleryImages[currentSlide].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay with title */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-cream font-heading text-lg">{galleryImages[currentSlide].title}</p>
                </div>
              </div>

              {/* Navigation arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center text-cream hover:bg-primary/20 hover:border-primary transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center text-cream hover:bg-primary/20 hover:border-primary transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slide counter */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/80 border border-border">
                <span className="text-xs text-cream">
                  {currentSlide + 1} / {galleryImages.length}
                </span>
              </div>
            </div>

            {/* Thumbnail dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide 
                      ? "bg-primary w-6" 
                      : "bg-cream/30 hover:bg-cream/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* YouTube Video Section */}
          <div 
            className={`transition-all duration-700 delay-400 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-5 h-5 text-secondary" />
              <h3 className="font-heading text-xl text-cream">Le Parole del Fondatore</h3>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-background/50 border border-border aspect-[4/3]">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0`}
                title="BeMade - Le Parole del Fondatore"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Video description */}
            <p className="text-cream/50 text-sm mt-4 text-center">
              Ascolta direttamente da chi ha fondato BeMade la passione che mettiamo in ogni letto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LettiProductionGallerySection;