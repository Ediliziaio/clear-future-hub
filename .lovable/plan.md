
## Piano: Duplicazione Pagina per /store-google

### Riepilogo
Creerò una copia esatta della pagina Index e la renderò disponibile all'URL `/store-google`.

---

### Modifiche da Effettuare

#### 1. Creare nuovo file: `src/pages/StoreGoogle.tsx`

Creerò una copia esatta del componente Index con:
- Stesso layout e struttura
- Stessi componenti importati
- URL canonico aggiornato per `/store-google`
- Titolo SEO potenzialmente diverso (opzionale per tracking)

```text
src/pages/
├── Index.tsx          (esistente - homepage /)
├── LettiMaterassi.tsx (esistente)
├── StoreGoogle.tsx    (NUOVO - /store-google)
└── NotFound.tsx       (esistente)
```

#### 2. Aggiornare routing: `src/App.tsx`

Aggiungerò la nuova route nel router:

```tsx
import StoreGoogle from "./pages/StoreGoogle";

<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/store-google" element={<StoreGoogle />} />  // NUOVA
  <Route path="/letti-materassi" element={<LettiMaterassi />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

---

### Dettagli Tecnici

| Aspetto | Dettaglio |
|---------|-----------|
| **Nome file** | `StoreGoogle.tsx` |
| **Route** | `/store-google` |
| **Contenuto** | Identico a Index.tsx |
| **URL Canonico** | `https://www.bemade.it/store-google` |
| **Tracciamento** | GA4/GTM/Meta Pixel attivi automaticamente |

---

### Nota sul Tracciamento

La nuova pagina sarà automaticamente tracciata da Google Analytics, GTM e Meta Pixel. Potrai vedere le visite a `/store-google` separate dalle visite alla homepage, utile per:
- Misurare traffico da campagne Google Ads
- Creare segmenti specifici
- Monitorare conversioni per canale

