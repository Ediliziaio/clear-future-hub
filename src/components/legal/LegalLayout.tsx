import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";
import bemadeLogo from "@/assets/bemade-logo.png";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";

interface LegalLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

const LegalLayout = ({ title, description, children }: LegalLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>{title} | BeMade</title>
        <meta name="description" content={description} />
      </Helmet>

      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={bemadeLogo} alt="BeMade" className="h-10 w-auto" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Torna alla home
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <article className="container max-w-4xl mx-auto px-4 py-10 md:py-16">
          {children}
        </article>
      </main>

      <BeMadeFooter />
    </div>
  );
};

export default LegalLayout;
