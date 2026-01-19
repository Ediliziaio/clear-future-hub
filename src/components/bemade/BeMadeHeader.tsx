import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Star } from "lucide-react";
import bemadeLogo from "@/assets/bemade-logo.png";

interface BeMadeHeaderProps {
  onOpenContact: () => void;
}

const BeMadeHeader = ({ onOpenContact }: BeMadeHeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo + Google badge */}
          <div className="flex items-center gap-3 md:gap-4">
            <a href="/" className="flex items-center">
              <img 
                src={bemadeLogo} 
                alt="BeMade - Divani Artigianali" 
                className="h-10 md:h-14 w-auto"
              />
            </a>
            {/* Google Reviews Badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 border border-border">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-cream">
                <strong className="text-yellow-400">4.8</strong> +500 recensioni
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <button 
              onClick={() => scrollToSection("collezione")}
              className="text-sm text-cream/70 hover:text-cream transition-colors font-body"
            >
              Collezione
            </button>
            <button 
              onClick={() => scrollToSection("chi-siamo")}
              className="text-sm text-cream/70 hover:text-cream transition-colors font-body"
            >
              Chi Siamo
            </button>
            <button 
              onClick={() => scrollToSection("showroom")}
              className="text-sm text-cream/70 hover:text-cream transition-colors font-body"
            >
              Showroom
            </button>
            <button 
              onClick={() => scrollToSection("testimonianze")}
              className="text-sm text-cream/70 hover:text-cream transition-colors font-body"
            >
              Testimonianze
            </button>
            <Button 
              onClick={onOpenContact}
              className="bg-primary hover:bg-bordeaux-light text-cream font-body"
            >
              Prenota Visita
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Chiudi menu" : "Apri menu"}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-cream" />
            ) : (
              <Menu className="w-6 h-6 text-cream" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border animate-fade-in bg-background/95 backdrop-blur-md">
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => scrollToSection("collezione")}
                className="text-left text-cream/70 hover:text-cream hover:bg-card/50 transition-colors font-body py-3 px-2 rounded-lg min-h-[48px]"
              >
                Collezione
              </button>
              <button 
                onClick={() => scrollToSection("chi-siamo")}
                className="text-left text-cream/70 hover:text-cream hover:bg-card/50 transition-colors font-body py-3 px-2 rounded-lg min-h-[48px]"
              >
                Chi Siamo
              </button>
              <button 
                onClick={() => scrollToSection("showroom")}
                className="text-left text-cream/70 hover:text-cream hover:bg-card/50 transition-colors font-body py-3 px-2 rounded-lg min-h-[48px]"
              >
                Showroom
              </button>
              <button 
                onClick={() => scrollToSection("testimonianze")}
                className="text-left text-cream/70 hover:text-cream hover:bg-card/50 transition-colors font-body py-3 px-2 rounded-lg min-h-[48px]"
              >
                Testimonianze
              </button>
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="mt-4 bg-primary hover:bg-bordeaux-light text-cream font-body min-h-[48px]"
              >
                Prenota Visita
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default BeMadeHeader;
