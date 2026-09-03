import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowDown,
  ClipboardCheck,
  Sofa,
  Sparkles,
  ShieldCheck,
  Truck,
  Home,
  Clock,
  HelpCircle,
  Wrench,
} from "lucide-react";
import BeMadeHeader from "@/components/bemade/BeMadeHeader";
import BeMadeFooter from "@/components/bemade/BeMadeFooter";
import InlineContactForm from "@/components/bemade/InlineContactForm";

const RestauroDivano = () => {
  const scrollToForm = () => {
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });
  };

  const benefits = [
    {
      icon: Sofa,
      title: "Recupera il Tuo Divano",
      description:
        "Non buttarlo. Rinnoviamo imbottiture, rivestimenti e meccanismi del tuo divano di pregio con lo stesso artigianato Made in Brianza.",
    },
    {
      icon: Sparkles,
      title: "Come Nuovo, Su Misura",
      description:
        "Scegli tessuti, colori e finiture. Ti guidiamo nella scelta del rivestimento perfetto per il tuo salotto.",
    },
    {
      icon: ShieldCheck,
      title: "Garanzia 5 Anni",
      description:
        "Strutture, imbottiture e tessuti garantiti 5 anni. Lavoriamo solo con materiali certificati e maestri tappezzieri.",
    },
  ];

  const steps = [
    {
      icon: ClipboardCheck,
      title: "Valutazione Gratuita",
      description:
        "Invia foto o richiedi un sopralluogo: valutiamo lo stato del divano e ti inviamo un preventivo trasparente.",
    },
    {
      icon: Truck,
      title: "Ritiro e Divano di Cortesia",
      description:
        "Ritiriamo il tuo divano a domicilio e, se serve, ti lasciamo un divano di cortesia per non restare senza salotto.",
    },
    {
      icon: Wrench,
      title: "Restauro Artigianale",
      description:
        "I nostri maestri tappezzieri smontano, sostituiscono imbottiture e rivestimenti secondo le tue scelte.",
    },
    {
      icon: Home,
      title: "Consegna e Installazione",
      description:
        "Ti consegniamo il divano restaurato a casa e lo posizioniamo dove preferisci. Pronto per essere vissuto.",
    },
  ];

  const faqs = [
    {
      question: "Quanto costa restaurare un divano?",
      answer:
        "Dipende dalle dimensioni, dai materiali scelti e dalle riparazioni necessarie. Ti inviamo un preventivo gratuito e senza impegno dopo una prima valutazione.",
    },
    {
      question: "Quanto tempo richiede il restauro?",
      answer:
        "In genere tra 3 e 6 settimane. Ti comunichiamo i tempi precisi in fase di preventivo e ti aggiorniamo durante i lavori.",
    },
    {
      question: "Ritirate il divano a domicilio?",
      answer:
        "Sì, effettuiamo il ritiro in tutta Italia. Se hai bisogno, ti forniamo un divano di cortesia per tutta la dura del restauro.",
    },
    {
      question: "Che materiali posso scegliere?",
      answer:
        "Tessuti tecnici, velluti, lino, cotone, pelle e similpelle di alta qualità. Tutti certificati e disponibili in centinaia di colori e texture.",
    },
    {
      question: "È coperto da garanzia?",
      answer:
        "Sì: 5 anni su strutture, imbottiture e tessuti. Lavoriamo solo con materiali certificati per garantirti un risultato duraturo.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Restauro Divani di Pregio | BeMade — Seconda Vita al Tuo Salotto</title>
        <meta
          name="description"
          content="Restaura il tuo vecchio divano di pregio con BeMade. Rivestimenti su misura, imbottiture nuove e garanzia 5 anni. Artigianato Made in Brianza, zero intermediari."
        />
        <meta
          name="keywords"
          content="restauro divani, rinnovo divano, tappezzeria divani, divano di pregio, restauro divani Brianza, cambiare rivestimento divano"
        />
        <link rel="canonical" href="https://www.bemade.shop/restauro-google" />
      </Helmet>

      <div className="min-h-screen bg-background relative">
        <BeMadeHeader
          onOpenContact={scrollToForm}
          navItems={[
            { label: "Vantaggi", id: "vantaggi" },
            { label: "Come Funziona", id: "processo" },
            { label: "FAQ", id: "faq" },
            { label: "Preventivo", id: "showroom" },
          ]}
          ctaLabel="Preventivo Gratuito"
        />

        <main>
          {/* Hero */}
          <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="hidden md:block absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-orb-1" />
            <div className="hidden md:block absolute bottom-1/4 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-orb-2" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-5xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                  {/* Copy */}
                  <div className="order-1 text-center lg:text-left">
                    <p className="text-secondary font-body text-xs md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4">
                      Artigianato Made in Brianza
                    </p>
                    <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-cream leading-tight mb-5">
                      Restaura il Tuo Vecchio{" "}
                      <span className="text-primary">Divano di Pregio</span>
                    </h1>

                    {/* Image on mobile: right below the title */}
                    <div className="lg:hidden mb-6">
                      <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl">
                        <img
                          src="/restauro-hero.png"
                          alt="Restauro divano prima e dopo: il tuo divano merita una seconda vita"
                          className="w-full h-auto object-cover"
                          loading="eager"
                        />
                      </div>
                    </div>

                    <p className="text-base md:text-xl text-cream/80 mb-6">
                      Il tuo divano merita una seconda vita. Rinnoviamo
                      rivestimenti, imbottiture e meccanismi con la stessa cura
                      che mettiamo nei divani su misura.
                    </p>
                    <p className="text-sm md:text-base text-cream/60 mb-8">
                      Compila il modulo: un consulente ti ricontatta con un
                      preventivo gratuito e senza impegno.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                      <Button
                        onClick={scrollToForm}
                        size="lg"
                        className="w-full sm:w-auto bg-primary hover:bg-bordeaux-light text-cream text-base md:text-lg px-8 md:px-10 py-6 glow-bordeaux min-h-[52px]"
                      >
                        Richiedi un Preventivo Gratuito
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() =>
                          document
                            .getElementById("vantaggi")
                            ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="w-full sm:w-auto border-cream/30 text-cream hover:bg-cream/10 text-base md:text-lg px-8 md:px-10 py-6 min-h-[52px]"
                      >
                        Scopri i Vantaggi
                      </Button>
                    </div>
                  </div>

                  {/* Image on desktop */}
                  <div className="order-2 hidden lg:block">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl">
                      <img
                        src="/restauro-hero.png"
                        alt="Restauro divano prima e dopo: il tuo divano merita una seconda vita"
                        className="w-full h-auto object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <button
              onClick={() =>
                document
                  .getElementById("vantaggi")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-cream/50 hover:text-cream transition-all duration-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Scorri verso il basso"
            >
              <ArrowDown className="w-8 h-8 animate-bounce" />
            </button>
          </section>

          {/* Benefits */}
          <section
            id="vantaggi"
            className="py-16 md:py-24 bg-card/30 relative"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-5">
                  Perché <span className="text-primary">Restaurare</span> con BeMade
                </h2>
                <p className="text-base md:text-lg text-cream/70">
                  Un divano di qualità ha una struttura che dura decenni. Il
                  problema è solo il rivestimento. Lo risolviamo noi.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="bg-card/60 border border-border rounded-xl md:rounded-2xl p-6 md:p-8 text-center hover:border-primary/40 transition-colors"
                  >
                    <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-primary/15 flex items-center justify-center">
                      <benefit.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl text-cream mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-cream/70 text-sm md:text-base leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Process */}
          <section id="processo" className="py-16 md:py-24 bg-background relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 mb-4">
                  <Truck className="w-4 h-4 text-secondary" />
                  <span className="text-xs md:text-sm text-secondary font-medium uppercase tracking-wider">
                    Ritiro e Divano di Cortesia Inclusi
                  </span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-5">
                  Come Funziona il <span className="text-primary">Restauro</span>
                </h2>
                <p className="text-base md:text-lg text-cream/70">
                  Un percorso semplice e senza pensieri: dalla valutazione alla consegna, ci occupiamo di tutto noi.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className="bg-card/60 border border-border rounded-xl md:rounded-2xl p-6 md:p-8 text-center hover:border-primary/40 transition-colors"
                  >
                    <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-primary/15 flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl text-cream mb-3">
                      {step.title}
                    </h3>
                    <p className="text-cream/70 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="py-16 md:py-24 bg-card/30 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 mb-4">
                    <HelpCircle className="w-4 h-4 text-secondary" />
                    <span className="text-xs md:text-sm text-secondary font-medium uppercase tracking-wider">
                      Domande Frequenti
                    </span>
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-5">
                    Hai dei <span className="text-primary">Dubbi</span>?
                  </h2>
                  <p className="text-base md:text-lg text-cream/70">
                    Ecco le risposte alle domande più frequenti sul restauro del tuo divano.
                  </p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-b border-border">
                      <AccordionTrigger className="text-cream hover:text-primary text-left font-heading text-lg md:text-xl">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-cream/70 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <InlineContactForm
            title="Richiedi un Preventivo Gratuito"
            subtitle="Compila il modulo: un consulente ti ricontatta per valutare il tuo divano e proporti la soluzione migliore."
            formSrc="https://api.leadconnectorhq.com/widget/form/I5VawLuotcmW68k7KvCC"
            formId="I5VawLuotcmW68k7KvCC"
            formName="Modulo Contatto Restauro Google"
            formHeight="480"
            layoutIframeId="inline-I5VawLuotcmW68k7KvCC"
            badge={
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 mb-4">
                <Wrench className="w-4 h-4 text-secondary" />
                <span className="text-xs md:text-sm text-secondary font-medium uppercase tracking-wider">
                  Restauro Divani — Made in Brianza
                </span>
              </div>
            }
          />
        </main>

        <BeMadeFooter />
      </div>
    </>
  );
};

export default RestauroDivano;
