import { AlertTriangle } from "lucide-react";

const LettiUrgencyBanner = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-teal-dark via-secondary to-teal-dark py-2.5 md:py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="w-4 h-4 text-background animate-pulse flex-shrink-0" />
        <p className="text-xs md:text-sm font-medium text-background">
          {/* Mobile: shorter text */}
          <span className="md:hidden">
            <span className="font-bold">⚡ Sconto 30%</span> fino al 31 — Offerta Limitata!
          </span>
          {/* Desktop: full text */}
          <span className="hidden md:inline">
            <span className="font-bold">ATTENZIONE:</span> Offerta valida SOLO fino al 31 di questo mese — 
            <span className="font-bold"> Sconto 30%</span> su Letti e Materassi Artigianali
          </span>
        </p>
        <AlertTriangle className="w-4 h-4 text-background animate-pulse hidden md:block flex-shrink-0" />
      </div>
    </div>
  );
};

export default LettiUrgencyBanner;
