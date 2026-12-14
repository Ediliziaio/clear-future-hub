import ShowroomHours from "@/components/bemade/ShowroomHours";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sofa,
  Sparkles,
  Star,
} from "lucide-react";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import { Button } from "@/components/ui/button";
import infinityImg from "@/assets/divani/infinity.jpg";
import { showrooms, type ShowroomId } from "@/lib/showrooms";
import { organizationSchema, showroomSchema } from "@/lib/structured-data";

const visitBenefits = [
  "Consulenza gratuita e senza impegno",
  "Divani personalizzabili nelle misure e nei rivestimenti",
  "Garanzia 10 anni sulla struttura",
];

const ShowroomArcore = ({ showroom = "arcore" }: { showroom?: ShowroomId }) => {
  const location = showrooms[showroom];
  const pageUrl = `https://www.bemade.shop${location.path}`;
  const pageTitle = `Divani ${location.preposition} con Sconti fino al 50% | BeMade`;
  const pageDescription = `Fissa il tuo appuntamento nello showroom BeMade di ${location.name}. Divani artigianali Made in Brianza con sconti fino al 50% sui modelli selezionati, solo fino a fine mese.`;
  const appointmentCta = `Fissa il Tuo Appuntamento in Showroom ${location.preposition}`;
  const scrollToForm = () => {
    document.getElementById("showroom")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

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
        <meta property="og:image" content="https://www.bemade.shop/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.bemade.shop/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(showroomSchema(showroom))}
        </script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema())}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <div className="bg-gradient-bordeaux px-4 py-2.5 text-center">
          <p className="text-xs md:text-sm font-medium text-cream">
            <Sparkles className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
            Sconti fino al <strong>-50%</strong> sui divani selezionati — Solo fino a fine mese
          </p>
        </div>

        <BeMadeHeader
          onOpenContact={scrollToForm}
          ctaLabel="Fissa Appuntamento"
          navItems={[
            { label: "Offerta", id: "offerta" },
            { label: "Vantaggi", id: "vantaggi" },
            { label: `Showroom ${location.name}`, id: "dove-siamo" },
          ]}
        />

        <main>
          <section id="offerta" className="relative overflow-hidden py-10 md:py-16">
            <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

            <div className="container relative mx-auto px-4">
              <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-secondary md:text-sm">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Showroom BeMade · {location.name}
                  </div>

                  <h1 className="font-heading text-4xl leading-[1.05] text-cream md:text-5xl lg:text-6xl">
                    Sconti fino al <span className="text-primary">-50%</span> sui Divani Artigianali
                  </h1>

                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80 md:text-xl">
                    Vieni a provarli {location.preposition}: un consulente ti aiuta a scegliere modello, misure e rivestimento, senza impegno.
                  </p>

                  <div className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-card">
                    <img
                      src={infinityImg}
                      alt="Divano artigianale BeMade Infinity nello showroom"
                      className="h-56 w-full object-cover md:h-72"
                      fetchPriority="high"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent px-5 pb-4 pt-16">
                      <div className="flex items-center gap-2 text-sm text-cream">
                        <Star className="h-4 w-4 fill-secondary text-secondary" aria-hidden="true" />
                        <span><strong>4,8 su Google</strong> · Oltre 500 recensioni</span>
                      </div>
                    </div>
                  </div>

                  <ul id="vantaggi" className="mt-6 space-y-3">
                    {visitBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm text-cream/85 md:text-base">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15">
                          <Check className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={scrollToForm}
                    size="lg"
                    className="mt-7 h-auto min-h-14 w-full whitespace-normal bg-primary px-5 py-4 text-center text-base font-semibold leading-snug text-cream hover:bg-bordeaux-light md:w-auto md:text-lg"
                  >
                    <CalendarCheck className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
                    {appointmentCta}
                  </Button>
                  <p className="mt-3 text-xs text-cream/55 md:text-sm">
                    Appuntamento gratuito · Nessun obbligo di acquisto
                  </p>
                </div>

                <div id="showroom" className="scroll-mt-6 rounded-2xl border border-primary/30 bg-card/70 p-5 shadow-elegant md:p-7 lg:sticky lg:top-6">
                  <div className="mb-5 text-center">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/15">
                      <CalendarCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <h2 className="font-heading text-2xl text-cream md:text-3xl">
                      Fissa il Tuo Appuntamento
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-cream/65">
                      {location.calendarUrl
                        ? `Scegli giorno e orario per la tua visita ${location.preposition}.`
                        : `Contattaci per concordare giorno e orario della visita ${location.preposition}.`}
                    </p>
                  </div>

                  {location.calendarUrl ? (
                    <iframe title="Prenotazione appuntamento" src={location.calendarUrl} width="100%" height="760" className="overflow-hidden rounded-lg border-0" loading="lazy" />
                  ) : (
                    <div className="py-6 text-center">
                      <p className="mb-5 text-sm text-muted-foreground">Prenota la tua visita gratuita chiamando lo showroom.</p>
                      <Button asChild size="lg" className="w-full">
                        <a href={location.phone}><Phone aria-hidden="true" />Chiama {location.name}</a>
                      </Button>
                    </div>
                  )}

                  <Button asChild variant="link" className="mt-3 w-full text-foreground">
                    <Link to="/showroom">Scegli un altro showroom <ArrowRight aria-hidden="true" /></Link>
                  </Button>

                  <div className="mt-4 flex items-center justify-center gap-2 border-t border-border pt-4 text-xs text-cream/60">
                    <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <ShowroomHours showroom={showroom} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="dove-siamo" className="border-y border-border bg-card/30 py-10 md:py-14">
            <div className="container mx-auto px-4">
              <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <MapPin className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                  <h2 className="font-heading text-xl text-cream">Showroom {location.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    {location.address}<br />{location.city}
                  </p>
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-secondary hover:text-teal-light"
                  >
                    Apri le indicazioni <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <Sofa className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                  <h2 className="font-heading text-xl text-cream">Prova prima di scegliere</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    Tocca i tessuti, prova le sedute e configura il divano insieme a un consulente BeMade.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <ShieldCheck className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                  <h2 className="font-heading text-xl text-cream">Produzione diretta</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    Artigianalità Made in Brianza, assistenza diretta e garanzia 10 anni sulla struttura.
                  </p>
                </div>
              </div>

              <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-center gap-3 text-center sm:flex-row">
                <Button
                  onClick={scrollToForm}
                  size="lg"
                  className="h-auto min-h-14 w-full whitespace-normal bg-primary px-6 py-4 text-base font-semibold text-cream hover:bg-bordeaux-light sm:w-auto"
                >
                  <CalendarCheck className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
                  {appointmentCta}
                </Button>
                <a
                  href={location.phone}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-base text-cream transition-colors hover:border-secondary/50 hover:bg-secondary/10 sm:w-auto"
                >
                  <Phone className="h-5 w-5 text-secondary" aria-hidden="true" />
                  Chiama {location.name}
                </a>
              </div>
            </div>
          </section>
        </main>

        <BeMadeFooter />
      </div>
    </>
  );
};

export default ShowroomArcore;
