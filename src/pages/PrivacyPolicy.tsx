import LegalLayout from "@/components/legal/LegalLayout";

const PrivacyPolicy = () => {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="Informativa sul trattamento dei dati personali di BeMade S.r.l. ai sensi del Regolamento UE 2016/679 (GDPR)."
    >
      <h1 className="text-4xl md:text-5xl font-bold text-gradient-bordeaux mb-3">
        Privacy Policy
      </h1>
      <p className="text-cream/60 text-sm mb-8">
        Ultimo aggiornamento: 12 giugno 2026 — Ai sensi del Regolamento UE 2016/679 (GDPR)
      </p>

      <div className="bg-card border border-border rounded-lg p-6 mb-10">
        <h2 className="text-sm font-semibold text-cream uppercase tracking-wider mb-3">
          Titolare del Trattamento
        </h2>
        <ul className="space-y-1 text-cream/80 text-sm">
          <li><strong className="text-cream">BeMade S.r.l.</strong></li>
          <li>Sede legale: Via Marco Polo 37, 20821 Meda (MB)</li>
          <li>P.IVA: 12261400969</li>
          <li>Email: <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a></li>
          <li>Telefono: <a href="tel:+3903621583295" className="text-primary hover:underline">+39 0362 1583295</a></li>
        </ul>
      </div>

      <div className="space-y-8 text-cream/80 leading-relaxed">
        <Section title="1. Tipologia di dati raccolti">
          <p>Nell'ambito della propria attività BeMade S.r.l. può raccogliere e trattare i seguenti dati personali:</p>
          <List items={[
            "Nome e cognome",
            "Numero di telefono",
            "Indirizzo e-mail",
            "Indirizzo di residenza o dell'immobile presso cui effettuare consegna o sopralluogo",
            "Informazioni relative alle esigenze abitative e di arredamento",
            "Dati raccolti tramite moduli online, landing page, campagne pubblicitarie, social network, e-mail, WhatsApp o contatti telefonici",
            "Dati tecnici di navigazione del sito web (per maggiori dettagli si rinvia alla Cookie Policy)",
          ]} />
        </Section>

        <Section title="2. Finalità del trattamento e basi giuridiche">
          <h3 className="text-lg font-semibold text-cream mt-4 mb-2">A) Gestione delle richieste di informazioni</h3>
          <p>Per rispondere a richieste di preventivi, consulenze, appuntamenti presso showroom o sopralluoghi.</p>
          <p className="text-sm text-cream/60"><em>Base giuridica:</em> art. 6, par. 1, lett. b) GDPR — esecuzione di misure precontrattuali richieste dall'interessato.</p>

          <h3 className="text-lg font-semibold text-cream mt-6 mb-2">B) Gestione del rapporto contrattuale</h3>
          <p>Per l'esecuzione di ordini, contratti di vendita, consegne, installazioni, assistenza clienti e relativi adempimenti amministrativi.</p>
          <p className="text-sm text-cream/60"><em>Base giuridica:</em> art. 6, par. 1, lett. b) GDPR.</p>

          <h3 className="text-lg font-semibold text-cream mt-6 mb-2">C) Adempimenti di legge</h3>
          <p>Per il rispetto di obblighi fiscali, contabili, amministrativi e normativi.</p>
          <p className="text-sm text-cream/60"><em>Base giuridica:</em> art. 6, par. 1, lett. c) GDPR.</p>

          <h3 className="text-lg font-semibold text-cream mt-6 mb-2">D) Marketing diretto</h3>
          <p>Previo consenso libero e facoltativo dell'interessato, i dati potranno essere utilizzati per:</p>
          <List items={[
            "Invio di offerte commerciali e comunicazioni promozionali",
            "Newsletter e informazioni su eventi",
            "Inviti presso lo showroom",
            "Lancio di nuovi prodotti o collezioni",
            "Campagne pubblicitarie personalizzate",
          ]} />
          <p>Tali comunicazioni potranno essere inviate tramite e-mail, SMS, WhatsApp, telefonate con operatore e social media.</p>
          <p className="text-sm text-cream/60"><em>Base giuridica:</em> art. 6, par. 1, lett. a) GDPR — consenso.</p>
        </Section>

        <Section title="3. Contatto telefonico e call center">
          <p>L'interessato prende atto che, a seguito della richiesta di informazioni o del rilascio del consenso marketing, potrà essere contattato telefonicamente da:</p>
          <List items={[
            "personale interno di BeMade S.r.l.;",
            "collaboratori commerciali autorizzati;",
            "società esterne incaricate di attività di telemarketing, customer care, presa appuntamenti o ricontatto commerciale.",
          ]} />
          <p>Tali soggetti operano in qualità di Responsabili del Trattamento o di soggetti autorizzati ai sensi dell'art. 28 GDPR e trattano i dati esclusivamente per conto del Titolare. Le telefonate potranno avere finalità informative, commerciali, organizzative e di assistenza al cliente.</p>
        </Section>

        <Section title="4. Profilazione e personalizzazione delle offerte">
          <p>Previo consenso specifico, i dati potranno essere utilizzati per analizzare preferenze, interessi e comportamenti di acquisto al fine di proporre offerte, promozioni e comunicazioni personalizzate.</p>
          <p className="text-sm text-cream/60"><em>Base giuridica:</em> art. 6, par. 1, lett. a) GDPR.</p>
        </Section>

        <Section title="5. Modalità di trattamento">
          <p>I dati sono trattati mediante strumenti informatici, telematici e cartacei, adottando misure di sicurezza tecniche e organizzative adeguate a proteggerli da accessi non autorizzati, perdita, modifica o divulgazione.</p>
        </Section>

        <Section title="6. Comunicazione dei dati">
          <p>I dati personali potranno essere comunicati a:</p>
          <List items={[
            "Fornitori di servizi informatici e piattaforme CRM",
            "Fornitori di servizi cloud",
            "Agenzie marketing e società di call center",
            "Consulenti fiscali e legali",
            "Corrieri e fornitori logistici",
            "Autorità pubbliche, quando previsto dalla legge",
          ]} />
          <p>I dati non saranno in alcun caso diffusi pubblicamente.</p>
        </Section>

        <Section title="7. Trasferimento extra UE">
          <p>Qualora vengano utilizzati fornitori situati al di fuori dello Spazio Economico Europeo (ad esempio Meta, Google, Microsoft o altri servizi cloud), il trasferimento avverrà nel rispetto delle garanzie previste dagli articoli 44 e seguenti del GDPR (es. Clausole Contrattuali Standard approvate dalla Commissione Europea).</p>
        </Section>

        <Section title="8. Periodo di conservazione">
          <p>I dati raccolti per finalità contrattuali saranno conservati per il tempo previsto dagli obblighi di legge applicabili.</p>
          <p>I dati raccolti per finalità di marketing saranno conservati fino alla revoca del consenso e, comunque, per un periodo massimo di 24 mesi dall'ultimo contatto significativo.</p>
        </Section>

        <Section title="9. Diritti dell'interessato">
          <p>L'interessato può esercitare in qualsiasi momento i diritti previsti dagli articoli 15-22 del GDPR:</p>
          <List items={[
            "Accesso ai dati",
            "Rettifica",
            "Cancellazione",
            "Limitazione del trattamento",
            "Opposizione",
            "Portabilità dei dati",
            "Revoca del consenso (senza pregiudizio della liceità del trattamento già effettuato)",
          ]} />
          <p>Le richieste possono essere inviate via e-mail all'indirizzo <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>.</p>
        </Section>

        <Section title="10. Diritto di reclamo">
          <p>L'interessato ha il diritto di proporre reclamo all'Autorità Garante per la Protezione dei Dati Personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.garanteprivacy.it</a>).</p>
        </Section>

        <Section title="11. Consenso">
          <p>Con l'invio del modulo di contatto, della richiesta di preventivo o della candidatura commerciale, l'interessato dichiara di aver preso visione della presente informativa.</p>
          <p>Per le finalità di marketing, il consenso sarà richiesto mediante apposita casella di accettazione libera e facoltativa.</p>
        </Section>

        <Section title="12. Checkbox consigliate nei form">
          <ul className="space-y-2">
            <li>☐ Dichiaro di aver letto e compreso la Privacy Policy.</li>
            <li>☐ Acconsento a ricevere comunicazioni commerciali e promozionali tramite e-mail, SMS, WhatsApp e telefonate da parte di BeMade e di soggetti da essa incaricati per attività commerciali e di presa appuntamenti.</li>
            <li>☐ Acconsento all'analisi delle mie preferenze per ricevere offerte personalizzate.</li>
          </ul>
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

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5 pl-1">
    {items.map((item, i) => (
      <li key={i} className="flex gap-2">
        <span className="text-primary mt-1.5">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default PrivacyPolicy;
