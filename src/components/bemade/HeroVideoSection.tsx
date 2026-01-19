import { useInView } from "@/hooks/useInView";
import { Play } from "lucide-react";
import { useState } from "react";

const HeroVideoSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Replace with your actual YouTube video ID
  const youtubeVideoId = ""; // Add your YouTube video ID here

  return (
    <section ref={ref} className="py-12 md:py-16 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Video container */}
          <div 
            className={`relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-elegant transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Golden frame effect */}
            <div className="absolute inset-0 rounded-2xl border-4 border-primary/20 pointer-events-none z-10" />
            
            {/* Aspect ratio container */}
            <div className="aspect-video relative bg-gradient-to-br from-muted to-background">
              {youtubeVideoId && isPlaying ? (
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0`}
                  title="BeMade - La Nostra Storia"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <button 
                  onClick={() => youtubeVideoId && setIsPlaying(true)}
                  className="absolute inset-0 flex flex-col items-center justify-center group cursor-pointer"
                >
                  {/* Decorative background pattern */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, var(--primary) 1px, transparent 0)`,
                    backgroundSize: '24px 24px',
                  }} />
                  
                  {/* Play button */}
                  <div className="relative">
                    {/* Glow effect */}
                    <div className="absolute inset-0 w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/30 blur-xl group-hover:bg-primary/50 transition-all animate-pulse" />
                    
                    {/* Button */}
                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-bordeaux-dark border-4 border-primary/50 flex items-center justify-center group-hover:scale-110 group-hover:border-primary transition-all duration-300 shadow-bordeaux">
                      <Play className="w-10 h-10 md:w-14 md:h-14 text-cream ml-2" fill="currentColor" />
                    </div>
                  </div>
                  
                  {/* Text */}
                  <p className="mt-6 text-cream/80 text-lg md:text-xl font-heading">
                    Guarda il Video
                  </p>
                  <p className="text-cream/50 text-sm mt-1">
                    Scopri la nostra storia
                  </p>

                  {/* Placeholder text if no video */}
                  {!youtubeVideoId && (
                    <p className="absolute bottom-4 text-cream/30 text-xs">
                      Inserisci ID video YouTube per attivare
                    </p>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Caption */}
          <p 
            className={`text-center text-cream/50 text-sm mt-4 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Scopri come nascono i divani più ammirati della Brianza
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroVideoSection;
