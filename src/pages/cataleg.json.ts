const fitxers = import.meta.glob('../content/productes/*.json', { eager: true });
export function GET() {
  const cataleg: Record<string, { nom: string; preu: number; slug: string; imatge: string }> = {};
  for (const [ruta, mod] of Object.entries<any>(fitxers)) {
    const p = mod.default;
    const dades = { nom: p.nom, preu: p.preu, slug: p.slug, imatge: p.imatgePrincipal };
    cataleg[p.id] = dades;
    cataleg[ruta.split('/').pop()!.replace('.json', '')] = dades;
  }
  return new Response(JSON.stringify(cataleg));
}
