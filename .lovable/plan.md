
## Piano: Integrazione Form LeadConnector nella Home Page

### Cosa Faremo
Sostituire il form attuale (solo visivo, senza backend) con l'iframe LeadConnector che hai fornito. Questo permetterà di raccogliere i lead direttamente nel tuo CRM.

---

### Modifiche al File

**File**: `src/components/bemade/CTAFormSection.tsx`

#### 1. Rimuovere il form HTML esistente (righe 104-183)

Il form attuale con campi Nome, Telefono, Email, Showroom, Data e Note verrà rimosso completamente.

#### 2. Inserire l'iframe LeadConnector

Al posto del form, inseriremo:

```tsx
<iframe
  src="https://api.leadconnectorhq.com/widget/form/ltshID1edv7EC9ElGsEq"
  style={{ width: '100%', height: '478px', border: 'none', borderRadius: '4px' }}
  id="inline-ltshID1edv7EC9ElGsEq"
  data-layout='{"id":"INLINE"}'
  data-trigger-type="alwaysShow"
  data-trigger-value=""
  data-activation-type="alwaysActivated"
  data-activation-value=""
  data-deactivation-type="neverDeactivate"
  data-deactivation-value=""
  data-form-name="Modulo Contatto Store"
  data-height="478"
  data-layout-iframe-id="inline-ltshID1edv7EC9ElGsEq"
  data-form-id="ltshID1edv7EC9ElGsEq"
  title="Modulo Contatto Store"
/>
```

#### 3. Aggiungere lo script LeadConnector

Utilizzeremo un `useEffect` per caricare dinamicamente lo script `form_embed.js`:

```tsx
useEffect(() => {
  const script = document.createElement('script');
  script.src = 'https://link.msgsndr.com/js/form_embed.js';
  script.async = true;
  document.body.appendChild(script);
  
  return () => {
    document.body.removeChild(script);
  };
}, []);
```

#### 4. Semplificare il componente

- Rimuovere gli import non più necessari: `useState`, `Button`, `Input`, `Textarea`, `Label`, `RadioGroup`, `RadioGroupItem`
- Rimuovere lo state `showroomChoice`
- Mantenere il wrapper con stili coerenti con il design attuale

---

### Struttura Finale

```text
┌─────────────────────────────────────────────────────────────────┐
│                        SEZIONE CTA                               │
├────────────────────────────┬────────────────────────────────────┤
│  COLONNA SINISTRA          │  COLONNA DESTRA                    │
│                            │                                     │
│  ✓ Ricevi conferma...      │  ┌───────────────────────────────┐ │
│  ✓ Un consulente...        │  │                               │ │
│  ✓ Quando arrivi...        │  │    IFRAME LEADCONNECTOR       │ │
│  ✓ Consulenza...           │  │    (478px altezza)            │ │
│  ✓ Preventivo...           │  │                               │ │
│                            │  │    Form con campi reali       │ │
│  📍 MEDA  |  📍 ARCORE     │  │    gestiti dal tuo CRM        │ │
│  🕐 Lun-Sab 9:00-19:00     │  │                               │ │
│                            │  └───────────────────────────────┘ │
├────────────────────────────┴────────────────────────────────────┤
│              📞 Chiama    💬 WhatsApp                           │
└─────────────────────────────────────────────────────────────────┘
```

---

### Vantaggi

| Prima | Dopo |
|-------|------|
| Form solo visivo | Form funzionante collegato al CRM |
| Nessuna raccolta dati | Lead salvati in LeadConnector |
| Submit finto | Automazioni email/SMS attive |

---

### File da Modificare

| File | Azione |
|------|--------|
| `src/components/bemade/CTAFormSection.tsx` | Sostituire form con iframe + script |
