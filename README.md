# GLAMXET - Web artesanal de personatges tèxtils

Web d'e-commerce per a **GLAMXET**, la marca de Sònia Rodríguez: creadora de personatges tèxtils, generadora d'imaginació i teixidora de somnis.

## 🚀 Tecnologies

- **Astro 4** - Framework web modern, ràpid i SEO-friendly
- **React 18** - Components interactius (carret, checkout, formulari)
- **Tailwind CSS** - Estils utilities-first amb disseny personalitzat
- **Decap CMS (Netlify CMS)** - Gestió de continguts sense cap backend
- **Stripe** - Pagaments amb targeta segurs
- **PayPal** - Pagaments amb PayPal
- **Netlify** - Hosting, funcions serverless, Git Gateway per CMS

## 📁 Estructura del projecte

```
glamxet-web/
├── public/
│   ├── admin/              # Decap CMS (config.yml, index.html)
│   ├── images/             # Imatges de productes i placeholders
│   ├── _redirects          # Redirects Netlify
│   ├── _headers            # Headers HTTP Netlify
│   ├── favicon.svg
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/         # Components Astro i React
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ProductCard.astro
│   │   ├── ProductGrid.astro
│   │   ├── InstagramFeed.astro
│   │   ├── CartSidebar.tsx
│   │   ├── CartProvider.tsx
│   │   ├── CartButton.tsx
│   │   ├── AddToCartButton.tsx
│   │   └── CheckoutForm.tsx
│   ├── content/
│   │   ├── config.ts       # Col·leccions Astro Content
│   │   └── productes/      # Productes com a JSON (gestionats per CMS)
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── elaborades.astro
│   │   ├── senzilles.astro
│   │   ├── producte/[slug].astro
│   │   ├── carret.astro
│   │   ├── checkout.astro
│   │   ├── qui-soc.astro
│   │   ├── contacte.astro
│   │   ├── comanda/[...slug].astro
│   │   └── api/
│   │       ├── create-order.ts
│   │       └── webhook-stripe.ts
│   └── styles/
│       └── global.css
├── netlify.toml
├── tailwind.config.mjs
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── .env.example
```

## 🛠️ Desenvolupament local

```bash
# Instal·lar dependències
npm install

# Iniciar servidor de desenvolupament
npm run dev

# Construir per producció
npm run build

# Previsualitzar build de producció
npm run preview
```

## 🌐 Desplegament a Netlify

1. **Connecta el repositori** a Netlify (GitHub/GitLab/Bitbucket)
2. **Configura les variables d'entorn** al dashboard de Netlify:
   - `SITE` = `https://glamxet.cat`
   - `VITE_STRIPE_PUBLIC_KEY` = `pk_live_...` / `pk_test_...`
   - `STRIPE_SECRET_KEY` = `sk_live_...` / `sk_test_...`
   - `STRIPE_WEBHOOK_SECRET` = `whsec_...` (després de crear webhook a Stripe)
   - `VITE_PAYPAL_CLIENT_ID` = `...`
   - `PAYPAL_CLIENT_SECRET` = `...`
3. **Activa Netlify Identity** al dashboard (Settings > Identity > Enable Identity)
4. **Configura Git Gateway** (Settings > Identity > Services > Git Gateway > Enable)
5. **Afegeix usuaris** a Identity per accedir a `/admin`
6. **Configura webhook de Stripe** apuntant a `https://glamxet.cat/api/webhook-stripe`
7. **Desplega!**

## ✏️ Gestió de productes (Decap CMS)

1. Accedeix a `https://glamxet.cat/admin/`
2. Inicia sessió amb el teu email (Netlify Identity)
3. Veuràs dues col·leccions:
   - **Productes Elaborades (Premium)**
   - **Productes Senzilles (Accessibles)**
4. Clica "New Producte" per afegir, o edita existents
5. Omple els camps: Nom, Preu, Descripcions, Imatges, Etiquetes, Stock, etc.
6. Clica "Publish" → Es fa commit automàtic a Git → Netlify reconstrueix la web

## 💳 Pagaments

### Stripe (Targetes)
- Configura `VITE_STRIPE_PUBLIC_KEY` i `STRIPE_SECRET_KEY`
- Crea webhook a Stripe Dashboard apuntant a `/api/webhook-stripe`
- Esdeveniments: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`

### PayPal
- Configura `VITE_PAYPAL_CLIENT_ID` i `PAYPAL_CLIENT_SECRET`
- Usa `@paypal/react-paypal-js` al frontend
- Crea ordre al backend i redirigeix a PayPal

### Bizum
- **Requereix TPV virtual amb el teu banc** (Redsys, CECA, etc.)
- Contracta "TPV Virtual amb Bizum" al teu banc
- Implementa la integració a `/api/create-order` quan tinguis les credencials

## 🎨 Personalització

### Colors (tailwind.config.mjs)
```js
glamxet: {
  cream: '#FDF8F3',
  sand: '#E8DCC8',
  terracotta: '#D47B4A',
  sage: '#8BA896',
  mustard: '#D4A84A',
  rose: '#C47B8A',
  charcoal: '#3D3D3D',
}
```

### Tipografies (Google Fonts)
- **Display**: Crimson Text (títols, cites)
- **Body**: Fira Sans (text, UI)

### Imatges
- Posa les fotos a `public/images/`
- El CMS les puja automàticament a la mateixa carpeta
- Formats recomanats: WebP, JPG optimitzat (< 500KB each)

## 📱 PWA
- `manifest.json` configurat
- `favicon.svg` amb la marca
- Preparat per `astro-pwa` si es vol Service Worker

## 🔒 Seguretat
- Headers HTTP estrictes (`_headers`, `netlify.toml`)
- CSP preparat (afegir a `Layout.astro` si es necessita)
- Variables secrets només al servidor (Netlify Environment Variables)
- Validació client + servidor al checkout

## 📞 Contacte

- **Sònia Rodríguez** - Creadora de GLAMXET
- Email: `glamxet@gmail.com`
- Tel: `606 90 36 63`
- Instagram: `@amblaltrama`

---

Fet amb ❤️ i codi a Catalunya 🇪🇸