import { Helmet } from "react-helmet-async";
import LettiUrgencyBanner from "@/components/letti/LettiUrgencyBanner";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import LettiHero from "@/components/letti/LettiHero";
import LettiDiscountBanner from "@/components/letti/LettiDiscountBanner";
import LettiIntroSection from "@/components/letti/LettiIntroSection";
import LettiProblemSection from "@/components/letti/LettiProblemSection";
import LettiFactorySection from "@/components/letti/LettiFactorySection";
import LettiProductionGallerySection from "@/components/letti/LettiProductionGallerySection";
import LettiSolutionSection from "@/components/letti/LettiSolutionSection";
import LettiProcessSection from "@/components/letti/LettiProcessSection";
import LettiOfferSection from "@/components/letti/LettiOfferSection";
import LettiStatisticsSection from "@/components/letti/LettiStatisticsSection";
import LettiProductCatalog from "@/components/letti/LettiProductCatalog";
import LettiTestimonialsSection from "@/components/letti/LettiTestimonialsSection";
import LettiGuaranteesSection from "@/components/letti/LettiGuaranteesSection";
import ShowroomMapSection from "@/components/bemade/ShowroomMapSection";
import LettiCTAFormSection from "@/components/letti/LettiCTAFormSection";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import LuminescentBackground from "@/components/bemade/LuminescentBackground";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";

const LettiMaterassi = () => {
  const scrollToForm = () => {
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>BeMade | Letti e Materassi Artigianali Made in Brianza — Sconto 30%</title>
        <meta 
          name="description" 
          content="Letti e materassi artigianali su misura Made in Brianza. Direttamente dalla fabbrica, zero intermediari. Sconto 30% fino a fine mese. Garanzia 15 anni. Showroom a Meda e Arcore." 
        />
        <meta name="keywords" content="letti artigianali, materassi su misura, letti Brianza, materassi Meda, letti Arcore, materassi Made in Italy, fabbrica letti, produttori materassi" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Helmet>

      <div className="min-h-screen bg-background relative">
        <LuminescentBackground />
        <LettiUrgencyBanner />
        <BeMadeHeader onOpenContact={scrollToForm} />
        
        <main>
          <LettiHero onOpenContact={scrollToForm} />
          <LettiDiscountBanner onOpenContact={scrollToForm} />
          <LettiIntroSection />
          <LettiProblemSection />
          <LettiFactorySection />
          <LettiProductionGallerySection />
          <LettiSolutionSection />
          <LettiProcessSection />
          <LettiOfferSection onOpenContact={scrollToForm} />
          <LettiStatisticsSection />
          <LettiProductCatalog onOpenContact={scrollToForm} />
          <LettiTestimonialsSection />
          <LettiGuaranteesSection />
          <ShowroomMapSection />
          <LettiCTAFormSection />
        </main>
        
        <BeMadeFooter />
        <FloatingCTA />
        <MobileScrollBar discountText="⚡ -30% fino al 31" />
      </div>
    </>
  );
};

export default LettiMaterassi;
