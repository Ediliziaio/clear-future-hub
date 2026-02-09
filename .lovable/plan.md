

## Piano: Aggiornamento Footer e Garanzie

### Riepilogo

Due modifiche semplici:
1. Aggiornare gli orari nel footer
2. Cambiare la garanzia "a Vita" in "Garanzia Assistenza"

---

### 1. Aggiornamento BeMadeFooter.tsx

**Riga 91** - Cambiare orari:

| Prima | Dopo |
|-------|------|
| `Lun - Sab: 9:00 - 19:00` | `Lun - Dom: 10:00 - 19:00` |

---

### 2. Aggiornamento GuaranteesSection.tsx

**Righe 9-12** - Modificare la prima garanzia:

| Campo | Prima | Dopo |
|-------|-------|------|
| `title` | Garanzia a Vita | Garanzia Assistenza |
| `description` | I nostri divani sono garantiti a vita. Non 2 anni. Non 5. Non 20. A VITA. Se succede qualcosa, interveniamo noi. Sempre. Gratuitamente. | Se trovi difetti, interveniamo subito per sostituire il tuo divano. |
| `highlight` | A VITA | ASSISTENZA |

---

### File da Modificare

| File | Modifica |
|------|----------|
| `src/components/bemade/BeMadeFooter.tsx` | Orari da `Lun - Sab: 9:00 - 19:00` a `Lun - Dom: 10:00 - 19:00` |
| `src/components/bemade/GuaranteesSection.tsx` | Garanzia "a Vita" → "Assistenza" con nuovo testo |

