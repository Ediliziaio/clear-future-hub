

## Piano: Aggiungere nota asterisco sul montaggio

### Cosa Fare

In tutte le sezioni dove appare "Consegna e montaggio inclusi", aggiungere un asterisco (*) con nota in piccolo che specifica: il montaggio e' gratuito fino al 1 piano, con supplemento dal 2 piano in su.

---

### Modifiche

#### 1. `src/components/bemade/DiscountBannerSection.tsx`

- Cambiare il testo del benefit da `"Consegna e montaggio inclusi"` a `"Consegna e montaggio inclusi*"`
- Aggiungere sotto la griglia dei benefit una riga di testo piccolo:
  `* Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.`

#### 2. `src/components/letti/LettiDiscountBanner.tsx`

- Stessa modifica: aggiungere asterisco al testo e nota in piccolo sotto la griglia.

#### 3. `src/components/bemade/SolutionSection.tsx`

- Nel card "CONSEGNA E INSTALLAZIONE PREMIUM", aggiungere nella descrizione o come nota piccola sotto gli highlights:
  `* Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.`

#### 4. `src/components/letti/LettiSolutionSection.tsx`

- Stessa modifica per il card "CONSEGNA E MONTAGGIO PREMIUM".

---

### Dettaglio Visivo

La nota apparira' come testo piccolo, semi-trasparente, sotto le sezioni interessate:

```text
Consegna e montaggio inclusi*

[... contenuto sezione ...]

* Montaggio gratuito fino al 1° piano. Supplemento a partire dal 2° piano.
```

Stile: `text-xs text-cream/40` (nelle sezioni scure) o `text-xs text-muted-foreground` (nelle sezioni chiare).

---

### File da Modificare

| File | Modifica |
|------|----------|
| `src/components/bemade/DiscountBannerSection.tsx` | Asterisco + nota piccola |
| `src/components/letti/LettiDiscountBanner.tsx` | Asterisco + nota piccola |
| `src/components/bemade/SolutionSection.tsx` | Nota piccola nel card consegna |
| `src/components/letti/LettiSolutionSection.tsx` | Nota piccola nel card consegna |

