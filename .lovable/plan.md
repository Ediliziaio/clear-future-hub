## Piano: Migliorare /store-google per più lead

### Obiettivo
Aumentare la conversione della landing `/store-google` con un'offerta più aggressiva e specifica: **"Sconti fino al -70% sui Pronta Consegna — valido fino a fine mese. Blocca ora il tuo Coupon Sconto"**.

### Cosa cambia

1. **Nuovo componente** `src/components/bemade/StoreGoogleExitPopup.tsx`
   - Stessa logica dell'`ExitIntentPopup` esistente (desktop-only, exit-intent `clientY<=0`, mostrato 1 volta per sessione via `sessionStorage`, ritardo 5s, iframe LeadConnector `ltshID1edv7EC9ElGsEq`).
   - Copy aggiornato:
     - Badge in alto: "Solo Pronta Consegna — Fino a Fine Mese"
     - Headline: **"Sconti fino al -70% sui Pronta Consegna"**
     - Sotto-headline: **"Blocca ora il Tuo Coupon Sconto"** + breve riga su consegna immediata + scadenza fine mese.
   - Chiave sessionStorage separata: `storeGoogleExitPopupShown` (così non collide con quello della home).

2. **Aggiungere il popup a `src/pages/StoreGoogle.tsx`**
   - Import e `<StoreGoogleExitPopup />` in fondo, prima della chiusura del div.

3. **Aggiornare urgency banner SOLO per /store-google**
   - Creare `src/components/bemade/StoreGoogleUrgencyBanner.tsx` (copia di `UrgencyBanner` con copy "-70% sui Pronta Consegna scade tra X giorni!" mobile e versione estesa desktop).
   - In `StoreGoogle.tsx` sostituire `UrgencyBanner` con il nuovo.

4. **Aggiornare DiscountBannerSection SOLO per /store-google**
   - Per non rompere la home, creare `src/components/bemade/StoreGoogleDiscountBanner.tsx` copia del `DiscountBannerSection` con:
     - Headline: "PRONTA CONSEGNA" + "-70%"
     - Sub-headline: "Solo su modelli selezionati disponibili in magazzino — Blocca ora il tuo Coupon Sconto prima che scada."
     - CTA: "Blocca il Tuo Coupon -70%"
   - Sostituire in `StoreGoogle.tsx`.

5. **Aggiornare meta description** in `StoreGoogle.tsx`:
   - "...Sconti fino al 70% sui divani in Pronta Consegna, validi solo fino a fine mese. Showroom a Meda e Arcore."

### File coinvolti

| File | Azione |
|------|--------|
| `src/components/bemade/StoreGoogleExitPopup.tsx` | Creare |
| `src/components/bemade/StoreGoogleUrgencyBanner.tsx` | Creare |
| `src/components/bemade/StoreGoogleDiscountBanner.tsx` | Creare |
| `src/pages/StoreGoogle.tsx` | Modificare (import + sostituzioni + meta) |

### Note tecniche
- Nessun prezzo mostrato (solo % sconto), in linea con le regole del progetto.
- Popup desktop-only, nessun trigger su mobile (touch).
- Nessuna modifica alla home `/` né a `/letti-materassi`.
