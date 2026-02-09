

## Piano: Modifica Titolo Immagine Galleria

### Cosa Fare

Cambiare il titolo della prima immagine nella galleria foto da **"La nostra fabbrica"** a **"Il Nostro Showroom"**.

---

### Modifica

| File | Riga | Prima | Dopo |
|------|------|-------|------|
| `src/components/bemade/ProductionGallerySection.tsx` | 22 | `title: "La nostra fabbrica"` | `title: "Il Nostro Showroom"` |

---

### Risultato

La modifica si applicherà automaticamente a:
- **Home Page** (`/`)
- **Store Google** (`/store-google`)

Entrambe le pagine usano lo stesso componente `ProductionGallerySection`.

