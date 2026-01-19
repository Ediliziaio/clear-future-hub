import { useInView } from "@/hooks/useInView";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Image, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductionGallerySection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [currentSlide, setCurrentSlide] = useState(0);

  // Placeholder images - will be replaced with actual factory photos
  const galleryImages = [
    { id: 1, placeholder: true, title: "Il nostro laboratorio" },
    { id: 2, placeholder: true, title: "Artigiani al lavoro" },
    { id: 3, placeholder: true, title: "Selezione materiali" },
    { id: 4, placeholder: true, title: "Cucitura artigianale" },
    { id: 5, placeholder: true, title: "Controllo qualità" },
    { id: 6, placeholder: true, title: "Prodotto finito" },
  ];

  // YouTube video placeholder - replace VIDEO_ID with actual YouTube video ID
  const youtubeVideoId = ""; // Add your YouTube video ID here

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
            Scopri dove nascono i divani più ammirati della Brianza. Ogni giorno, i nostri artigiani 
            trasformano materiali pregiati in opere d'arte per il tuo salotto.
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
            
            <div className="relative rounded-2xl overflow-hidden bg-background/50 border border-border aspect-[4/3]">
              {/* Main slide */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-background">
                {galleryImages[currentSlide].placeholder ? (
                  <div className="text-center p-8">
                    <Image className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                    <p className="text-cream/40 text-sm">{galleryImages[currentSlide].title}</p>
                    <p className="text-cream/30 text-xs mt-2">Carica foto laboratorio</p>
                  </div>
                ) : (
                  <img 
                    src={galleryImages[currentSlide].title} 
                    alt={galleryImages[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Navigation arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center text-cream hover:bg-primary/20 hover:border-primary transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center text-cream hover:bg-primary/20 hover:border-primary transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Slide counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background/80 border border-border">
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
              <h3 className="font-heading text-xl text-cream">Video Tour</h3>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-background/50 border border-border aspect-[4/3]">
              {youtubeVideoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideoId}?rel=0`}
                  title="BeMade - Tour del Laboratorio"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-background group cursor-pointer hover:bg-muted/50 transition-all">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 group-hover:scale-110 transition-all">
                      <Play className="w-8 h-8 text-primary ml-1" />
                    </div>
                    <p className="text-cream/60 text-sm">Video Tour del Laboratorio</p>
                    <p className="text-cream/30 text-xs mt-2">Inserisci ID video YouTube</p>
                  </div>
                </div>
              )}
            </div>

            {/* Video description */}
            <p className="text-cream/50 text-sm mt-4 text-center">
              Guarda come nascono i nostri divani: dalla selezione dei materiali al prodotto finito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductionGallerySection;
