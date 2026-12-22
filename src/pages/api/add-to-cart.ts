import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, redirect }) => {
  const formData = await request.formData();
  const id = formData.get('id')?.toString();
  const nom = formData.get('nom')?.toString();
  const preu = parseFloat(formData.get('preu')?.toString() || '0');
  const imatge = formData.get('imatge')?.toString();
  const redirectTo = formData.get('redirect')?.toString() || '/carret';

  if (!id || !nom || !preu || !imatge) {
    return new Response('Dades incompletes', { status: 400 });
  }

  // Response amb Set-Cookie per afegir al carret (client-side JS llegirà la cookie)
  // Més senzill: redirigeix a /carret amb params, i el client llegeix query params
  const url = new URL(redirectTo, request.url);
  url.searchParams.set('added', id);
  url.searchParams.set('nom', nom);
  url.searchParams.set('preu', preu.toString());
  url.searchParams.set('imatge', imatge);
  
  return redirect(url.toString(), 303);
};