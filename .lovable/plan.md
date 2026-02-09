

## Piano: Integrazione Cookiebot per Gestione Cookie

### Codici Ricevuti

| Componente | Descrizione |
|------------|-------------|
| **Consent Default Script** | Imposta tutti i consensi come "denied" di default (GDPR compliant) |
| **Cookiebot Script** | Carica il banner e gestisce i consensi (ID: `4cea84bc-c703-4426-8817-758bc671fa87`) |

---

### Posizionamento Critico

Per funzionare correttamente con GDPR, l'ordine degli script nell'`<head>` deve essere:

```text
1. Cookiebot Consent Default (PRIMA di tutto)
2. Cookiebot Script (caricamento banner)
3. GTM, GA4, Meta Pixel (DOPO Cookiebot)
```

Questo ordine garantisce che:
- I cookie siano bloccati di default prima che vengano caricati gli script di tracking
- Il banner Cookiebot appaia e gestisca i consensi
- I tracking si attivino solo dopo il consenso dell'utente

---

### Modifiche al File index.html

Aggiungerò i due script Cookiebot **all'inizio della sezione `<head>`**, subito dopo i meta tag:

#### Posizione: Dopo riga 14 (dopo twitter:card)

```html
<!-- Cookiebot Consent Default -->
<script data-cookieconsent="ignore">
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }
    gtag("consent", "default", {
        ad_personalization: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        analytics_storage: "denied",
        functionality_storage: "denied",
        personalization_storage: "denied",
        security_storage: "granted",
        wait_for_update: 500,
    });
    gtag("set", "ads_data_redaction", true);
    gtag("set", "url_passthrough", false);
</script>
<!-- End Cookiebot Consent Default -->

<!-- Cookiebot -->
<script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" 
    data-cbid="4cea84bc-c703-4426-8817-758bc671fa87" 
    data-blockingmode="auto" 
    type="text/javascript"></script>
<!-- End Cookiebot -->
```

---

### Struttura Finale dell'Head

```text
<head>
├── Meta tags (charset, viewport, title, description, OG, Twitter)
├── Cookiebot Consent Default    ← NUOVO (imposta consensi a "denied")
├── Cookiebot Script             ← NUOVO (carica banner)
├── Inter Tight Font
├── Google Tag Manager
├── Google Analytics 4
└── Meta Pixel
</head>
```

---

### Dettagli Tecnici

| Impostazione | Valore | Significato |
|--------------|--------|-------------|
| `ad_personalization` | denied | Nessuna personalizzazione ads |
| `ad_storage` | denied | Nessun cookie pubblicitario |
| `ad_user_data` | denied | Nessun dato utente per ads |
| `analytics_storage` | denied | Nessun cookie analytics |
| `functionality_storage` | denied | Nessun cookie funzionale |
| `personalization_storage` | denied | Nessun cookie personalizzazione |
| `security_storage` | granted | Cookie sicurezza sempre attivi |
| `wait_for_update` | 500ms | Attesa risposta consenso |
| `data-blockingmode` | auto | Blocco automatico script |

---

### Risultato

Dopo l'implementazione:
- Banner cookie Cookiebot visibile su ogni pagina
- Tutti i tracking bloccati finché l'utente non accetta
- Conformità GDPR/ePrivacy garantita
- Cookiebot ID: `4cea84bc-c703-4426-8817-758bc671fa87`

