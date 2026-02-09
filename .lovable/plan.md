
## Piano: Pulizia File Non Utilizzati

### Analisi Completata

Ho analizzato l'intero progetto confrontando i file esistenti con quelli effettivamente importati nelle pagine. Il sito ha solo 2 pagine attive:
- **Home** (`/`) → `src/pages/Index.tsx` 
- **Letti e Materassi** (`/letti-materassi`) → `src/pages/LettiMaterassi.tsx`

---

### File da Eliminare

#### Componenti Non Utilizzati (13 file)

Questi componenti nella cartella `src/components/` non sono importati in nessuna pagina:

| File | Motivo |
|------|--------|
| `AuthoritySection.tsx` | Componente vecchio, non usato |
| `CaseStudiesSection.tsx` | Componente vecchio, non usato |
| `ComparisonSection.tsx` | Componente vecchio, non usato |
| `ContactModal.tsx` | Sostituito dal form LeadConnector |
| `CrisiImpresaSection.tsx` | Componente vecchio, non usato |
| `FAQSection.tsx` | Componente vecchio, non usato |
| `FinalCTASection.tsx` | Componente vecchio, non usato |
| `Footer.tsx` | Sostituito da `BeMadeFooter.tsx` |
| `Header.tsx` | Sostituito da `BeMadeHeader.tsx` |
| `HeroSection.tsx` | Sostituito da `BeMadeHero.tsx` |
| `IntermediateCTA.tsx` | Componente vecchio, non usato |
| `MethodSection.tsx` | Componente vecchio, non usato |
| `NavLink.tsx` | Componente vecchio, non usato |
| `PositioningSection.tsx` | Componente vecchio, non usato |
| `ProblemSection.tsx` | Esiste versione in `bemade/` |
| `StatisticsSection.tsx` | Esiste versione in `bemade/` |
| `StickyCTA.tsx` | Sostituito da `FloatingCTA.tsx` |
| `TeamSection.tsx` | Componente vecchio, non usato |
| `TestimonialsSection.tsx` | Esiste versione in `bemade/` |

#### Immagini Non Utilizzate (3 file)

| File | Motivo |
|------|--------|
| `src/assets/authority-legal.jpg` | Usato solo da `AuthoritySection.tsx` (da eliminare) |
| `src/assets/hero-lawyer.jpg` | Usato solo da `HeroSection.tsx` (da eliminare) |
| `src/assets/cta-handshake.jpg` | Usato solo da `FinalCTASection.tsx` (da eliminare) |
| `src/assets/logo-tutela-debito.png` | Usato solo da `Header.tsx` (da eliminare) |

---

### Riepilogo Spazio Recuperato

| Categoria | File | Risparmio Stimato |
|-----------|------|-------------------|
| Componenti obsoleti | 19 file .tsx | ~50-100 KB codice |
| Immagini obsolete | 4 file .jpg/.png | ~500 KB - 2 MB |
| **Totale** | **23 file** | **~600 KB - 2.1 MB** |

---

### Vantaggi

1. **Build più veloce** - Meno file da processare durante la compilazione
2. **Bundle più leggero** - Rimozione codice e immagini non utilizzate
3. **Codebase più pulita** - Meno confusione per future modifiche
4. **SEO migliorato** - Caricamento pagina più rapido

---

### File da Eliminare (Lista Completa)

**Componenti** (19 file):
```
src/components/AuthoritySection.tsx
src/components/CaseStudiesSection.tsx
src/components/ComparisonSection.tsx
src/components/ContactModal.tsx
src/components/CrisiImpresaSection.tsx
src/components/FAQSection.tsx
src/components/FinalCTASection.tsx
src/components/Footer.tsx
src/components/Header.tsx
src/components/HeroSection.tsx
src/components/IntermediateCTA.tsx
src/components/MethodSection.tsx
src/components/NavLink.tsx
src/components/PositioningSection.tsx
src/components/ProblemSection.tsx
src/components/StatisticsSection.tsx
src/components/StickyCTA.tsx
src/components/TeamSection.tsx
src/components/TestimonialsSection.tsx
```

**Immagini** (4 file):
```
src/assets/authority-legal.jpg
src/assets/hero-lawyer.jpg
src/assets/cta-handshake.jpg
src/assets/logo-tutela-debito.png
```

---

### Nota Importante

Ho verificato che NESSUNO di questi file è importato nelle pagine attive del sito. La rimozione è completamente sicura e non romperà nulla.
