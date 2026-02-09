
## Piano: Aggiunta Foto Reali ai Divani nel Catalogo

### Riepilogo
Copiare le 8 foto caricate nella cartella `src/assets/divani/` e aggiornare il catalogo prodotti per usare le immagini reali invece dei placeholder.

---

### File Foto da Copiare

| Foto Caricata | Nome File Destinazione | Modello |
|---------------|------------------------|---------|
| `user-uploads://glamour.jpg` | `src/assets/divani/glamour.jpg` | GLAMOUR |
| `user-uploads://gaudi_def_2.jpg` | `src/assets/divani/gaudi.jpg` | GAUDI |
| `user-uploads://princeton.jpg` | `src/assets/divani/princeton.jpg` | PRINCETON |
| `user-uploads://Lumia_0002.jpg` | `src/assets/divani/lumia.jpg` | LUMIA |
| `user-uploads://Jolie_def.jpg` | `src/assets/divani/jolie.jpg` | JOLIE |
| `user-uploads://Venere_bozza_1_1.jpg` | `src/assets/divani/venere.jpg` | VENERE |
| `user-uploads://VITTORIA_10.jpg` | `src/assets/divani/victoria.jpg` | VICTORIA |
| `user-uploads://DIAGO_copia.jpg` | `src/assets/divani/diago-new.jpg` | DIAGO |

---

### Modifiche al File ProductCatalog.tsx

#### 1. Aggiungere nuovi import (dopo riga 13)

```tsx
import glamourImg from "@/assets/divani/glamour.jpg";
import gaudiImg from "@/assets/divani/gaudi.jpg";
import princetonImg from "@/assets/divani/princeton.jpg";
import lumiaImg from "@/assets/divani/lumia.jpg";
import jolieImg from "@/assets/divani/jolie.jpg";
import venereImg from "@/assets/divani/venere.jpg";
import victoriaImg from "@/assets/divani/victoria.jpg";
import diagoNewImg from "@/assets/divani/diago-new.jpg";
```

#### 2. Aggiornare le immagini dei prodotti

| Modello | Da (placeholder) | A (foto reale) |
|---------|------------------|----------------|
| VENERE | `infinityImg` | `venereImg` |
| JOLIE | `loganImg` | `jolieImg` |
| LUMIA | `legendImg` | `lumiaImg` |
| PRINCETON | `dylanImg` | `princetonImg` |
| GAUDI | `diagoImg` | `gaudiImg` |
| GLAMOUR | `harvardImg` | `glamourImg` |
| VICTORIA | placeholder | `victoriaImg` |
| DIAGO | `diagoImg` (originale) | `diagoNewImg` (nuova foto migliore) |

---

### Risultato Finale

8 divani nel catalogo mostreranno foto professionali reali invece dei placeholder, migliorando significativamente la presentazione del catalogo.

---

### Dettagli Tecnici

- Le immagini vengono salvate in `src/assets/divani/` per coerenza con le foto esistenti
- Gli import usano alias `@/assets/` per compatibilita con Vite
- Ogni prodotto avrà la stessa foto sia come `image` principale che nella `gallery` (3 volte)
