import { useState, useEffect } from "react";
import { Phone, MessageSquare, X } from "lucide-react";

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Expanded options */}
      {isExpanded && (
        <div className="flex flex-col gap-3 animate-fade-up">
          {/* Phone */}
          <a
            href="tel:+390362158329"
            className="flex items-center gap-3 bg-card border border-border rounded-full pl-4 pr-5 py-3 text-cream shadow-lg hover:border-primary/50 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium">Chiama Ora</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/393400567815"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card border border-border rounded-full pl-4 pr-5 py-3 text-cream shadow-lg hover:border-secondary/50 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-sm font-medium">WhatsApp</span>
          </a>
        </div>
      )}

      {/* Main toggle button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
          isExpanded 
            ? "bg-card border border-border" 
            : "bg-primary glow-bordeaux animate-glow-pulse"
        }`}
      >
        {isExpanded ? (
          <X className="w-6 h-6 text-cream" />
        ) : (
          <MessageSquare className="w-6 h-6 text-cream" />
        )}
      </button>
    </div>
  );
};

export default FloatingCTA;
