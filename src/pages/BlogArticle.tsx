import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";
import {
  ArrowLeft,
  Clock,
  Calendar,
  ArrowRight,
  Share2,
  Link2,
  Sofa,
} from "lucide-react";
import bemadeLogo from "@/assets/bemade-logo.png";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";
import BlogCTA from "@/components/bemade/BlogCTA";
import InlineContactForm from "@/components/bemade/InlineContactForm";
import { Badge } from "@/components/ui/badge";
import {
  ContentBlock,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/blogArticles";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const SITE_URL = "https://www.bemade.shop";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.76.46 3.482 1.335 4.997l-1.422 5.195 5.32-1.394a9.95 9.95 0 0 0 4.764 1.213h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.671-1.04-5.182-2.928-7.07a9.934 9.934 0 0 0-7.073-2.941zm0 18.17h-.003a8.19 8.19 0 0 1-4.17-1.142l-.3-.178-3.157.827.843-3.078-.195-.316a8.173 8.173 0 0 1-1.254-4.364c0-4.516 3.676-8.192 8.193-8.192 2.188 0 4.245.853 5.791 2.401a8.138 8.138 0 0 1 2.399 5.795c-.002 4.516-3.678 8.247-8.147 8.247z" />
  </svg>
);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Rome",
  });

const renderBlock = (block: ContentBlock, index: number) => {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={index}
          className="font-heading text-xl md:text-2xl font-bold text-cream mt-8 mb-4"
        >
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul key={index} className="space-y-2 my-5 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-cream/80 text-sm md:text-base leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "links":
      return (
        <ul key={index} className="space-y-3 my-5 pl-1">
          {block.items.map(({ href, label }) => (
            <li key={href}>
              {href.startsWith("/") && !href.startsWith("//") ? (
                <Link to={href} className="underline underline-offset-4 text-secondary">{label}</Link>
              ) : (
                <a href={href} className="underline underline-offset-4 text-secondary">{label}</a>
              )}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-primary bg-card/60 rounded-r-lg px-5 py-4 my-6 text-cream/90 italic text-sm md:text-base"
        >
          {block.text}
        </blockquote>
      );
    case "paragraph":
    default:
      return (
        <p key={index} className={index === 0 ? "text-cream text-base md:text-lg leading-relaxed my-5 font-medium" : "text-cream/80 text-base leading-relaxed my-5"}>
          {block.text}
        </p>
      );
  }
};

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useScrollToHash();

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const related = getRelatedArticles(article.slug, 3);
  const pageUrl = `${SITE_URL}/blog/${article.slug}`;
  const imageUrl = `${SITE_URL}${article.image}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [imageUrl],
    datePublished: article.date,
    dateModified: article.updatedAt ?? article.date,
    author: { "@type": "Organization", name: "BeMade S.r.l." },
    publisher: {
      "@type": "Organization",
      name: "BeMade",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.ico` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };

  const shareText = encodeURIComponent(article.title);
  const shareUrl = encodeURIComponent(pageUrl);

  const copyLink = () => {
    navigator.clipboard.writeText(pageUrl);
    toast("Link copiato negli appunti");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>{article.title} | Blog BeMade</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={article.date} />
        <meta property="article:modified_time" content={article.updatedAt ?? article.date} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={imageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={imageUrl} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-40 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={bemadeLogo} alt="BeMade" className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              to="/blog"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              Tutti gli articoli
            </Link>
            <a
              href="#showroom"
              className="inline-flex items-center justify-center bg-primary hover:bg-bordeaux-light text-cream text-sm font-medium rounded-full px-5 py-2.5 transition-colors min-h-[44px]"
            >
              Prenota Visita
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 pt-6">
          <nav className="flex items-center gap-2 text-xs text-cream/50">
            <Link to="/" className="hover:text-cream transition-colors">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-cream transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-cream/70 truncate max-w-[180px] md:max-w-none">{article.title}</span>
          </nav>
        </div>

        {/* Hero */}
        <article className="container max-w-3xl mx-auto px-4 py-8 md:py-10">
          <Badge variant="outline" className="mb-4 border-secondary/40 text-secondary">
            {article.category}
          </Badge>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-5 leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs md:text-sm text-cream/50 mb-8 pb-8 border-b border-border">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              {article.updatedAt && (
                <span> · Aggiornato il <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime} min di lettura
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <span className="hidden sm:flex items-center gap-1.5 text-cream/40 mr-1">
                <Share2 className="w-4 h-4" />
              </span>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Condividi su WhatsApp"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-card border border-border text-cream/60 hover:text-cream hover:border-primary/40 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Condividi su Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-card border border-border text-cream/60 hover:text-cream hover:border-primary/40 transition-colors font-serif text-sm font-bold"
              >
                f
              </a>
              <button
                onClick={copyLink}
                aria-label="Copia link"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-card border border-border text-cream/60 hover:text-cream hover:border-primary/40 transition-colors"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <figure className="rounded-2xl overflow-hidden mb-10 border border-border">
            <img src={article.image} alt={article.imageAlt ?? article.title} width={1200} height={630} className="w-full h-auto aspect-[1200/630] object-cover" />
            {article.imageCaption && <figcaption className="px-4 py-3 text-xs text-cream/70">{article.imageCaption}</figcaption>}
          </figure>

          {/* Content */}
          <div data-editorial-body>{article.content.map(renderBlock)}</div>

          {/* Related product callout */}
          {article.relatedProduct && (
            <Link
              to="/#collezione"
              className="group mt-10 flex items-center gap-4 md:gap-5 rounded-xl border border-border bg-card/60 hover:border-primary/40 p-4 md:p-5 transition-colors"
            >
              <img
                src={article.relatedProduct.image}
                alt={article.relatedProduct.name}
                className="w-16 h-16 md:w-20 md:h-20 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="flex items-center gap-1.5 text-xs text-secondary font-semibold uppercase tracking-wide mb-1">
                  <Sofa className="w-3.5 h-3.5" />
                  Prodotto in evidenza
                </span>
                <p className="text-cream text-sm md:text-base">
                  Scopri il modello <strong>{article.relatedProduct.name}</strong> nella nostra collezione
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-cream/40 group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
            </Link>
          )}

          {/* Author / brand note */}
          <div className="mt-12 pt-8 border-t border-border flex items-center gap-4">
            <img src={bemadeLogo} alt="BeMade" className="h-10 w-auto" />
            <div>
              <p className="text-cream text-sm font-semibold">BeMade S.r.l.</p>
              <p className="text-cream/50 text-xs">
                Divani artigianali Made in Brianza — dal laboratorio al tuo salotto.
              </p>
            </div>
          </div>
        </article>

        <BlogCTA
          title="Hai trovato ispirazione?"
          subtitle="Vieni a vedere e toccare con mano i nostri divani nei showroom-fabbrica di Meda e Arcore, oppure prenota una visita personalizzata: ti seguiamo passo passo nella scelta."
        />
        <InlineContactForm variant="muted" />

        {/* Related articles */}
        {related.length > 0 && (
          <section className="border-t border-border bg-card/20">
            <div className="container mx-auto px-4 py-12 md:py-16">
              <h2 className="font-heading text-xl md:text-2xl font-bold text-cream mb-8 text-center">
                Continua a leggere
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className="group flex flex-col rounded-xl overflow-hidden border border-border bg-card hover:border-primary/40 transition-colors"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <Badge variant="outline" className="w-fit mb-2 text-xs border-secondary/40 text-secondary">
                        {item.category}
                      </Badge>
                      <h3 className="font-heading text-base font-semibold text-cream leading-snug group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <BeMadeFooter />
      <FloatingCTA />
      <MobileScrollBar />
    </div>
  );
};

export default BlogArticle;
