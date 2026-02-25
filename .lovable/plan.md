

## Analisi: Caricamento Lento della Prima Sezione

### Problemi Identificati

Ho analizzato il codice e identificato diverse cause di lentezza nel caricamento iniziale:

#### 1. LuminescentBackground troppo pesante
Il componente `LuminescentBackground.tsx` renderizza **oltre 20 elementi animati** in modo permanente (orbs, particles, stars, mist layers, line sweeps) con blur pesanti (`blur-[120px]`, `blur-[150px]`, `blur-[100px]`). I filtri CSS `blur` su elementi grandi sono estremamente costosi per la GPU, specialmente su dispositivi mobile o PC meno potenti.

#### 2. YouTube thumbnail caricata da dominio esterno
L'hero carica `https://img.youtube.com/vi/-AmLHlk-Pq4/maxresdefault.jpg` — un'immagine esterna che richiede DNS lookup + download, rallentando il rendering above-the-fold.

#### 3. Script di terze parti bloccanti
In `index.html` ci sono 4 script esterni che competono per la banda:
- Google Tag Manager (via stp.bemade.shop)
- Meta Pixel (connect.facebook.net)
- Cookiebot (consent.cookiebot.com)
- GoHighLevel tracking (link.msgsndr.com)

#### 4. Animazioni CSS con delay
Ogni elemento nell'hero ha `transition-all duration-700` con delay crescenti (100ms, 200ms, 300ms, 400ms, 500ms). L'ultimo elemento appare solo dopo ~1.2 secondi.

---

### Piano di Ottimizzazione

#### 1. Semplificare drasticamente LuminescentBackground (impatto maggiore)
Ridurre da 20+ elementi animati a 3-4 orbs principali. Rimuovere completamente particles, stars, line-sweeps e mist layers. Ridurre i valori di blur.

**File**: `src/components/bemade/LuminescentBackground.tsx`

#### 2. Hero: mostrare contenuto immediatamente
Per il primo componente visibile (BeMadeHero), il contenuto dovrebbe apparire subito senza aspettare IntersectionObserver. Impostare `isInView` inizialmente a `true` per l'hero, o rendere gli elementi visibili di default e usare le animazioni solo per sezioni sotto la fold.

**File**: `src/components/bemade/BeMadeHero.tsx`

#### 3. Lazy-load della thumbnail YouTube
Aggiungere `loading="lazy"` all'immagine thumbnail e usare una risoluzione inferiore (`hqdefault.jpg` invece di `maxresdefault.jpg`).

**File**: `src/components/bemade/BeMadeHero.tsx`

#### 4. Ridurre i delay delle animazioni nell'hero
Comprimere i delay da 0-500ms a 0-200ms per rendere tutto visibile piu rapidamente.

**File**: `src/components/bemade/BeMadeHero.tsx`

---

### Dettaglio Tecnico

#### LuminescentBackground — Da 20+ elementi a 4:
Mantenere solo 2 orbs grandi (bordeaux e teal) e l'overlay gradient. Rimuovere particles, stars, mist, line-sweeps. Ridurre blur da 120-150px a 80-100px.

#### BeMadeHero — Visibilita immediata:
Cambiare lo stato iniziale di `useInView` per l'hero passando un'opzione che parte gia visibile, oppure hardcodare `isInView = true` per il primo render e lasciare le animazioni solo come transizioni CSS.

---

### File da Modificare

| File | Modifica |
|------|----------|
| `src/components/bemade/LuminescentBackground.tsx` | Ridurre a 3-4 orbs, rimuovere particles/stars/mist/lines |
| `src/components/bemade/BeMadeHero.tsx` | Contenuto visibile subito, thumbnail piu leggera, delay ridotti |

