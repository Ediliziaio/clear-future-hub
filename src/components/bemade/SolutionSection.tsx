import { useInView } from "@/hooks/useInView";
import { 
  Palette, 
  Award, 
  Banknote, 
  Truck, 
  MessageSquare,
  CheckCircle2
} from "lucide-react";

const SolutionSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const usps = [
    {
      icon: Palette,
      title: "PERSONALIZZAZIONE TOTALE",
      subtitle: "(Niente \"Prendi Quello Che C'è\")",
      description: "Che misure ti servono? Al centimetro. Che colore hai in mente? Oltre 200 tessuti e pelli. Non sei tu a doverti adattare al divano. È il divano che si adatta a te.",
      highlights: ["Misure al centimetro", "200+ tessuti e pelli", "Se non esiste, lo creiamo"],
    },
    {
      icon: Award,
      title: "QUALITÀ ARTIGIANALE CERTIFICATA",
      subtitle: "(Non Parole, Fatti)",
      description: "Ogni divano BeMade è costruito con strutture in legno massello, cinghie elastiche con garanzia 20 anni, e imbottiture in poliuretano a densità differenziate.",
      highlights: ["Legno massello e acciaio", "Garanzia struttura 20 anni", "Controllo qualità triplo"],
    },
    {
      icon: Banknote,
      title: "ZERO INTERMEDIARI = PREZZO GIUSTO",
      subtitle: "",
      description: "Compri direttamente da chi lo produce. Stesso divano, stessa qualità (anzi, migliore), ma a un prezzo che può essere anche del 40-50% inferiore.",
      highlights: ["Niente showroom faraonici", "Niente reti vendita", "Dal laboratorio a te"],
    },
    {
      icon: Truck,
      title: "CONSEGNA E INSTALLAZIONE PREMIUM",
      subtitle: "(Non Ti Abbandoniamo)",
      description: "Arrivano i nostri installatori BeMade. Posizionamento millimetrico, rimozione imballaggi, e ritiro del tuo vecchio divano.",
      highlights: ["Installatori dedicati", "Ritiro vecchio divano", "Salotto pronto all'uso"],
    },
    {
      icon: MessageSquare,
      title: "CONSULENZA GRATUITA DI INTERIOR DESIGN",
      subtitle: "",
      description: "Prima di scegliere, hai diritto a una consulenza personalizzata gratuita con i nostri esperti. Non venditori. Designer.",
      highlights: ["Analisi del tuo spazio", "Consigli di stile", "Visualizzazione 3D"],
    },
  ];

  return (
    <section id="chi-siamo" ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p 
            className={`text-secondary font-body text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            La soluzione
          </p>
          <h2 
            className={`font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 transition-all duration-700 delay-100 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ecco Perché Abbiamo Creato{" "}
            <span className="text-primary">BeMade</span>
          </h2>
          <p 
            className={`text-xl text-cream/70 transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Il Divano dei Tuoi Sogni, Senza Compromessi
          </p>
        </div>

        {/* Origin story with Founder */}
        <div 
          className={`max-w-3xl mx-auto mb-20 transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-card/50 border border-border rounded-xl p-8 md:p-12">
            {/* Founder highlight */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-primary">DC</span>
              </div>
              <div>
                <h3 className="font-heading text-xl text-cream font-semibold">Daniele Corti</h3>
                <p className="text-secondary text-sm">Fondatore BeMade • Da oltre 20 anni disegna e produce divani artigianali</p>
              </div>
            </div>
            
            <p className="text-cream/80 text-lg leading-relaxed mb-6">
              BeMade nasce da una missione precisa: portare nelle case degli italiani divani artigianali 
              di altissima qualità, completamente personalizzabili, a un prezzo giusto — eliminando tutti 
              gli intermediari che gonfiano i costi senza aggiungere valore.
            </p>
            <p className="text-cream/80 text-lg leading-relaxed mb-6">
              Siamo nel cuore della <span className="text-secondary font-medium">Brianza</span>. 
              A <span className="text-cream font-medium">Meda e Arcore</span>. 
              La capitale mondiale del mobile dal 1700.
            </p>
            <p className="text-cream/80 text-lg leading-relaxed">
              Qui, generazioni di maestri tappezzieri hanno perfezionato un'arte che non si può imparare 
              sui libri. Si tramanda di padre in figlio. Di maestro ad apprendista. Mano dopo mano. Punto dopo punto.
            </p>
          </div>
        </div>

        {/* USP Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 
            className={`font-heading text-2xl md:text-3xl text-cream text-center mb-12 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            I 5 Motivi Per Cui Un Divano BeMade È in{" "}
            <span className="text-primary">Una Categoria a Parte</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((usp, index) => (
              <div 
                key={index}
                className={`bg-card/30 border border-border/50 rounded-xl p-6 transition-all duration-700 hover:border-primary/30 hover:bg-card/50 ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                } ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${500 + index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <usp.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-cream">{usp.title}</h4>
                    {usp.subtitle && (
                      <p className="text-sm text-cream/50">{usp.subtitle}</p>
                    )}
                  </div>
                </div>
                <p className="text-cream/70 text-sm leading-relaxed mb-4">
                  {usp.description}
                </p>
                <ul className="space-y-2">
                  {usp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-secondary">
                      <CheckCircle2 className="w-4 h-4" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                {usp.icon === Truck && (
                  <p className="text-xs text-cream/40 mt-3">
                    * Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
