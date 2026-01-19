import { AlertTriangle } from "lucide-react";

const UrgencyBanner = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-bordeaux py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse" />
        <p className="text-xs md:text-sm font-medium text-cream">
          <span className="font-bold">ATTENZIONE:</span> Offerta valida SOLO fino al 31 di questo mese — 
          <span className="font-bold"> Sconto fino al 50%</span> su TUTTA la Collezione Artigianale
        </p>
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse hidden md:block" />
      </div>
    </div>
  );
};

export default UrgencyBanner;
