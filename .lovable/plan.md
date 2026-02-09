

## Piano: Inserimento Codici di Tracciamento

### Codici Ricevuti

| Piattaforma | ID |
|-------------|-----|
| Google Analytics 4 | `G-VPMMMFPGPY` |
| Google Tag Manager | `GTM-PJ26QFV` |
| Meta Pixel | `376377937776854` |

---

### Modifiche al File index.html

Aggiungerò i codici di tracciamento in due posizioni:

#### 1. Nella sezione `<head>` (dopo i font, riga 19)

**Google Tag Manager:**
```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PJ26QFV');</script>
<!-- End Google Tag Manager -->
```

**Google Analytics 4:**
```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-VPMMMFPGPY"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-VPMMMFPGPY');
</script>
<!-- End Google Analytics 4 -->
```

**Meta Pixel:**
```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '376377937776854');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.net/tr?id=376377937776854&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
```

#### 2. Subito dopo `<body>` (riga 22)

**GTM noscript fallback:**
```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PJ26QFV"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

---

### Risultato Finale

Dopo la modifica, il sito traccera automaticamente:

| Piattaforma | Cosa traccia |
|-------------|--------------|
| **GA4** | Visitatori, pagine viste, tempo sul sito, dispositivi |
| **GTM** | Container per gestire tutti i tag marketing |
| **Meta Pixel** | PageView su ogni pagina per remarketing Facebook/Instagram |

---

### Verifica Post-Implementazione

Dopo la pubblicazione, potrai verificare che i codici funzionino:
- **GA4**: Vai su analytics.google.com → Tempo reale
- **GTM**: Usa l'estensione "Tag Assistant" di Chrome
- **Meta Pixel**: Usa l'estensione "Meta Pixel Helper" di Chrome

