
## Piano: Aggiunta Foto Reali a 6 Divani

### Riepilogo
Copiare le 6 foto caricate nella cartella `src/assets/divani/` e aggiornare il catalogo prodotti per sostituire i placeholder con le immagini reali.

---

### File Foto da Copiare

| Foto Caricata | Nome File Destinazione | Modello |
|---------------|------------------------|---------|
| `user-uploads://chester.jpg` | `src/assets/divani/chesterfield.jpg` | CHESTERFIELD |
| `user-uploads://STEFANIA_2.jpg` | `src/assets/divani/stephanie.jpg` | STEPHANIE |
| `user-uploads://spazio_2.jpg` | `src/assets/divani/space.jpg` | SPACE |
| `user-uploads://Domino_DEF.jpg` | `src/assets/divani/domino.jpg` | DOMINO |
| `user-uploads://denver_1.jpg` | `src/assets/divani/denver.jpg` | DENVER |
| `user-uploads://Meda_1.jpg` | `src/assets/divani/meda.jpg` | MEDA |

---

### Modifiche al File ProductCatalog.tsx

#### 1. Aggiungere nuovi import (dopo riga 21)

```tsx
import chesterfieldImg from "@/assets/divani/chesterfield.jpg";
import stephanieImg from "@/assets/divani/stephanie.jpg";
import spaceImg from "@/assets/divani/space.jpg";
import dominoImg from "@/assets/divani/domino.jpg";
import denverImg from "@/assets/divani/denver.jpg";
import medaImg from "@/assets/divani/meda.jpg";
```

#### 2. Aggiornare le immagini dei prodotti

| Modello | Riga | Da (placeholder) | A (foto reale) |
|---------|------|------------------|----------------|
| MEDA | 317-318 | `infinityImg` | `medaImg` |
| DENVER | 339-340 | `loganImg` | `denverImg` |
| DOMINO | 361-362 | `legendImg` | `dominoImg` |
| SPACE | 405-406 | `diagoImg` | `spaceImg` |
| STEPHANIE | 427-428 | `harvardImg` | `stephanieImg` |
| CHESTERFIELD | 449-450 | `diagoImg` | `chesterfieldImg` |

---

### Risultato Finale

6 divani aggiuntivi nel catalogo mostreranno foto professionali reali:

- **CHESTERFIELD**: Divano capitonne bianco classico
- **STEPHANIE**: Divano angolare beige/marrone moderno
- **SPACE**: Divano grigio angolare con vista citta
- **DOMINO**: Poltrone e chaise longue turchesi bordo piscina
- **DENVER**: Divano grigio angolare con poggiatesta
- **MEDA**: Divano beige angolare in ambiente lussuoso

---

### Totale Divani con Foto Reali

Dopo questo aggiornamento: **14 divani su 20** avranno foto reali (8 precedenti + 6 nuove).

---

### Dettagli Tecnici

- Le immagini vengono salvate in `src/assets/divani/` per coerenza con le foto esistenti
- Gli import usano alias `@/assets/` per compatibilita con Vite
- Ogni prodotto avra la stessa foto sia come `image` principale che nella `gallery` (3 volte)
