## Piano: Pagine Legali (Privacy, Cookie, Condizioni)

### Cosa Fare

Creare 3 pagine legali raggiungibili dal footer (`/privacy-policy`, `/cookie-policy`, `/condizioni`) usando il contenuto fornito dall'utente, migliorato e formattato in modo leggibile, con il design system esistente (bg-background, text-cream, primary bordeaux).

### Dati del Titolare

- **Ragione sociale**: BeMade S.r.l.
- **P.IVA**: 12261400969
- **Sede legale**: Via Marco Polo 37, 20821 Meda (MB)
- **Email**: info@bemade.it
- **Telefono**: +39 0362 1583295
- **Data aggiornamento**: 12 giugno 2026

### Nuovi File

**1. `src/components/legal/LegalLayout.tsx`** — layout condiviso con header (logo BeMade + back link), container `prose` con tipografia leggibile e footer riusato.

**2. `src/pages/PrivacyPolicy.tsx`** — Contenuto fornito riorganizzato in sezioni numerate con `<h2>`/`<h3>`, paragrafi e liste puntate. Include tutte le sezioni: Titolare, Tipologia dati, Finalità (A-D), Call center, Profilazione, Modalità, Comunicazione, Trasferimento extra UE, Conservazione, Diritti, Reclamo, Consenso, Checkbox consigliate. Migliorie editoriali: frasi più scorrevoli, terminologia uniforme, rimozione ripetizioni, struttura più chiara.

**3. `src/pages/CookiePolicy.tsx`** — Cookie policy coerente: cookie tecnici (necessari), analitici (GTM/GA4), marketing (Meta Pixel, Google Ads), gestione consenso via Cookiebot (già presente in index.html con CBID `4cea84bc-...`), istruzioni per modificare le preferenze (link `javascript:Cookiebot.renew()`), elenco fornitori terzi (Google, Meta, Microsoft), durate indicative, riferimenti normativi (GDPR + Direttiva ePrivacy + Provv. Garante 10/06/2021).

**4. `src/pages/Condizioni.tsx`** — Condizioni Generali di Vendita/Utilizzo essenziali coerenti col business BeMade: oggetto, prodotti su misura, preventivi e ordini, prezzi e pagamenti, consegna e montaggio (gratuiti fino al 1° piano, supplemento dai piani superiori — coerente con la nota già nel sito), diritto di recesso (esclusioni per beni su misura ex art. 59 Codice Consumo), garanzia legale di conformità (24 mesi), reclami, foro competente (Monza), modifiche.

### Modifiche

**`src/App.tsx`** — Aggiungere 3 nuove `<Route>`:
```tsx
<Route path="/privacy-policy" element={<PrivacyPolicy />} />
<Route path="/cookie-policy" element={<CookiePolicy />} />
<Route path="/condizioni" element={<Condizioni />} />
```

**`src/components/bemade/BeMadeFooter.tsx`** — Sostituire i tre `href="#"` con `<Link>` di react-router verso `/privacy-policy`, `/cookie-policy`, `/condizioni`. Aggiungere riga "BeMade S.r.l. — P.IVA 12261400969 — Sede legale: Via Marco Polo 37, 20821 Meda (MB)" nel bottom bar.

### Dettaglio UI

- Sfondo `bg-background`, container `max-w-4xl mx-auto px-4 py-12 md:py-20`
- Tipografia: `<h1>` grande gradient bordeaux, `<h2>` cream uppercase tracking, `<h3>` cream, body `text-cream/80 leading-relaxed`
- Liste con bullet `text-primary`
- Card riepilogo Titolare in alto con `bg-card border border-border rounded-lg p-6`
- SEO via `<Helmet>`: title specifico per pagina + meta description + `noindex` opzionale? → indexabili, sono pagine legali standard
- Link "← Torna alla home" in alto

### Pubblicazione

Dopo la build pubblicare il sito così le pagine vanno live (la metadata del sito è già rilevante: titolo e description corretti, OG presenti).

### File

| File | Azione |
|------|--------|
| `src/components/legal/LegalLayout.tsx` | Creare |
| `src/pages/PrivacyPolicy.tsx` | Creare |
| `src/pages/CookiePolicy.tsx` | Creare |
| `src/pages/Condizioni.tsx` | Creare |
| `src/App.tsx` | Aggiungere 3 route |
| `src/components/bemade/BeMadeFooter.tsx` | Link reali + dati societari |
