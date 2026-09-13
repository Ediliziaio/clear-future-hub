import { useState, useEffect, useCallback } from "react";
import { X, Clock } from "lucide-react";
import EicForm from "@/components/bemade/EicForm";

const ExitIntentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    // Don't run on mobile/touch devices
    if ("ontouchstart" in window) return;

    // Check if already shown this session
    if (sessionStorage.getItem("exitPopupShown") === "true") return;

    let ready = false;
    const readyTimer = setTimeout(() => {
      ready = true;
    }, 5000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (!ready) return;
      if (e.clientY <= 0) {
        sessionStorage.setItem("exitPopupShown", "true");
        setIsOpen(true);
      }
    };

    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(readyTimer);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);




  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/80 animate-in fade-in-0 duration-300"
        onClick={handleClose}
      />

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg bg-card border border-border rounded-2xl p-6 md:p-8 shadow-2xl animate-in zoom-in-95 fade-in-0 duration-300">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity text-cream"
          aria-label="Chiudi"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Offerta a tempo limitato</span>
          </div>
          <h2 className="font-heading text-xl md:text-2xl text-cream mb-2">
            Aspetta! Il Prezzo Bloccato{" "}
            <span className="text-primary">Sta Per Scadere</span>
          </h2>
          <p className="text-cream/70 text-sm md:text-base">
            Prenota ora la tua visita gratuita e blocca lo sconto del 50% prima che scada
          </p>
        </div>

        {/* Form */}
        <EicForm slug="bemade-nuovo" title="Prenota la Tua Visita Gratuita" />

      </div>
    </div>
  );
};

export default ExitIntentPopup;
