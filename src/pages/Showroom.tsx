import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import ProductCatalog from "@/components/bemade/ProductCatalog";
import infinityImg from "@/assets/divani/infinity.jpg";
import { showrooms } from "@/lib/showrooms";
import { organizationSchema, showroomSchema } from "@/lib/structured-data";
import { showroomOffers } from "@/lib/showroom-offers";

const Showroom = () => {
  const scrollToChoices = () => document.getElementById("scegli-showroom")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Helmet>
        <title>Prenota in Showroom ad Arcore o Meda | BeMade</title>
        <meta name="description" content={`Prenota la tua visita BeMade ad Arcore o Meda. Sconti fino al ${showroomOffers.selectedSofasDiscount}% sui divani selezionati e fino al ${showroomOffers.readyDeliveryDiscount}% sui pronta consegna. Aperti anche sabato e domenica.`} />
        <meta property="og:title" content="Prenota in Showroom ad Arcore o Meda | BeMade" />
        <meta property="og:description" content={`Sconti fino al ${showroomOffers.selectedSofasDiscount}% e fino al ${showroomOffers.readyDeliveryDiscount}% sui pronta consegna. Scopri tutti i divani e prenota ad Arcore o Meda, anche nel weekend.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.bemade.shop/showroom" />
        <meta property="og:image" content="https://www.bemade.shop/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.bemade.shop/og-image.jpg" />
        <link rel="canonical" href="https://www.bemade.shop/showroom" />
        <script type="application/ld+json">{JSON.stringify(organizationSchema())}</script>
        <script type="application/ld+json">{JSON.stringify(showroomSchema("meda"))}</script>
        <script type="application/ld+json">{JSON.stringify(showroomSchema("arcore"))}</script>
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <div className="bg-primary px-4 py-3 text-center text-sm text-primary-foreground">
          Sconti fino al <strong>{showroomOffers.selectedSofasDiscount}%</strong> · Fino al <strong>{showroomOffers.readyDeliveryDiscount}% sui pronta consegna</strong> · Fino a fine mese
        </div>
        <BeMadeHeader navItems={[{ label: "I Divani", id: "collezione" }]} ctaLabel="Scegli Showroom" onOpenContact={scrollToChoices} />
        <main>
          <section className="relative isolate overflow-hidden border-b border-border">
            <img src={infinityImg} alt="Divano artigianale BeMade Infinity" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 -z-10 bg-background/80" />
            <div className="mx-auto max-w-3xl px-4 py-10 text-center md:py-12">
              <p className="mb-4 flex items-center justify-center gap-2 text-sm text-foreground"><CalendarCheck className="h-5 w-5" aria-hidden="true" />BeMade · Appuntamento gratuito</p>
              <h1 className="font-heading text-4xl leading-tight md:text-5xl">Fissa il tuo appuntamento in showroom</h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">Prova i nostri divani artigianali ad Arcore o a Meda: <strong className="text-foreground">sconti fino al {showroomOffers.selectedSofasDiscount}% sui modelli selezionati</strong> e <strong className="text-foreground">fino al {showroomOffers.readyDeliveryDiscount}% sui divani in pronta consegna</strong>.</p>
              <p className="mt-3 text-sm font-medium text-foreground">Ti aspettiamo anche sabato e domenica, dalle {showroomOffers.opensAt} alle {showroomOffers.closesAt}.</p>
              <div id="scegli-showroom" className="mt-8 scroll-mt-6">
                <h2 className="mb-5 text-xl font-heading">Dove vuoi venire a trovarci?</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {Object.entries(showrooms).map(([id, location]) => (
                    <div key={id}>
                      <Button asChild size="lg" variant={id === "arcore" ? "default" : "secondary"} className="h-auto min-h-16 w-full whitespace-normal px-4 py-4 text-base font-semibold">
                        <Link to={location.path}><CalendarCheck aria-hidden="true" /><span>Prenota {location.preposition}</span><ArrowRight aria-hidden="true" /></Link>
                      </Button>
                      <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-foreground/75"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />{location.address}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-7 text-sm text-foreground/70">Consulenza gratuita · Nessun obbligo di acquisto</p>
            </div>
          </section>
          <div className="flex items-center justify-center gap-2 px-4 py-5 text-center text-sm text-muted-foreground"><Clock className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />Aperti tutti i giorni, anche sabato e domenica · {showroomOffers.opensAt}–{showroomOffers.closesAt}</div>
          <ProductCatalog onOpenContact={scrollToChoices} heading="Tutti i nostri modelli di divani" eyebrow="La collezione BeMade" bookingSectionId="scegli-showroom" contactLabel="Fissa Appuntamento" />
          <section className="border-t border-border px-4 py-10 text-center md:py-12">
            <h2 className="font-heading text-2xl md:text-3xl">Hai trovato il divano che fa per te?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Vieni a provarlo in showroom e scopri con un consulente i modelli in offerta e i pronta consegna disponibili.</p>
            <Button onClick={scrollToChoices} size="lg" className="mt-6 h-auto min-h-14 whitespace-normal px-6 py-3"><CalendarCheck aria-hidden="true" />Scegli Arcore o Meda<ArrowRight aria-hidden="true" /></Button>
          </section>
        </main>
        <BeMadeFooter />
      </div>
    </>
  );
};

export default Showroom;