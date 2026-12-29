# GLAMXET

Botiga de personatges tèxtils artesanals de Sònia Rodríguez: https://glamxet.cat

## Tecnologia

- Astro 4, React 18 i Tailwind CSS
- Cloudflare Workers: allotjament i servidor (`worker/index.js`)
- Stripe Checkout per als pagaments
- Decap CMS a `/admin`, amb accés per GitHub
- Formspree per al formulari de contacte

## Estructura

```
public/admin/             Configuració de l'admin (config.yml)
public/images/            Fotografies i logotip
public/_headers           Capçaleres de seguretat
src/content/productes/    Productes (JSON)
src/content/textos/       Textos editables i dades legals (JSON)
src/pages/                Pàgines, cataleg.json i sitemap
src/components/           Components
worker/index.js           /api/checkout, /api/auth i /api/callback
wrangler.jsonc            Configuració de Cloudflare
```

## Editar continguts

Entra a https://glamxet.cat/admin/ (sense `www`). Cada publicació fa un commit a `main` i Cloudflare torna a generar la web.

Abans de pujar fitxers a mà, comprova que no trepitgin canvis fets des de l'admin.

## Desplegament

Cada canvi a `main` es publica automàticament.

- Compilació: `npm run build`
- Desplegament: `npx wrangler deploy`

Secrets a Cloudflare (mai al repositori):

- `STRIPE_SECRET_KEY`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`

L'aplicació OAuth de GitHub té com a adreça de retorn `https://glamxet.cat/api/callback`.

## Desenvolupament local

```bash
npm install
npm run dev
```

`npm run dev` no executa el Worker. Per provar el pagament: `npm run build` i després `npx wrangler dev`, amb els secrets en un fitxer `.dev.vars` (no el pugis a GitHub).

## Enviament i preus

Enviament de 4,95 €, gratuït a partir de 75 €. Actualment el pagament suma un 21 % d'IVA als preus mostrats.

El cost d’enviament i l’IVA es calculen a `worker/index.js`, `src/components/CartPage.tsx` i `src/components/CheckoutPage.tsx`: cal canviar-los als tres llocs.

## Pendent abans de cobrar de veritat

- Revisar la presentació dels preus amb IVA
- Revisar les pàgines legals i el botó de desistiment
- Rebre un avís per cada comanda
- Canviar la clau de prova de Stripe per la real
