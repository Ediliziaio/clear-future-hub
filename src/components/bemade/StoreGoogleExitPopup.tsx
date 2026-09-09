import { useState, useEffect, useCallback } from "react";
import { X, Tag, Truck } from "lucide-react";
import EicForm from "@/components/bemade/EicForm";

const StoreGoogleExitPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if ("ontouchstart" in window) return;
    if (sessionStorage.getItem("storeGoogleExitPopupShown") === "true") return;

    let ready = false;
    const readyTimer = setTimeout(() => {
      ready = true;
    }, 5000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (!ready) return;
      if (e.clientY <= 0) {
        sessionStorage.setItem("storeGoogleExitPopupShown", "true");
        setIsOpen(true);
      }
    };

    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      clearTimeout(readyTimer);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 animate-in fade-in-0 duration-300"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-card border border-border rounded-2xl p-6 md:p-8 shadow-2xl animate-in zoom-in-95 fade-in-0 duration-300 max-h-[95vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity text-cream"
          aria-label="Chiudi"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 mb-4">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Solo Pronta Consegna — Fino a Fine Mese</span>
          </div>
          <h2 className="font-heading text-xl md:text-2xl text-cream mb-2">
            Sconti fino al <span className="text-primary">-70%</span> sui{" "}
            <span className="text-primary">Pronta Consegna</span>
          </h2>
          <p className="text-cream/80 text-sm md:text-base font-semibold mb-1 flex items-center justify-center gap-2">
            <Tag className="w-4 h-4 text-secondary" />
            Blocca ora il Tuo Coupon Sconto
          </p>
          <p className="text-cream/60 text-xs md:text-sm">
            Solo su modelli selezionati disponibili in magazzino. Offerta valida fino a fine mese.
          </p>
        </div>

        <iframe
          src="https://api.leadconnectorhq.com/widget/form/ltshID1edv7EC9ElGsEq"
          style={{ width: "100%", height: "478px", border: "none", borderRadius: "4px" }}
          id="store-google-exit-popup-ltshID1edv7EC9ElGsEq"
          data-layout='{"id":"INLINE"}'
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name="Modulo Contatto Store"
          data-height="478"
          data-layout-iframe-id="store-google-exit-popup-ltshID1edv7EC9ElGsEq"
          data-form-id="ltshID1edv7EC9ElGsEq"
          title="Modulo Contatto Store"
        />
      </div>
    </div>
  );
};

export default StoreGoogleExitPopup;
