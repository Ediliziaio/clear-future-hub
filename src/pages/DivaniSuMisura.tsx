import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin, Phone, Truck } from "lucide-react";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import FloatingCTA from "@/components/bemade/FloatingCTA";
import MobileScrollBar from "@/components/bemade/MobileScrollBar";
import ProductCatalog from "@/components/bemade/ProductCatalog";
import InlineContactForm from "@/components/bemade/InlineContactForm";
import ZonaProduzione from "@/components/bemade/ZonaProduzione";
import ContattiShowroom from "@/components/bemade/ContattiShowroom";
import heroImg from "@/assets/laboratorio/fabbrica-aerea.jpg";
import { showrooms } from "@/lib/showrooms";
import { showroomOffers } from "@/lib/showroom-offers";
import { zoneLombardia } from "@/lib/zone-lombardia";
import {
  SITE_URL,
  breadcrumbSchema,
  organizationSchema,
  showroomSchema,
} from "@/lib/structured-data";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const PAGE_URL = `${SITE_URL}/divani-su-misura`;
const PAGE_TITLE =
  "Divani su Misura in Lombardia | Artigianali Made in Brianza — BeMade";
const PAGE_DESCRIPTION =
  "Divani artigianali su misura prodotti in Brianza e venduti direttamente dalla fabbrica. Showroom a Meda e Arcore, consegna e montaggio in tutta la Lombardia.";

const DivaniSuMisura = () => {
  useScrollToHash();

  const scrollToForm = () =>
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });

  // Raggruppa le zone per provincia, mantenendo l'ordine di dichiarazione.
  const perProvincia = zoneLombardia.reduce<Record<string, typeof zoneLombardia>>(
    (acc, zona) => {
      (acc[zona.provincia] ||= []).push(zona);
      return acc;
    },
    {},
  );

  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`${SITE_URL}/og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema())}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(showroomSchema("meda"))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(showroomSchema("arcore"))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { nome: "Home", url: "/" },
              { nome: "Divani su misura in Lombardia", url: "/divani-su-misura" },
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
            { label: "Showroom", id: "showroom-lombardia" },
            { label: "Zone servite", id: "zone" },
          ]}
        />

        <main>
          {/* Hero */}
          <section className="container mx-auto px-4 py-10 md:py-16">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <p className="mb-3 text-xs md:text-sm uppercase tracking-[0.2em] text-secondary">
                  Lombardia
                </p>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-cream leading-tight">
                Divani su misura in Lombardia, costruiti in Brianza
              </h1>
              <p className="mt-5 text-base md:text-lg text-cream/75 leading-relaxed">
                Costruiamo divani artigianali su misura nel nostro laboratorio di Meda, nel
                cuore del distretto del mobile, e li vendiamo direttamente senza passare da
                rivenditori. Due showroom in Brianza, consegna e montaggio in tutta la regione.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#showroom"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
                >
                  Prenota una visita gratuita
                  <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#zone"
                  className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-secondary/40 text-cream font-body font-medium rounded-full px-7 py-3 transition-colors min-h-[48px]"
                >
                  Vedi la tua zona
                </a>
                </div>
              </div>

              <div className="rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-elegant">
                <img
                  src={heroImg}
                  alt="Veduta aerea del laboratorio BeMade di Meda, in Brianza"
                  width={960}
                  height={720}
                  className="w-full h-64 md:h-96 lg:h-[420px] object-cover"
                />
              </div>
            </div>
          </section>

          {/* Showroom */}
          <section
            id="showroom-lombardia"
            className="border-t border-border bg-card/20 scroll-mt-20"
          >
            <div className="container mx-auto px-4 py-12 md:py-16">
              <div className="max-w-4xl">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
                  I nostri due showroom in Brianza
                </h2>
                <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-8">
                  In showroom puoi provare i divani, vedere i materiali e definire le misure
                  con un consulente. La visita è gratuita e senza obbligo di acquisto.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  {Object.entries(showrooms).map(([id, showroom]) => (
                    <div key={id} className="rounded-xl border border-border bg-card p-6">
                      <h3 className="font-heading text-xl font-semibold text-cream mb-4">
                        Showroom {showroom.name}
                      </h3>
                      <div className="flex items-start gap-3 mb-3">
                        <MapPin
                          className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm text-cream">{showroom.address}</p>
                          <p className="text-xs text-cream/60">{showroom.city}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 mb-5 text-sm text-cream/70">
                        <Clock
                          className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary"
                          aria-hidden="true"
                        />
                        <span>
                          {showroom.hours.map((riga) => (
                            <span key={riga} className="block">
                              {riga}
                            </span>
                          ))}
                        </span>
                      </div>
                      <div className="flex flex-col gap-3">
                        <Link
                          to={showroom.path}
                          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-bordeaux-light text-cream text-sm font-medium rounded-full px-5 py-3 transition-colors min-h-[48px]"
                        >
                          Prenota {showroom.preposition}
                          <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                        </Link>
                        <a
                          href={showroom.phone}
                          className="inline-flex items-center justify-center gap-2 bg-card border border-border hover:border-primary/40 text-cream text-sm font-medium rounded-full px-5 py-3 transition-colors min-h-[48px]"
                        >
                          <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                          Chiama
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-7 flex items-start gap-3 text-sm text-cream/70">
                  <Truck className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
                  Consegna e montaggio su appuntamento in tutta la Lombardia. Dal secondo piano,
                  se manca un ascensore idoneo, si applica un supplemento concordato prima dell’ordine.
                </p>
              </div>
            </div>
          </section>

          {/* Zone servite */}
          <section id="zone" className="border-t border-border scroll-mt-20">
            <div className="container mx-auto px-4 py-12 md:py-16">
              <div className="max-w-4xl">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
                  Le zone che serviamo
                </h2>
                <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-8">
                  Per ogni zona trovi lo showroom più vicino, come raggiungerlo e le risposte
                  alle domande più frequenti di chi vive lì.
                </p>

                <div className="space-y-8">
                  {Object.entries(perProvincia).map(([provincia, zone]) => (
                    <div key={provincia}>
                      <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-secondary mb-4">
                        Provincia di {provincia}
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {zone.map((zona) => (
                          <Link
                            key={zona.slug}
                            to={`/divani-su-misura/${zona.slug}`}
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-cream/80 hover:border-primary/40 hover:text-cream transition-colors min-h-[44px]"
                          >
                            Divani su misura {zona.preposizione}
                            <ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-sm text-cream/60 leading-relaxed">
                  Non trovi il tuo comune? Consegniamo e montiamo comunque in tutta la
                  Lombardia: scrivici o chiamaci e ti diciamo subito come procedere.
                </p>
              </div>
            </div>
          </section>

          <ZonaProduzione preposizione="in tutta la Lombardia" />

          <ProductCatalog
            onOpenContact={scrollToForm}
            heading="Tutti i nostri modelli di divani"
            eyebrow="La collezione BeMade"
            bookingSectionId="showroom"
            contactLabel="Prenota Visita"
          />

          <ContattiShowroom />

          <InlineContactForm
            title="Prenota la tua visita in showroom"
            subtitle="Compila il modulo: un consulente ti richiama per fissare l'appuntamento nello showroom più comodo per te. Consulenza gratuita, nessun obbligo di acquisto."
            variant="muted"
          />
        </main>

        <BeMadeFooter />
        <FloatingCTA />
        <MobileScrollBar />
      </div>
    </>
  );
};

export default DivaniSuMisura;
