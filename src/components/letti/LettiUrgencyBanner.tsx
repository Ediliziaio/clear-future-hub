import { AlertTriangle } from "lucide-react";

const getDaysUntilEndOfMonth = () => {
  const today = new Date();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return lastDayOfMonth.getDate() - today.getDate();
};

const LettiUrgencyBanner = () => {
  const daysRemaining = getDaysUntilEndOfMonth();

  return (
    <div className="relative z-[60] bg-gradient-to-r from-teal-dark via-secondary to-teal-dark py-2.5 md:py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="w-4 h-4 text-background animate-pulse flex-shrink-0" />
        <p className="text-xs md:text-sm font-medium text-background">
          {/* Mobile: shorter text */}
          <span className="md:hidden">
            <span className="font-bold">⚡ -30%</span> scade tra <span className="font-bold">{daysRemaining} giorni!</span>
          </span>
          {/* Desktop: full text */}
          <span className="hidden md:inline">
            <span className="font-bold">ATTENZIONE:</span> Offerta valida SOLO fino a fine mese, l'offerta scade tra 
            <span className="font-bold"> {daysRemaining} GIORNI</span> — Sconto 30% su Letti e Materassi Artigianali
          </span>
        </p>
        <AlertTriangle className="w-4 h-4 text-background animate-pulse hidden md:block flex-shrink-0" />
      </div>
    </div>
  );
};

export default LettiUrgencyBanner;
