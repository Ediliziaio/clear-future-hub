import LegalLayout from "@/components/legal/LegalLayout";

const Condizioni = () => {
  return (
    <LegalLayout
      title="Condizioni Generali"
      description="Condizioni generali di vendita e di utilizzo del sito BeMade S.r.l."
    >
      <h1 className="text-4xl md:text-5xl font-bold text-gradient-bordeaux mb-3">
        Condizioni Generali
      </h1>
      <p className="text-cream/60 text-sm mb-8">
        Ultimo aggiornamento: 12 giugno 2026
      </p>

      <div className="bg-card border border-border rounded-lg p-6 mb-10 text-sm">
        <p className="text-cream/80">
          <strong className="text-cream">BeMade S.r.l.</strong> — Via Marco Polo 37, 20821 Meda (MB) — P.IVA 12261400969 — <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>
        </p>
      </div>

      <div className="space-y-8 text-cream/80 leading-relaxed">
        <Section title="1. Oggetto">
          <p>Le presenti Condizioni Generali disciplinano la vendita di divani, letti, materassi e complementi d'arredo prodotti e commercializzati da BeMade S.r.l., nonché l'utilizzo del sito www.bemade.shop e delle relative landing page.</p>
        </Section>

        <Section title="2. Prodotti su misura">
          <p>I prodotti BeMade sono in larga parte realizzati artigianalmente su misura in base alle scelte del cliente (dimensioni, tessuti, finiture). Possono pertanto presentare piccole variazioni rispetto a campioni e immagini, dovute alla natura artigianale e alla resa cromatica dei materiali.</p>
        </Section>

        <Section title="3. Preventivi e ordini">
          <p>I preventivi forniti hanno validità indicata sul documento stesso. L'ordine si perfeziona con la sottoscrizione del contratto di vendita e il versamento dell'acconto previsto.</p>
        </Section>

        <Section title="4. Prezzi e pagamenti">
          <p>I prezzi sono espressi in Euro e comprensivi di IVA, salvo diversa indicazione. Le modalità di pagamento accettate sono indicate al momento dell'ordine (bonifico, finanziamento, carta, contanti nei limiti di legge).</p>
        </Section>

        <Section title="5. Consegna e montaggio">
          <p>La consegna avviene presso l'indirizzo indicato dal cliente, nei tempi concordati al momento dell'ordine. Il <strong className="text-cream">trasporto e il montaggio sono inclusi gratuitamente fino al primo piano</strong> (con o senza ascensore disponibile per il trasporto del prodotto).</p>
          <p>Dal <strong className="text-cream">secondo piano in su</strong>, in assenza di ascensore idoneo al trasporto del prodotto, sarà applicato un supplemento concordato preventivamente con il cliente.</p>
          <p>È onere del cliente assicurare l'accessibilità del luogo di consegna (passaggi, ascensori, autorizzazioni di transito o ZTL).</p>
        </Section>

        <Section title="6. Diritto di recesso">
          <p>Per i contratti conclusi a distanza o fuori dai locali commerciali, il consumatore ha diritto di recesso entro 14 giorni ai sensi del D.Lgs. 206/2005 (Codice del Consumo).</p>
          <p>Il diritto di recesso <strong className="text-cream">non si applica</strong>, ai sensi dell'art. 59 lett. c) del Codice del Consumo, ai beni confezionati su misura o chiaramente personalizzati, quali la maggior parte dei prodotti BeMade.</p>
        </Section>

        <Section title="7. Garanzia legale di conformità">
          <p>I prodotti sono coperti dalla garanzia legale di conformità di 24 mesi prevista dal Codice del Consumo per i consumatori. Per eventuali difetti il cliente può contattare il servizio clienti all'indirizzo <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>.</p>
        </Section>

        <Section title="8. Reclami">
          <p>Eventuali reclami devono essere inoltrati per iscritto a BeMade S.r.l. — Via Marco Polo 37, 20821 Meda (MB) — oppure via e-mail a <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>. BeMade si impegna a fornire riscontro nel più breve tempo possibile.</p>
        </Section>

        <Section title="9. Proprietà intellettuale">
          <p>Tutti i contenuti del sito (marchi, loghi, testi, immagini, video, grafiche) sono di proprietà di BeMade S.r.l. o dei rispettivi titolari e sono protetti dalle vigenti normative in materia di proprietà intellettuale e industriale.</p>
        </Section>

        <Section title="10. Legge applicabile e foro competente">
          <p>Le presenti Condizioni sono regolate dalla legge italiana. Per le controversie con consumatori è competente il foro del luogo di residenza o domicilio del consumatore; in tutti gli altri casi è competente in via esclusiva il <strong className="text-cream">Foro di Monza</strong>.</p>
        </Section>

        <Section title="11. Modifiche">
          <p>BeMade S.r.l. si riserva il diritto di modificare le presenti Condizioni in qualsiasi momento. La versione applicabile è quella pubblicata sul sito alla data di conclusione del contratto.</p>
        </Section>
      </div>
    </LegalLayout>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h2 className="text-xl md:text-2xl font-semibold text-cream mb-3">{title}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

export default Condizioni;
