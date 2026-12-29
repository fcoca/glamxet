import { useEffect, useState } from 'react';

type Producte = { nom: string; preu: number; slug: string; imatge: string };
const net = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Cercador() {
  const [obert, setObert] = useState(false);
  const [text, setText] = useState('');
  const [productes, setProductes] = useState<Producte[]>([]);

  useEffect(() => {
    if (!obert || productes.length) return;
    fetch('/cataleg.json')
      .then((r) => r.json())
      .then((d: Record<string, Producte>) => setProductes([...new Map(Object.values(d).map((p) => [p.slug, p])).values()]))
      .catch(() => {});
  }, [obert]);

  const trobats = text.trim() ? productes.filter((p) => net(p.nom).includes(net(text.trim()))) : productes;

  return (
    <div>
      <button type="button" onClick={() => setObert(!obert)} aria-expanded={obert} aria-label="Cercar productes" className="p-2 text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M20 20l-4-4" />
        </svg>
      </button>
      {obert && (
        <div className="absolute left-0 right-0 top-full bg-white border-b border-glamxet-sand p-4 shadow-lg" onKeyDown={(e) => e.key === 'Escape' && setObert(false)}>
          <div className="max-w-xl mx-auto">
            <input type="search" autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Cerca un personatge…" aria-label="Cerca un personatge" className="w-full border border-glamxet-sand px-3 py-2" />
            <ul className="mt-2 max-h-80 overflow-y-auto">
              {trobats.map((p) => (
                <li key={p.slug}>
                  <a href={`/producte/${p.slug}`} className="flex items-center gap-3 py-2">
                    <img src={p.imatge} alt="" className="w-12 h-12 object-cover" />
                    <span className="flex-1">{p.nom}</span>
                    <span className="text-glamxet-terracotta">{p.preu.toFixed(2)} €</span>
                  </a>
                </li>
              ))}
              {productes.length > 0 && !trobats.length && <li className="py-2">No he trobat cap personatge.</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
