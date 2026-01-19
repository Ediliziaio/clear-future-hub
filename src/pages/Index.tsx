import { Helmet } from "react-helmet-async";
import UrgencyBanner from "@/components/bemade/UrgencyBanner";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeHero from "@/components/bemade/BeMadeHero";
import IntroSection from "@/components/bemade/IntroSection";
import ProblemSection from "@/components/bemade/ProblemSection";
import SolutionSection from "@/components/bemade/SolutionSection";
import OfferSection from "@/components/bemade/OfferSection";
import ProductCatalog from "@/components/bemade/ProductCatalog";
import TestimonialsSection from "@/components/bemade/TestimonialsSection";
import GuaranteesSection from "@/components/bemade/GuaranteesSection";
import ShowroomMapSection from "@/components/bemade/ShowroomMapSection";
import CTAFormSection from "@/components/bemade/CTAFormSection";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import LuminescentBackground from "@/components/bemade/LuminescentBackground";

const Index = () => {
  const scrollToForm = () => {
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>BeMade | Divani Artigianali Made in Brianza</title>
        <meta 
          name="description" 
          content="Divani artigianali su misura Made in Brianza. Qualità certificata, personalizzazione totale, prezzi diretti dal produttore. Showroom a Meda e Arcore. Sconto 50% fino a fine mese." 
        />
        <meta name="keywords" content="divani artigianali, divani su misura, divani Brianza, divani Meda, divani Arcore, divani Made in Italy" />
        <link rel="canonical" href="https://www.bemade.it" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Helmet>

      <div className="min-h-screen bg-background relative">
        <LuminescentBackground />
        <UrgencyBanner />
        <BeMadeHeader onOpenContact={scrollToForm} />
        
        <main>
          <BeMadeHero onOpenContact={scrollToForm} />
          <IntroSection />
          <ProblemSection />
          <SolutionSection />
          <OfferSection onOpenContact={scrollToForm} />
          <ProductCatalog onOpenContact={scrollToForm} />
          <TestimonialsSection />
          <GuaranteesSection />
          <ShowroomMapSection />
          <CTAFormSection />
        </main>
        
        <BeMadeFooter />
        <FloatingCTA />
      </div>
    </>
  );
};

export default Index;
