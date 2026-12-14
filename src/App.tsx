import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import StoreGoogle from "./pages/StoreGoogle";
import DemandgenGoogle from "./pages/DemandgenGoogle";
import LettiMaterassi from "./pages/LettiMaterassi";
import RestauroDivano from "./pages/RestauroDivano";
import ShowroomArcore from "./pages/ShowroomArcore";
import Showroom from "./pages/Showroom";
import GrazieStore from "./pages/GrazieStore";
import GrazieRestauro from "./pages/GrazieRestauro";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import Condizioni from "./pages/Condizioni";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import DivaniSuMisura from "./pages/DivaniSuMisura";
import ZonaLocale from "./pages/ZonaLocale";
import NotFound from "./pages/NotFound";

export const AppProviders = ({ children, helmetContext, queryClient }: {
  children: ReactNode;
  helmetContext?: Record<string, unknown>;
  queryClient: QueryClient;
}) => (
  <HelmetProvider context={helmetContext}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/store-google" element={<StoreGoogle />} />
    <Route path="/demandgen-google" element={<DemandgenGoogle />} />
    <Route path="/letti-materassi" element={<LettiMaterassi />} />
    <Route path="/restauro-google" element={<RestauroDivano />} />
    <Route path="/showroom-arcore" element={<ShowroomArcore />} />
    <Route path="/showroom-meda" element={<ShowroomArcore showroom="meda" />} />
    <Route path="/showroom" element={<Showroom />} />
    <Route path="/grazie-store" element={<GrazieStore />} />
    <Route path="/grazie-restauro" element={<GrazieRestauro />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/cookie-policy" element={<CookiePolicy />} />
    <Route path="/condizioni" element={<Condizioni />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogArticle />} />
    <Route path="/divani-su-misura" element={<DivaniSuMisura />} />
    <Route path="/divani-su-misura/:slug" element={<ZonaLocale />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const queryClient = new QueryClient();

const App = () => (
  <AppProviders queryClient={queryClient}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
