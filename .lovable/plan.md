

## Piano: Correzione Banner + Countdown Dinamico

### Problema Identificato

Dallo screenshot, il banner con `fixed top-0` copre parzialmente l'header che ora ha `relative`. Inoltre serve un countdown dinamico che mostra i giorni mancanti a fine mese.

---

### Soluzione

#### 1. Cambiare UrgencyBanner da `fixed` a `relative`

Il banner non sarà più fisso, ma farà parte del flusso normale della pagina (come l'header). Così non ci sarà sovrapposizione.

| Prima | Dopo |
|-------|------|
| `fixed top-0` | `relative` |

#### 2. Aggiungere Countdown Dinamico

Calcolare automaticamente i giorni rimanenti fino a fine mese:
- Oggi: 9 febbraio 2026
- Giorni in febbraio 2026: 28 (non bisestile)
- Giorni rimanenti: 28 - 9 = **19 giorni**

**Nuovo testo:**

**Desktop:**
```text
ATTENZIONE: Offerta valida SOLO fino a fine mese, l'offerta scade tra X GIORNI — Sconto fino al 50% su TUTTA la Collezione Artigianale
```

**Mobile:**
```text
⚡ -50% scade tra X giorni!
```

---

### File da Modificare

| File | Modifica |
|------|----------|
| `src/components/bemade/UrgencyBanner.tsx` | `fixed` → `relative` + aggiungere calcolo giorni dinamico |
| `src/components/letti/LettiUrgencyBanner.tsx` | Stesse modifiche (per pagina letti) |
| `src/components/bemade/MobileScrollBar.tsx` | Aggiungere countdown dinamico nel testo |

---

### Dettagli Tecnici

**Calcolo giorni rimanenti:**
```tsx
const getDaysUntilEndOfMonth = () => {
  const today = new Date();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const daysRemaining = lastDayOfMonth.getDate() - today.getDate();
  return daysRemaining;
};
```

Questo calcola automaticamente:
- Quanti giorni ha il mese corrente (gestisce correttamente gennaio 31, febbraio 28/29, ecc.)
- Quanti giorni mancano da oggi

**Esempio output:**
- 9 febbraio → 19 giorni
- 25 marzo → 6 giorni
- 1 gennaio → 30 giorni

---

### Struttura Finale

```text
┌─────────────────────────────────────────────────────┐
│ ⚠ ATTENZIONE: scade tra 19 GIORNI — Sconto 50%... │ ← Banner (relative)
├─────────────────────────────────────────────────────┤
│ 🏠 Header con Logo e Menu                          │ ← Header (relative)
├─────────────────────────────────────────────────────┤
│                                                     │
│              Contenuto Pagina                       │
│                                                     │
└─────────────────────────────────────────────────────┘
```

Nessuna sovrapposizione, tutto scorre insieme.

