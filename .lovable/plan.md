

## Piano: Pagina Grazie + Aggiornamento Orari

### Riepilogo

Creeremo una nuova pagina di ringraziamento `/grazie-store` e aggiorneremo gli orari e gli indirizzi nelle 3 sezioni modulo contatti esistenti.

---

### 1. Nuova Pagina: `/grazie-store`

Creeremo `src/pages/GrazieStore.tsx` con:

**Struttura della pagina:**
- Header BeMade (coerente con il resto del sito)
- Sezione principale di ringraziamento con:
  - Messaggio di ringraziamento chiaro
  - Conferma che un consulente li contatterà nelle prossime ore
- CTA "Vienici a trovare in Negozio" con:
  - Indirizzi completi dei 2 showroom
  - Mappa Google integrata
  - Orari: **Lun-Dom 10:00-19:00** (tutti i giorni incluso sabato e domenica)
- Footer BeMade

**Contenuto previsto:**
```text
Grazie per la tua richiesta!
Un nostro consulente ti contatterà nelle prossime ore.

---

Vienici a Trovare in Negozio

MEDA
Via Marco Polo, 37 - 20821 Meda (MB)

ARCORE
Via Felice Matteucci, 50 - 20862 Arcore (MB)

Siamo aperti tutti i giorni: Lun-Dom 10:00-19:00
```

---

### 2. Aggiornamento CTAFormSection.tsx (Divani)

Nella sezione "I Nostri Showroom":
- Aggiungere gli indirizzi sotto i nomi degli showroom
- Cambiare orario da `Lun-Sab 9:00-19:00` a `Lun-Dom 10:00-19:00`

**Prima:**
```text
MEDA - Il cuore del design brianzolo
ARCORE - Showroom ampliato
Lun-Sab 9:00-19:00
```

**Dopo:**
```text
MEDA - Via Marco Polo, 37
ARCORE - Via Felice Matteucci, 50
Lun-Dom 10:00-19:00
```

---

### 3. Aggiornamento LettiCTAFormSection.tsx (Letti)

Stesse modifiche della sezione divani:
- Aggiungere indirizzi
- Orario: `Lun-Dom 10:00-19:00`

---

### 4. Aggiornamento ShowroomMapSection.tsx

Cambiare gli orari nelle card degli showroom:
- Da: `Lun - Sab: 10:00 - 19:00` + `Domenica su appuntamento`
- A: `Lun - Dom: 10:00 - 19:00` (rimuovere nota domenica)

---

### 5. Routing (App.tsx)

Aggiungere la nuova route:
```tsx
<Route path="/grazie-store" element={<GrazieStore />} />
```

---

### File da Modificare/Creare

| File | Azione |
|------|--------|
| `src/pages/GrazieStore.tsx` | NUOVO - Pagina di ringraziamento |
| `src/App.tsx` | Aggiungere route `/grazie-store` |
| `src/components/bemade/CTAFormSection.tsx` | Aggiornare indirizzi e orari |
| `src/components/letti/LettiCTAFormSection.tsx` | Aggiornare indirizzi e orari |
| `src/components/bemade/ShowroomMapSection.tsx` | Aggiornare orari |

---

### Dettagli Tecnici

**Pagina GrazieStore:**
- Utilizza componenti esistenti (Header, Footer, LuminescentBackground)
- Mappa Google embed identica a ShowroomMapSection
- Design coerente con il brand (colori, font, stile)
- SEO: meta noindex per evitare indicizzazione pagina di conferma

**Orari aggiornati (ovunque):**
- `Lun-Dom 10:00-19:00`

**Indirizzi da mostrare:**
- MEDA: Via Marco Polo, 37 - 20821 Meda (MB)
- ARCORE: Via Felice Matteucci, 50 - 20862 Arcore (MB)

