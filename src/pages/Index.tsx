import { Helmet } from "react-helmet-async";
import StoreGoogleUrgencyBanner from "@/components/bemade/StoreGoogleUrgencyBanner";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeHero from "@/components/bemade/BeMadeHero";
import StoreGoogleDiscountBanner from "@/components/bemade/StoreGoogleDiscountBanner";
import InlineContactForm from "@/components/bemade/InlineContactForm";
import IntroSection from "@/components/bemade/IntroSection";
import ProblemSection from "@/components/bemade/ProblemSection";
import FactorySection from "@/components/bemade/FactorySection";
import ProductionGallerySection from "@/components/bemade/ProductionGallerySection";
import SolutionSection from "@/components/bemade/SolutionSection";
import ProcessSection from "@/components/bemade/ProcessSection";
import OfferSection from "@/components/bemade/OfferSection";
import StatisticsSection from "@/components/bemade/StatisticsSection";
import ProductCatalog from "@/components/bemade/ProductCatalog";
import TestimonialsSection from "@/components/bemade/TestimonialsSection";
import GuaranteesSection from "@/components/bemade/GuaranteesSection";
import ShowroomMapSection from "@/components/bemade/ShowroomMapSection";
import CTAFormSection from "@/components/bemade/CTAFormSection";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import LuminescentBackground from "@/components/bemade/LuminescentBackground";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";
import ExitIntentPopup from "@/components/bemade/ExitIntentPopup";


const Index = () => {
  const scrollToForm = () => {
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>BeMade | Divani Artigianali Made in Brianza — Fabbrica Diretta</title>
        <meta 
          name="description" 
          content="Divani artigianali su misura Made in Brianza. Sconti fino al -70% sui divani in Pronta Consegna, solo fino a fine mese. Showroom a Meda e Arcore." 
        />
        <meta name="keywords" content="divani artigianali, divani su misura, divani Brianza, divani Meda, divani Arcore, divani Made in Italy, fabbrica divani, produttori divani" />
        <link rel="canonical" href="https://www.bemade.it" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Helmet>

      <div className="min-h-screen bg-background relative">
        <LuminescentBackground />
        <StoreGoogleUrgencyBanner />
        <BeMadeHeader onOpenContact={scrollToForm} />
        
        <main>
          <BeMadeHero
            onOpenContact={scrollToForm}
            headline={
              <>
                Sconti Fino al <span className="text-primary">-70%</span> sui Divani in{" "}
                <span className="italic">Pronta Consegna</span>
              </>
            }
            subHeadline="Blocca Ora l'Offerta — Solo Fino a Fine Mese"
            ctaLabel="Blocca Ora l'Offerta -70%"
          />
          <StoreGoogleDiscountBanner onOpenContact={scrollToForm} />
          <IntroSection />
          <ProblemSection />
          <FactorySection />
          <InlineContactForm />
          <ProductionGallerySection />
          <SolutionSection />
          <ProcessSection />
          <OfferSection onOpenContact={scrollToForm} />
          <StatisticsSection />
          <InlineContactForm
            title="Blocca il Tuo Coupon -70% Ora"
            subtitle="Lascia i tuoi contatti: ti richiamiamo per bloccare lo sconto sui divani in Pronta Consegna."
            variant="muted"
          />
          <ProductCatalog onOpenContact={scrollToForm} />
          <TestimonialsSection />
          <GuaranteesSection />
          <ShowroomMapSection />
          <CTAFormSection />
        </main>
        
        <BeMadeFooter />
        <FloatingCTA />
        <MobileScrollBar />
        <ExitIntentPopup />
      </div>
    </>
  );
};

export default Index;
