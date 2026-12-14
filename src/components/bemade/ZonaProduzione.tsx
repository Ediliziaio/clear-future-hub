import { useState } from "react";
import { Check, Play, X } from "lucide-react";
import taglioTessuto from "@/assets/laboratorio/taglio-tessuto.jpg";
import cucitura from "@/assets/laboratorio/cucitura.jpg";
import magazzinoTelai from "@/assets/laboratorio/magazzino-telai.jpg";
import cinghieElastiche from "@/assets/laboratorio/cinghie-elastiche.jpg";
import montaggio from "@/assets/laboratorio/montaggio.jpg";
import controlloQualita from "@/assets/laboratorio/controllo-qualita.jpg";

const VIDEO_ID = "uV969PlBLsU";

const fasi = [
  {
    img: magazzinoTelai,
    titolo: "1. Il telaio",
    testo:
      "Tutto parte dalla struttura in legno, costruita sulle misure concordate. È la parte che non si vede e che decide quanto il divano durerà.",
    alt: "Magazzino dei telai in legno nel laboratorio BeMade di Meda",
  },
  {
    img: cinghieElastiche,
    titolo: "2. Le cinghie elastiche",
    testo:
      "Le cinghie incrociate sostengono la seduta e ne determinano l'elasticità. Un intreccio fatto male è la causa più comune delle sedute che sprofondano.",
    alt: "Montaggio delle cinghie elastiche di una seduta",
  },
  {
    img: taglioTessuto,
    titolo: "3. Il taglio del tessuto",
    testo:
      "Il rivestimento viene tagliato su misura seguendo il verso del tessuto, perché un taglio impreciso si nota subito sulle cuciture a vista.",
    alt: "Taglio del tessuto per il rivestimento di un divano",
  },
  {
    img: cucitura,
    titolo: "4. La cucitura",
    testo:
      "Le fodere vengono cucite internamente. È la fase che permette di realizzare dettagli personalizzati come cuciture a contrasto o profili particolari.",
    alt: "Cucitura delle fodere nel laboratorio BeMade",
  },
  {
    img: montaggio,
    titolo: "5. Imbottitura e montaggio",
    testo:
      "Le imbottiture vengono scelte per densità in base all'uso previsto e alla seduta desiderata, più morbida o più sostenuta, e poi montate sulla struttura.",
    alt: "Montaggio e imbottitura di un divano artigianale",
  },
  {
    img: controlloQualita,
    titolo: "6. Il controllo finale",
    testo:
      "Prima della consegna ogni divano viene controllato: tenuta delle cuciture, allineamento dei cuscini, funzionamento dei meccanismi.",
    alt: "Controllo di qualità finale su un divano BeMade",
  },
];

const confronto = [
  { voce: "Chi costruisce il divano", bemade: "Il nostro laboratorio di Meda", negozio: "Un fornitore esterno" },
  { voce: "Margine del rivenditore", bemade: "Nessuno: vendiamo diretto", negozio: "Incluso nel prezzo" },
  { voce: "Modifiche di misure e materiali", bemade: "Concordate con chi produce", negozio: "Da richiedere al fornitore" },
  { voce: "Tempi di consegna", bemade: "Definiti da noi", negozio: "Dipendono da terzi" },
  { voce: "Assistenza e garanzia", bemade: "Direttamente con il produttore", negozio: "Tramite intermediario" },
];

interface ZonaProduzioneProps {
  /** "a Milano", "ad Arcore": per contestualizzare i titoli. */
  preposizione: string;
}

const ZonaProduzione = ({ preposizione }: ZonaProduzioneProps) => {
  const [videoAttivo, setVideoAttivo] = useState(false);

  return (
    <>
      {/* Processo produttivo */}
      <section id="come-nasce" className="border-t border-border scroll-mt-20">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-5xl">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
              Come nasce il divano che arriva {preposizione}
            </h2>
            <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-8 max-w-3xl">
              Ogni divano attraversa sei fasi nel nostro laboratorio di Meda. Sono le stesse
              fasi che puoi vedere di persona quando vieni in showroom.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {fasi.map((fase) => (
                <figure
                  key={fase.titolo}
                  className="rounded-xl border border-border bg-card overflow-hidden"
                >
                  <img
                    src={fase.img}
                    alt={fase.alt}
                    loading="lazy"
                    width={640}
                    height={420}
                    className="w-full h-44 object-cover"
                  />
                  <figcaption className="p-5">
                    <h3 className="font-heading text-base font-semibold text-cream mb-2">
                      {fase.titolo}
                    </h3>
                    <p className="text-sm text-cream/70 leading-relaxed">{fase.testo}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video fondatore */}
      <section className="border-t border-border bg-card/20">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
              Le parole del fondatore
            </h2>
            <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-6">
              Chi ha fondato BeMade racconta come lavoriamo e perché abbiamo scelto di vendere
              direttamente, senza passare da rivenditori.
            </p>

            <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden border border-border bg-background">
              {videoAttivo ? (
                <>
                  <iframe
                    src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                    title="BeMade — Le parole del fondatore"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => setVideoAttivo(false)}
                    aria-label="Chiudi il video"
                    className="absolute top-3 right-3 z-10 rounded-full bg-background/80 p-2 text-cream hover:bg-background transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setVideoAttivo(true)}
                  className="group absolute inset-0 w-full h-full"
                  aria-label="Riproduci il video con le parole del fondatore BeMade"
                >
                  <img
                    src={`https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`}
                    alt="Il fondatore di BeMade nel laboratorio di Meda"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-background/35 transition-colors group-hover:bg-background/20">
                    <span className="inline-flex items-center justify-center rounded-full bg-primary w-16 h-16 md:w-20 md:h-20 shadow-elegant">
                      <Play className="h-7 w-7 md:h-8 md:w-8 text-cream fill-cream ml-1" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Confronto fabbrica / negozio */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
              Comprare dalla fabbrica o da un negozio di arredamento
            </h2>
            <p className="text-sm md:text-base text-cream/75 leading-relaxed mb-7">
              La differenza non è solo il prezzo: cambia chi risponde quando serve qualcosa.
            </p>

            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Confronto tra l'acquisto diretto da BeMade e l'acquisto in un negozio di
                  arredamento
                </caption>
                <thead>
                  <tr className="bg-card">
                    <th scope="col" className="px-4 py-3 font-heading font-semibold text-cream/70">
                      &nbsp;
                    </th>
                    <th scope="col" className="px-4 py-3 font-heading font-semibold text-cream">
                      BeMade
                    </th>
                    <th scope="col" className="px-4 py-3 font-heading font-semibold text-cream/70">
                      Negozio di arredamento
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {confronto.map((riga) => (
                    <tr key={riga.voce} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-medium text-cream/70 align-top">
                        {riga.voce}
                      </th>
                      <td className="px-4 py-3 text-cream align-top">
                        <span className="inline-flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                          {riga.bemade}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-cream/60 align-top">{riga.negozio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ZonaProduzione;
