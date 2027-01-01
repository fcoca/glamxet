import tarifes from '../src/content/textos/enviament.json';
import { zona, enviament } from '../src/lib/enviament.mjs';
const html = (body, status = 200) => new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

async function checkout(request, env, url) {
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no permès' }, 403);
  if (!env.STRIPE_SECRET_KEY) return json({ error: 'El pagament encara no està configurat' }, 500);
  const body = await request.json().catch(() => null);
  const items = body?.items;
  if (!Array.isArray(items) || !items.length || items.length > 30) return json({ error: 'Carret no vàlid' }, 400);
  const desti = zona(body.client?.pais, body.client?.codiPostal);
  if (!desti) return json({ error: 'No enviem a aquesta adreça' }, 400);
  const cataleg = await (await env.ASSETS.fetch(new URL('/cataleg.json', url))).json();
  const ref = 'GLX-' + crypto.randomUUID().replace(/-/g, '').slice(0, 10).toUpperCase();
  const p = new URLSearchParams({ mode: 'payment', locale: body.lang === 'en' ? 'en' : 'es', success_url: `${url.origin}/gracies?ref=${ref}`, cancel_url: `${url.origin}/checkout` });
  let i = 0, subtotal = 0;
  const line = (name, cents, qty) => {
    p.set(`line_items[${i}][price_data][currency]`, 'eur');
    p.set(`line_items[${i}][price_data][product_data][name]`, name);
    p.set(`line_items[${i}][price_data][unit_amount]`, String(cents));
    p.set(`line_items[${i++}][quantity]`, String(qty));
  };
  for (const item of items) {
    const prod = cataleg[item.id];
    const q = Number(item.quantitat);
    if (!prod || !Number.isInteger(q) || q < 1 || q > 20) return json({ error: 'Producte no vàlid' }, 400);
    const cents = Math.round(prod.preu * 100);
    subtotal += cents * q;
    line(prod.nom, cents, q);
  }
  const ports = Math.round(enviament(subtotal / 100, desti, tarifes) * 100);
  if (ports) line({ es: 'Envío', en: 'Shipping' }[body.lang] || 'Enviament', ports, 1);
  const c = body.client || {};
  const noms = items.filter((x) => body.packaging?.[x.id]).map((x) => `${cataleg[x.id].nom}: ${String(body.packaging[x.id]).slice(0, 40)}`);
  if (noms.length) p.set('payment_intent_data[metadata][packaging]', noms.join('; ').slice(0, 500));
  p.set('payment_intent_data[description]', `Comanda ${ref}`);
  p.set('payment_intent_data[metadata][ref]', ref);
  p.set('payment_intent_data[metadata][email]', String(c.email || '').trim().toLowerCase().slice(0, 200));
  if (c.email) p.set('customer_email', String(c.email).slice(0, 200));
  for (const k of ['pais', 'nom', 'cognoms', 'adreca', 'codiPostal', 'ciutat', 'provincia', 'telefon', 'notes']) {
    if (c[k]) p.set(`payment_intent_data[metadata][${k}]`, String(c[k]).slice(0, 500));
  }
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
    body: p,
  });
  const session = await res.json();
  if (!res.ok) { console.error(session.error?.message); return json({ error: 'Stripe ha rebutjat la petició' }, 502); }
  return json({ url: session.url });
}

function auth(env, url) {
  const state = crypto.randomUUID();
  const to = new URL('https://github.com/login/oauth/authorize');
  to.search = new URLSearchParams({ client_id: env.GITHUB_CLIENT_ID, redirect_uri: `${url.origin}/api/callback`, scope: 'public_repo', state });
  return new Response(null, { status: 302, headers: { Location: to.href, 'Set-Cookie': `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600` } });
}

async function callback(request, env, url) {
  const state = url.searchParams.get('state');
  if (!state || !(request.headers.get('Cookie') || '').includes(`oauth_state=${state}`)) return html('Sessió no vàlida. Torna-ho a provar.', 400);
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: url.searchParams.get('code') }),
  });
  const data = await res.json();
  if (!data.access_token) return html('GitHub no ha autoritzat l’accés.', 401);
  const msg = 'authorization:github:success:' + JSON.stringify({ token: data.access_token, provider: 'github' });
  const safe = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  return html(`<!doctype html><script>
    const origin = ${safe(url.origin)};
    addEventListener('message', (e) => { if (e.origin === origin) opener.postMessage(${safe(msg)}, origin); });
    opener.postMessage('authorizing:github', origin);
  </script>`);
}

// Treure el fons d'una foto. Només per a qui pot escriure al repositori.
async function foto(request, env, url) {
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no permès' }, 403);
  const authorization = request.headers.get('Authorization') || '';
  const repo = await fetch('https://api.github.com/repos/fcoca/glamxet', {
    headers: { Authorization: authorization, 'User-Agent': 'glamxet', Accept: 'application/vnd.github+json' },
  });
  if (!authorization || !repo.ok || !(await repo.json()).permissions?.push) return json({ error: 'Torna a iniciar sessió a l’admin' }, 401);
  const size = Number(request.headers.get('Content-Length'));
  if (!size || size > 10_000_000) return json({ error: 'La foto és massa gran' }, 413);
  try {
    const out = await env.IMAGES.input(request.body).transform({ segment: 'foreground' }).output({ format: 'image/png' });
    return out.response();
  } catch (e) {
    console.error(e.message);
    return json({ error: 'No s’ha pogut treure el fons' }, 502);
  }
}

// Estat d'una comanda: cal la referència i el mateix correu de la compra
async function comanda(request, env, url) {
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no permès' }, 403);
  const body = await request.json().catch(() => ({}));
  const ref = String(body.ref || '').trim().toUpperCase();
  const email = String(body.email || '').trim().toLowerCase();
  const noTrobada = () => json({ error: 'No trobo cap comanda amb aquestes dades. Si l’acabes de fer, espera uns minuts.' }, 404);
  if (!/^GLX-[0-9A-F]{10}$/.test(ref) || !email) return noTrobada();
  const q = new URLSearchParams({ query: `metadata['ref']:'${ref}'` });
  const res = await fetch(`https://api.stripe.com/v1/payment_intents/search?${q}`, { headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` } });
  if (!res.ok) return json({ error: 'Ara no es pot consultar. Torna-ho a provar més tard.' }, 502);
  const pi = (await res.json()).data.find((x) => x.status === 'succeeded' && x.metadata.email === email);
  if (!pi) return noTrobada();
  const estat = (pi.metadata.estat || '').trim().toLowerCase();
  return json({
    ref,
    data: new Date(pi.created * 1000).toLocaleDateString('ca-ES'),
    total: (pi.amount / 100).toFixed(2),
    estat: estat === 'enviada' ? 'Enviada' : 'Pagada, en preparació',
    seguiment: pi.metadata.seguiment || '',
  });
}

// Genera NOMÉS l'escenari (FLUX.2). La foto del ninot no s'envia mai al model.
const ESCENES = {
  fusta: 'a light oak wooden table top, blurred cosy room behind',
  plantes: 'a pale wooden table with soft out-of-focus green house plants behind',
  acollidor: 'a linen blanket on a table, warm cosy living room bokeh, soft window light',
};
async function fons(request, env, url) {
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Origen no permès' }, 403);
  const authorization = request.headers.get('Authorization') || '';
  const repo = await fetch('https://api.github.com/repos/fcoca/glamxet', {
    headers: { Authorization: authorization, 'User-Agent': 'glamxet', Accept: 'application/vnd.github+json' },
  });
  if (!authorization || !repo.ok || !(await repo.json()).permissions?.push) return json({ error: 'Torna a iniciar sessió a l’admin' }, 401);
  const escena = ESCENES[url.searchParams.get('escena')] || ESCENES.fusta;
  const mida = (v) => Math.min(1024, Math.max(256, Math.round(Number(v) / 16) * 16 || 1024));
  try {
    const form = new FormData();
    form.append('prompt', `Empty product photography backdrop: ${escena}. Natural daylight, eye-level view, shallow depth of field, the flat surface fills the lower half of the frame. No objects in the centre, no toys, no people, no text.`);
    form.append('width', String(mida(url.searchParams.get('w'))));
    form.append('height', String(mida(url.searchParams.get('h'))));
    const multipart = new Response(form);
    const out = await env.AI.run('@cf/black-forest-labs/flux-2-klein-4b', {
      multipart: { body: multipart.body, contentType: multipart.headers.get('content-type') },
    });
    return new Response(Uint8Array.from(atob(out.image), (c) => c.charCodeAt(0)), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error(e.message);
    return json({ error: 'No s’ha pogut generar el fons. Potser s’ha esgotat el límit gratuït d’avui.' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/checkout' && request.method === 'POST') return checkout(request, env, url);
    if (url.pathname === '/api/foto' && request.method === 'POST') return foto(request, env, url);
    if (url.pathname === '/api/comanda' && request.method === 'POST') return comanda(request, env, url);
    if (url.pathname === '/api/fons' && request.method === 'POST') return fons(request, env, url);
    if (url.pathname === '/api/auth') return auth(env, url);
    if (url.pathname === '/api/callback') return callback(request, env, url);
    if (url.pathname.startsWith('/api/')) return new Response('No trobat', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
