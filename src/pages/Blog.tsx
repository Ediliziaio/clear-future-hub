import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Search, Clock, ArrowRight } from "lucide-react";
import bemadeLogo from "@/assets/bemade-logo.png";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { blogArticles, CATEGORIES } from "@/data/blogArticles";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const Blog = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const sorted = useMemo(
    () => [...blogArticles].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [],
  );

  const [featured, ...rest] = sorted;

  const filtered = useMemo(() => {
    return rest.filter((article) => {
      const matchesCategory = !activeCategory || article.category === activeCategory;
      const matchesQuery =
        !query.trim() ||
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [rest, activeCategory, query]);

  const showFeatured = !activeCategory && !query.trim();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>Blog | BeMade — Guide e ispirazioni sui divani artigianali</title>
        <meta
          name="description"
          content="Guide all'acquisto, consigli di manutenzione, tendenze di design e storie di artigianato: il blog di BeMade sui divani artigianali Made in Brianza."
        />
        <link rel="canonical" href="https://www.bemade.shop/blog" />
        <meta property="og:title" content="Blog | BeMade — Guide e ispirazioni sui divani artigianali" />
        <meta
          property="og:description"
          content="Guide all'acquisto, consigli di manutenzione, tendenze di design e storie di artigianato sui divani BeMade."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.bemade.shop/blog" />
        <meta property="og:image" content="https://www.bemade.shop/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.bemade.shop/og-image.jpg" />
      </Helmet>

      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-40 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={bemadeLogo} alt="BeMade" className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors min-h-[44px]"
            >
              Torna al sito
            </Link>
            <Link
              to="/#showroom"
              className="inline-flex items-center justify-center bg-primary hover:bg-bordeaux-light text-cream text-sm font-medium rounded-full px-5 py-2.5 transition-colors min-h-[44px]"
            >
              Prenota Visita
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-card/20">
          <div className="container mx-auto px-4 py-12 md:py-16 text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-secondary mb-3">
              Il Blog di BeMade
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-cream mb-4">
              Articoli, guide e ispirazioni
            </h1>
            <p className="text-cream/70 max-w-2xl mx-auto text-sm md:text-base mb-8">
              Tutto quello che c'è da sapere su come scegliere, curare e vivere al meglio
              un divano artigianale: dalle guide pratiche alle storie dal nostro laboratorio
              in Brianza.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/40" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cerca un articolo..."
                className="pl-10 bg-background/60 border-border text-cream placeholder:text-cream/40"
              />
            </div>
          </div>
        </section>

        {/* Category filters */}
        <div className="container mx-auto px-4 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors border min-h-[40px] ${
                !activeCategory
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-cream/70 border-border hover:text-cream hover:border-cream/30"
              }`}
            >
              Tutti gli articoli
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors border min-h-[40px] ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-cream/70 border-border hover:text-cream hover:border-cream/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured article */}
        {showFeatured && featured && (
          <div className="container mx-auto px-4 pt-10">
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <div className="relative h-56 md:h-full overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground border-transparent">
                  In evidenza
                </Badge>
              </div>
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-4 border-secondary/40 text-secondary">
                  {featured.category}
                </Badge>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-cream/70 text-sm md:text-base mb-6 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-cream/50 mb-6">
                  <span>{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {featured.readTime} min di lettura
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Leggi l'articolo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </div>
        )}

        {/* Articles grid */}
        <div className="container mx-auto px-4 py-12 md:py-16">
          {filtered.length === 0 ? (
            <p className="text-center text-cream/60 py-16">
              Nessun articolo trovato{query ? ` per "${query}"` : ""}. Prova con un'altra ricerca.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group flex flex-col rounded-xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-colors"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <Badge
                      variant="outline"
                      className="w-fit mb-3 text-xs border-secondary/40 text-secondary"
                    >
                      {article.category}
                    </Badge>
                    <h3 className="font-heading text-lg font-semibold text-cream mb-2 leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-cream/60 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-cream/45 mt-auto pt-3 border-t border-border/60">
                      <span>{formatDate(article.date)}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime} min
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <section className="border-t border-border bg-card/20">
          <div className="container mx-auto px-4 py-12 md:py-16 text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
              Pronto a trovare il tuo divano?
            </h2>
            <p className="text-cream/70 text-sm md:text-base mb-6 max-w-xl mx-auto">
              Vieni a trovarci nei nostri showroom-fabbrica a Meda e Arcore, oppure prenota
              una visita: ti aiutiamo a scegliere il modello perfetto per il tuo spazio.
            </p>
            <Link
              to="/#showroom"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream font-body font-medium rounded-full px-8 py-3 transition-colors min-h-[48px]"
            >
              Prenota Visita in Showroom
            </Link>
          </div>
        </section>
      </main>

      <BeMadeFooter />
      <FloatingCTA />
      <MobileScrollBar />
    </div>
  );
};

export default Blog;
