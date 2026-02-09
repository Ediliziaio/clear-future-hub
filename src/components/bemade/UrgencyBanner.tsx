import { AlertTriangle } from "lucide-react";

const getDaysUntilEndOfMonth = () => {
  const today = new Date();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return lastDayOfMonth.getDate() - today.getDate();
};

const UrgencyBanner = () => {
  const daysRemaining = getDaysUntilEndOfMonth();

  return (
    <div className="relative z-[60] bg-gradient-bordeaux py-2.5 md:py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse flex-shrink-0" />
        <p className="text-xs md:text-sm font-medium text-cream">
          {/* Mobile: shorter text */}
          <span className="md:hidden">
            <span className="font-bold">⚡ -50%</span> scade tra <span className="font-bold">{daysRemaining} giorni!</span>
          </span>
          {/* Desktop: full text */}
          <span className="hidden md:inline">
            <span className="font-bold">ATTENZIONE:</span> Offerta valida SOLO fino a fine mese, l'offerta scade tra 
            <span className="font-bold"> {daysRemaining} GIORNI</span> — Sconto fino al 50% su TUTTA la Collezione Artigianale
          </span>
        </p>
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse hidden md:block flex-shrink-0" />
      </div>
    </div>
  );
};

export default UrgencyBanner;
