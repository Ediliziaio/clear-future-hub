import { Helmet } from "react-helmet-async";
import LettiUrgencyBanner from "@/components/letti/LettiUrgencyBanner";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import LettiHero from "@/components/letti/LettiHero";
import LettiDiscountBanner from "@/components/letti/LettiDiscountBanner";
import LettiIntroSection from "@/components/letti/LettiIntroSection";
import LettiProblemSection from "@/components/letti/LettiProblemSection";
import FactorySection from "@/components/bemade/FactorySection";
import ProductionGallerySection from "@/components/bemade/ProductionGallerySection";
import LettiSolutionSection from "@/components/letti/LettiSolutionSection";
import ProcessSection from "@/components/bemade/ProcessSection";
import LettiOfferSection from "@/components/letti/LettiOfferSection";
import StatisticsSection from "@/components/bemade/StatisticsSection";
import LettiProductCatalog from "@/components/letti/LettiProductCatalog";
import TestimonialsSection from "@/components/bemade/TestimonialsSection";
import LettiGuaranteesSection from "@/components/letti/LettiGuaranteesSection";
import ShowroomMapSection from "@/components/bemade/ShowroomMapSection";
import CTAFormSection from "@/components/bemade/CTAFormSection";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import LuminescentBackground from "@/components/bemade/LuminescentBackground";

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
          <FactorySection />
          <ProductionGallerySection />
          <LettiSolutionSection />
          <ProcessSection />
          <LettiOfferSection onOpenContact={scrollToForm} />
          <StatisticsSection />
          <LettiProductCatalog onOpenContact={scrollToForm} />
          <TestimonialsSection />
          <LettiGuaranteesSection />
          <ShowroomMapSection />
          <CTAFormSection />
        </main>
        
        <BeMadeFooter />
        <FloatingCTA />
      </div>
    </>
  );
};

export default LettiMaterassi;
