

## Piano: Sostituzione Immagine Fabbrica

### Cosa Fare

Sostituire l'immagine aerea della fabbrica (quella mostrata nello screenshot con "La nostra fabbrica") con la nuova foto notturna dello showroom BeMade.

---

### Passaggi

#### 1. Copiare la nuova immagine nel progetto

Copiare il file caricato nella cartella assets:
- **Da**: `user-uploads://Bemade_1min_01_00_57_04.jpg`
- **A**: `src/assets/laboratorio/fabbrica-aerea.jpg` (sovrascrive l'immagine esistente)

Questo approccio è il più semplice: sostituendo il file con lo stesso nome, non serve modificare alcun codice. L'immagine verrà automaticamente aggiornata sia nella Home che in Store-Google.

---

### Risultato

| Pagina | Prima | Dopo |
|--------|-------|------|
| Home (`/`) | Foto aerea fabbrica | Showroom notturno BeMade |
| Store Google (`/store-google`) | Foto aerea fabbrica | Showroom notturno BeMade |

---

### File Coinvolti

| File | Azione |
|------|--------|
| `src/assets/laboratorio/fabbrica-aerea.jpg` | Sostituire con nuova immagine |

Nessuna modifica al codice necessaria.

