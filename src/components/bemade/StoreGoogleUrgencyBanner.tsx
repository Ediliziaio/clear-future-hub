import { AlertTriangle } from "lucide-react";

const getDaysUntilEndOfMonth = () => {
  const today = new Date();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  return lastDayOfMonth.getDate() - today.getDate();
};

const StoreGoogleUrgencyBanner = () => {
  const daysRemaining = getDaysUntilEndOfMonth();

  return (
    <div className="relative z-[60] bg-gradient-bordeaux py-2.5 md:py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center">
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse flex-shrink-0" />
        <p className="text-xs md:text-sm font-medium text-cream">
          <span className="md:hidden">
            <span className="font-bold">⚡ -70%</span> Pronta Consegna — <span className="font-bold">{daysRemaining}gg!</span>
          </span>
          <span className="hidden md:inline">
            <span className="font-bold">ATTENZIONE:</span> Sconti fino al <span className="font-bold">-70%</span> sui divani in PRONTA CONSEGNA — l'offerta scade tra
            <span className="font-bold"> {daysRemaining} GIORNI</span>. Blocca ora il tuo Coupon Sconto.
          </span>
        </p>
        <AlertTriangle className="w-4 h-4 text-cream animate-pulse hidden md:block flex-shrink-0" />
      </div>
    </div>
  );
};

export default StoreGoogleUrgencyBanner;
