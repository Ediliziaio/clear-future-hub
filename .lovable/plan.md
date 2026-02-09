

## Piano: Rimozione Header Fisso + Nuova Barra Mobile durante Scroll

### Riepilogo Richieste

1. **Header**: Rimuovere il comportamento fisso durante lo scroll
2. **Mobile**: Mostrare barra fissa con WhatsApp/Telefono + messaggio sconto 50% quando si scrolla
3. **Codice da rimuovere**: `HeroVideoSection.tsx` non è utilizzato

---

### Situazione Attuale

| Componente | Stato |
|------------|-------|
| `BeMadeHeader` | Fisso con `fixed top-10` (sempre visibile) |
| `UrgencyBanner` | Fisso in alto su tutte le piattaforme |
| `FloatingCTA` | Appare dopo 500px scroll (WhatsApp/Phone) |
| `HeroVideoSection` | Importato ma mai usato |

---

### Modifiche Pianificate

#### 1. BeMadeHeader.tsx - Rimuovere posizione fissa

Cambiare il comportamento dell'header:
- **Desktop**: Header normale (non fisso), scorre con la pagina
- **Mobile**: Header normale (non fisso), scorre con la pagina

```text
Prima:  fixed top-10 (sempre visibile)
Dopo:   relative (scorre con pagina)
```

#### 2. Nuovo Componente: MobileScrollBar.tsx

Creare una barra fissa **SOLO mobile** che appare durante lo scroll con:

```text
+--------------------------------------------------+
| ⚡ -50% fino al 31  |  📞 Chiama  |  💬 WhatsApp |
+--------------------------------------------------+
```

**Caratteristiche:**
- Visibile solo su mobile (`md:hidden`)
- Appare dopo 300px di scroll
- Posizione fissa in basso
- Contiene: messaggio sconto + icone call-to-action dirette

#### 3. UrgencyBanner.tsx - Rimuovere banner mobile durante scroll

Dato che la nuova `MobileScrollBar` conterrà il messaggio sconto:
- Il banner in alto rimane solo su **desktop**
- Su mobile, il banner scompare e la `MobileScrollBar` prende il controllo durante scroll

#### 4. Eliminare HeroVideoSection.tsx

File `src/components/bemade/HeroVideoSection.tsx`:
- Non è importato/usato in nessuna pagina
- Può essere eliminato per pulizia codice

---

### Nuova Struttura Mobile

```text
SENZA SCROLL:
┌─────────────────────────┐
│ 🔔 Banner Urgenza       │ ← Visibile
├─────────────────────────┤
│ 🏠 Header con Logo      │ ← Visibile
├─────────────────────────┤
│                         │
│    Contenuto Pagina     │
│                         │
└─────────────────────────┘

CON SCROLL (>300px):
┌─────────────────────────┐
│                         │
│    Contenuto Pagina     │
│                         │
├─────────────────────────┤
│ ⚡-50% | 📞 | 💬       │ ← Barra fissa bottom
└─────────────────────────┘
```

---

### File da Modificare/Creare

| File | Azione |
|------|--------|
| `src/components/bemade/BeMadeHeader.tsx` | Cambiare da `fixed` a posizione relativa |
| `src/components/bemade/MobileScrollBar.tsx` | NUOVO - Barra mobile con sconto + CTA |
| `src/components/bemade/UrgencyBanner.tsx` | Nascondere su mobile quando scroll attivo (opzionale, gestito dalla nuova barra) |
| `src/pages/Index.tsx` | Aggiungere `MobileScrollBar` |
| `src/pages/StoreGoogle.tsx` | Aggiungere `MobileScrollBar` |
| `src/pages/LettiMaterassi.tsx` | Aggiungere `MobileScrollBar` (con sconto 30%) |
| `src/components/bemade/HeroVideoSection.tsx` | ELIMINARE - Non usato |

---

### Dettagli MobileScrollBar.tsx

```tsx
// Struttura prevista
- Appare solo dopo 300px scroll
- Solo mobile (md:hidden)
- Posizione fixed bottom-0
- Layout: flex con 3 elementi
  - Messaggio: "⚡ -50% fino al 31"
  - Icona Phone con link tel:
  - Icona WhatsApp con link wa.me
- Background: gradient bordeaux
- Z-index: 60 (sopra tutto)
```

---

### Considerazioni FloatingCTA

Il componente `FloatingCTA` esistente:
- Attualmente appare dopo 500px su **tutte** le piattaforme
- Con questa modifica, su **mobile** sarà sostituito dalla nuova `MobileScrollBar`
- Su **desktop** continuerà a funzionare come prima

Modificheremo `FloatingCTA` per nasconderlo su mobile: `hidden md:flex`

