import LegalLayout from "@/components/legal/LegalLayout";

const CookiePolicy = () => {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="Informativa estesa sull'uso dei cookie e di tecnologie similari sul sito di BeMade S.r.l."
    >
      <h1 className="text-4xl md:text-5xl font-bold text-gradient-bordeaux mb-3">
        Cookie Policy
      </h1>
      <p className="text-cream/60 text-sm mb-8">
        Ultimo aggiornamento: 12 giugno 2026 — Provv. Garante Privacy 10 giugno 2021, GDPR, Direttiva ePrivacy
      </p>

      <div className="bg-card border border-border rounded-lg p-6 mb-10 text-sm">
        <p className="text-cream/80">
          <strong className="text-cream">Titolare:</strong> BeMade S.r.l. — Via Marco Polo 37, 20821 Meda (MB) — P.IVA 12261400969 — <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>
        </p>
      </div>

      <div className="space-y-8 text-cream/80 leading-relaxed">
        <Section title="1. Cosa sono i cookie">
          <p>I cookie sono piccoli file di testo che i siti visitati inviano al browser dell'utente e che vengono memorizzati per essere ritrasmessi al sito alla visita successiva. Tecnologie analoghe (pixel, web beacon, local storage) possono essere utilizzate per finalità simili.</p>
        </Section>

        <Section title="2. Tipologie di cookie utilizzati">
          <h3 className="text-lg font-semibold text-cream mt-4 mb-2">Cookie tecnici (necessari)</h3>
          <p>Strettamente necessari al corretto funzionamento del sito e all'erogazione dei servizi richiesti dall'utente. Non richiedono consenso.</p>

          <h3 className="text-lg font-semibold text-cream mt-6 mb-2">Cookie analitici</h3>
          <p>Utilizzati per raccogliere informazioni aggregate sull'utilizzo del sito (Google Analytics 4 tramite Google Tag Manager). Vengono attivati solo previo consenso.</p>

          <h3 className="text-lg font-semibold text-cream mt-6 mb-2">Cookie di marketing e profilazione</h3>
          <p>Utilizzati per mostrare annunci pubblicitari personalizzati e misurarne l'efficacia (Meta Pixel di Facebook/Instagram, Google Ads). Vengono attivati solo previo consenso.</p>
        </Section>

        <Section title="3. Fornitori terzi">
          <p>Il sito può utilizzare servizi forniti da soggetti terzi che impostano propri cookie:</p>
          <List items={[
            "Google LLC (Google Tag Manager, Google Analytics 4, Google Ads) — privacy: policies.google.com/privacy",
            "Meta Platforms Ireland Ltd. (Meta Pixel) — privacy: www.facebook.com/privacy/policy",
            "Cookiebot by Usercentrics (gestione del consenso) — privacy: www.cookiebot.com/it/privacy-policy",
            "LeadConnector / HighLevel (moduli di contatto)",
          ]} />
          <p>Alcuni di tali soggetti operano in Paesi extra UE: il trasferimento avviene nel rispetto degli artt. 44 e ss. GDPR (Clausole Contrattuali Standard).</p>
        </Section>

        <Section title="4. Gestione del consenso">
          <p>Al primo accesso al sito viene mostrato un banner che consente di accettare, rifiutare o personalizzare i cookie non tecnici. La gestione è affidata a <strong className="text-cream">Cookiebot</strong>.</p>
          <p>L'utente può modificare in qualsiasi momento le proprie preferenze cliccando sul link sottostante:</p>
          <p>
            <a
              href="javascript:Cookiebot.renew()"
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 text-cream hover:bg-primary/20 transition-colors"
            >
              Gestisci le preferenze cookie
            </a>
          </p>
        </Section>

        <Section title="5. Disabilitazione tramite browser">
          <p>L'utente può disabilitare i cookie anche dalle impostazioni del proprio browser. La disabilitazione dei cookie tecnici può compromettere il corretto funzionamento del sito.</p>
          <List items={[
            "Chrome: support.google.com/chrome/answer/95647",
            "Firefox: support.mozilla.org/it/kb/Gestione%20dei%20cookie",
            "Safari: support.apple.com/it-it/guide/safari/sfri11471/mac",
            "Edge: support.microsoft.com/it-it/microsoft-edge",
          ]} />
        </Section>

        <Section title="6. Durata dei cookie">
          <p>I cookie possono essere di sessione (cancellati alla chiusura del browser) o persistenti (memorizzati per un periodo definito dal fornitore). Le durate specifiche di ciascun cookie sono consultabili nel pannello di gestione di Cookiebot.</p>
        </Section>

        <Section title="7. Diritti dell'interessato">
          <p>L'utente può esercitare in qualsiasi momento i diritti previsti dagli articoli 15-22 GDPR scrivendo a <a href="mailto:info@bemade.it" className="text-primary hover:underline">info@bemade.it</a>. Per maggiori informazioni si rinvia alla <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.</p>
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

export default CookiePolicy;
