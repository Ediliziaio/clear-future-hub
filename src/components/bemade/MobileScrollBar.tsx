import { useState, useEffect } from "react";
import { Phone, MessageSquare, Zap } from "lucide-react";

const getDaysUntilEndOfMonth = () => {
  const today = new Date();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return lastDayOfMonth.getDate() - today.getDate();
};

interface MobileScrollBarProps {
  discountPercent?: number;
}

const MobileScrollBar = ({ discountPercent = 50 }: MobileScrollBarProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const daysRemaining = getDaysUntilEndOfMonth();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden animate-fade-up">
      <div className="bg-gradient-bordeaux px-3 py-2.5 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          {/* Discount message */}
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <Zap className="w-4 h-4 text-cream flex-shrink-0" />
            <span className="text-xs font-bold text-cream truncate">
              ⚡ -{discountPercent}% scade tra {daysRemaining} giorni!
            </span>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Phone */}
            <a
              href="tel:+3903621583295"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/30 transition-colors"
              aria-label="Chiama ora"
            >
              <Phone className="w-5 h-5 text-cream" />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/393400567815"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
              aria-label="Contattaci su WhatsApp"
            >
              <MessageSquare className="w-5 h-5 text-cream" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileScrollBar;
