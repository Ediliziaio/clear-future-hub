import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import infinityImg from "@/assets/divani/infinity.jpg";
import { showrooms } from "@/lib/showrooms";

const Showroom = () => {
  const scrollToChoices = () => document.getElementById("scegli-showroom")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Helmet>
        <title>Prenota in Showroom ad Arcore o Meda | BeMade</title>
        <meta name="description" content="Scegli lo showroom BeMade di Arcore o Meda e fissa la tua visita gratuita. Divani artigianali con sconti fino al 50% sui modelli selezionati." />
        <meta property="og:title" content="Prenota in Showroom ad Arcore o Meda | BeMade" />
        <meta property="og:description" content="Fissa il tuo appuntamento gratuito nello showroom BeMade che preferisci: Arcore o Meda." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://www.bemade.shop/showroom" />
      </Helmet>
      <div className="min-h-screen bg-background text-foreground">
        <div className="bg-primary px-4 py-3 text-center text-sm text-primary-foreground">
          Sconti fino al <strong>50%</strong> sui divani selezionati · Fino a fine mese
        </div>
        <BeMadeHeader navItems={[]} ctaLabel="Scegli Showroom" onOpenContact={scrollToChoices} />
        <main>
          <section className="relative isolate overflow-hidden border-b border-border">
            <img src={infinityImg} alt="Divano artigianale BeMade Infinity" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 -z-10 bg-background/80" />
            <div className="mx-auto max-w-3xl px-4 py-12 text-center md:py-16">
              <p className="mb-4 flex items-center justify-center gap-2 text-sm text-foreground"><CalendarCheck className="h-5 w-5" aria-hidden="true" />BeMade · Appuntamento gratuito</p>
              <h1 className="font-heading text-4xl leading-tight md:text-5xl">Fissa il tuo appuntamento in showroom</h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">Prova i nostri divani artigianali e scopri gli sconti fino al 50%. Ti aspettiamo ad Arcore o a Meda.</p>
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
          <div className="flex items-center justify-center gap-2 px-4 py-5 text-center text-sm text-muted-foreground"><Clock className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />Aperti tutti i giorni, 10:00–19:00</div>
        </main>
        <BeMadeFooter />
      </div>
    </>
  );
};

export default Showroom;