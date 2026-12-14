import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Car,
  Check,
  Clock,
  MapPin,
  Phone,
  Truck,
} from "lucide-react";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";
import ProductCatalog from "@/components/bemade/ProductCatalog";
import InlineContactForm from "@/components/bemade/InlineContactForm";
import { showrooms } from "@/lib/showrooms";
import { showroomOffers } from "@/lib/showroom-offers";
import { getZonaBySlug, getZoneVicine } from "@/lib/zone-lombardia";
import {
  SITE_URL,
  breadcrumbSchema,
  faqSchema,
  showroomSchema,
} from "@/lib/structured-data";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const ZonaLocale = () => {
  const { slug } = useParams<{ slug: string }>();
  const zona = slug ? getZonaBySlug(slug) : undefined;

  useScrollToHash();

  if (!zona) {
    return <Navigate to="/divani-su-misura" replace />;
  }

  const showroom = showrooms[zona.showroom];
  const vicine = getZoneVicine(zona);
  const pageUrl = `${SITE_URL}/divani-su-misura/${zona.slug}`;
  const pageTitle = `Divani su Misura ${zona.preposizione} | Artigianali Made in Brianza — BeMade`;
  const pageDescription = `Divani artigianali su misura ${zona.preposizione}: produzione diretta in Brianza, showroom di ${showroom.name} a ${zona.tempo}, consegna e montaggio in tutta la Lombardia.`;
  const origine =
    zona.nome === zona.provincia ? zona.nome : `${zona.nome}, ${zona.provincia}`;
  const indicazioniUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    origine,
  )}&destination=${encodeURIComponent(`BeMade ${showroom.address} ${showroom.city}`)}`;

  const scrollToForm = () =>
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${SITE_URL}/og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify(showroomSchema(zona.showroom))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema(zona.faq))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { nome: "Home", url: "/" },
              { nome: "Divani su misura in Lombardia", url: "/divani-su-misura" },
              { nome: zona.nome, url: `/divani-su-misura/${zona.slug}` },
            ]),
          )}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <div className="bg-gradient-bordeaux px-4 py-2.5 text-center">
          <p className="text-xs md:text-sm font-medium text-cream">
            Sconti fino al <strong>-{showroomOffers.selectedSofasDiscount}%</strong> sui divani
            selezionati — Solo fino a fine mese
          </p>
        </div>

        <BeMadeHeader
          onOpenContact={scrollToForm}
          ctaLabel="Prenota Visita"
          navItems={[
            { label: "I Divani", id: "collezione" },
            { label: "Showroom", id: "dove-siamo" },
            { label: "Domande", id: "domande" },
          ]}
        />

        <main>
          {/* Breadcrumb */}
          <nav
            aria-label="Percorso di navigazione"
            className="container mx-auto px-4 pt-6 text-xs text-cream/50"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-cream transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/divani-su-misura" className="hover:text-cream transition-colors">
                  Divani su misura
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-cream/80">{zona.nome}</li>
            </ol>
          </nav>

          {/* Hero */}
          <section className="container mx-auto px-4 py-10 md:py-14">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs md:text-sm uppercase tracking-[0.2em] text-secondary">
                {zona.provincia} · Lombardia
              </p>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-cream leading-tight">
                Divani su misura {zona.preposizione}
              </h1>
              <p className="mt-5 text-base md:text-lg text-cream/75 leading-relaxed">
                {zona.introduzione}
              </p>

              <ul className="mt-7 space-y-3">
                {zona.punti.map((punto) => (
                  <li key={punto} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
                    <span className="text-sm md:text-base text-cream/80">{punto}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#showroom"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
                >
                  Prenota una visita gratuita
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={showroom.phone}
                  className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/40 text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  Chiama lo showroom di {showroom.name}
                </a>
              </div>
            </div>
          </section>

          {/* Contesto locale */}
          <section className="border-t border-border bg-card/20">
            <div className="container mx-auto px-4 py-12 md:py-16">
              <div className="max-w-3xl">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-5">
                  {zona.contesto.titolo}
                </h2>
                {zona.contesto.paragrafi.map((paragrafo) => (
                  <p
                    key={paragrafo.slice(0, 40)}
                    className="mb-4 text-sm md:text-base text-cream/75 leading-relaxed"
                  >
                    {paragrafo}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Showroom di riferimento */}
          <section id="dove-siamo" className="border-t border-border scroll-mt-20">
            <div className="container mx-auto px-4 py-12 md:py-16">
              <div className="max-w-3xl">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
                  Lo showroom più vicino: {showroom.name}
                </h2>
                <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-7">
                  {zona.percorso}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-cream">{showroom.address}</p>
                        <p className="text-xs text-cream/60">{showroom.city}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-4 text-sm text-cream/70">
                      <Car className="h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
                      <span>
                        {zona.tempo} da {zona.nome}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-cream/70">
                      <Clock className="h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
                      <span>
                        Tutti i giorni {showroomOffers.opensAt}–{showroomOffers.closesAt}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
                    <a
                      href={indicazioniUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-secondary/40 text-cream text-sm font-medium rounded-full px-5 py-3 transition-colors min-h-[48px]"
                    >
                      <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      Indicazioni da {zona.nome}
                    </a>
                    <a
                      href={showroom.phone}
                      className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/40 text-cream text-sm font-medium rounded-full px-5 py-3 transition-colors min-h-[48px]"
                    >
                      <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      Chiama lo showroom
                    </a>
                    <Link
                      to={showroom.path}
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream text-sm font-medium rounded-full px-5 py-3 transition-colors min-h-[48px]"
                    >
                      Scheda showroom {showroom.name}
                      <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <p className="mt-6 flex items-start gap-3 text-sm text-cream/70">
                  <Truck className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
                  Consegna e montaggio {zona.preposizione} e in tutta la Lombardia, gestiti
                  direttamente da noi.
                </p>
              </div>
            </div>
          </section>

          <ProductCatalog
            onOpenContact={scrollToForm}
            heading={`I nostri divani, costruiti su misura per chi vive ${zona.preposizione}`}
            eyebrow="La collezione BeMade"
            bookingSectionId="showroom"
            contactLabel="Prenota Visita"
          />

          {/* FAQ */}
          <section id="domande" className="border-t border-border bg-card/20 scroll-mt-20">
            <div className="container mx-auto px-4 py-12 md:py-16">
              <div className="max-w-3xl">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-8">
                  Domande frequenti da chi vive {zona.preposizione}
                </h2>
                <div className="space-y-5">
                  {zona.faq.map((item) => (
                    <div
                      key={item.domanda}
                      className="rounded-xl border border-border bg-card p-5"
                    >
                      <h3 className="font-heading text-base md:text-lg font-semibold text-cream mb-2">
                        {item.domanda}
                      </h3>
                      <p className="text-sm md:text-base text-cream/70 leading-relaxed">
                        {item.risposta}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <InlineContactForm
            title={`Prenota la tua visita dallo showroom di ${showroom.name}`}
            subtitle={`Compila il modulo: un consulente ti richiama per fissare l'appuntamento e bloccare lo sconto. Consulenza gratuita, nessun obbligo di acquisto.`}
            variant="muted"
          />

          {/* Zone vicine */}
          {vicine.length > 0 && (
            <section className="border-t border-border">
              <div className="container mx-auto px-4 py-12">
                <div className="max-w-3xl">
                  <h2 className="font-heading text-xl md:text-2xl font-bold text-cream mb-5">
                    Serviamo anche queste zone
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {vicine.map((altra) => (
                      <Link
                        key={altra.slug}
                        to={`/divani-su-misura/${altra.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-cream/80 hover:border-primary/40 hover:text-cream transition-colors min-h-[44px]"
                      >
                        Divani su misura {altra.preposizione}
                      </Link>
                    ))}
                    <Link
                      to="/divani-su-misura"
                      className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-card px-5 py-2.5 text-sm text-secondary hover:border-secondary transition-colors min-h-[44px]"
                    >
                      Tutte le zone in Lombardia
                      <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>

        <BeMadeFooter />
        <FloatingCTA />
        <MobileScrollBar />
      </div>
    </>
  );
};

export default ZonaLocale;
