

## Piano: Popup di Uscita con Blocca Prezzo e Modulo Contatti

### Cosa Fare

Creare un nuovo componente `ExitIntentPopup` che appare quando l'utente muove il mouse verso l'alto della pagina (exit intent). Il popup conterra:
- Una frase persuasiva sul "blocca prezzo" (es. "Stai per perdere il prezzo bloccato!")
- Il modulo contatti LeadConnector (stesso iframe usato nella CTAFormSection)
- Pulsante di chiusura
- Logica per mostrarlo una sola volta per sessione

### Nuovo File

**`src/components/bemade/ExitIntentPopup.tsx`**

Componente con:
- **Rilevamento exit intent**: evento `mouseleave` sul `document.documentElement` quando il mouse esce dalla parte superiore della pagina (`e.clientY <= 0`)
- **Stato sessione**: usa `sessionStorage` per non mostrarlo piu di una volta per sessione
- **UI**: Dialog/overlay full-screen con sfondo scuro, card centrale contenente:
  - Titolo: "Aspetta! Il Prezzo Bloccato Sta Per Scadere"
  - Sottotitolo: "Prenota ora la tua visita gratuita e blocca lo sconto del 50% prima che scada"
  - Iframe LeadConnector (stesso form `ltshID1edv7EC9ElGsEq`)
  - Pulsante X per chiudere
- **Stile**: coerente col design esistente (bg-card, border-border, text-cream, accenti primary)

### Modifica Esistente

**`src/pages/Index.tsx`**
- Importare e aggiungere `<ExitIntentPopup />` dentro il div principale

### Dettaglio Tecnico

```text
┌─────────────────────────────────┐
│  X                              │
│                                 │
│  ⏰ Aspetta! Il Prezzo          │
│  Bloccato Sta Per Scadere       │
│                                 │
│  Prenota ora e blocca lo        │
│  sconto del 50%                 │
│                                 │
│  ┌───────────────────────────┐  │
│  │  [LeadConnector Form]     │  │
│  │  iframe                   │  │
│  └───────────────────────────┘  │
│                                 │
└─────────────────────────────────┘
```

- Exit intent detection: `mouseleave` su `documentElement` con check `clientY <= 0`
- Mostra solo 1 volta per sessione via `sessionStorage.setItem('exitPopupShown', 'true')`
- Non mostrare nei primi 5 secondi di navigazione (evitare falsi positivi)
- Su mobile il popup non viene attivato (exit intent non funziona su touch)

### File da Modificare/Creare

| File | Azione |
|------|--------|
| `src/components/bemade/ExitIntentPopup.tsx` | Creare nuovo componente |
| `src/pages/Index.tsx` | Aggiungere `<ExitIntentPopup />` |

