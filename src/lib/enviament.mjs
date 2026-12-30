export const PAISOS = { ES: 'Espanya', DE: 'Alemanya', AT: 'Àustria', BE: 'Bèlgica', BG: 'Bulgària', CY: 'Xipre', HR: 'Croàcia', DK: 'Dinamarca', SK: 'Eslovàquia', SI: 'Eslovènia', EE: 'Estònia', FI: 'Finlàndia', FR: 'França', GR: 'Grècia', HU: 'Hongria', IE: 'Irlanda', IT: 'Itàlia', LV: 'Letònia', LT: 'Lituània', LU: 'Luxemburg', MT: 'Malta', NL: 'Països Baixos', PL: 'Polònia', PT: 'Portugal', CZ: 'Txèquia', RO: 'Romania', SE: 'Suècia' };

// Retorna 'peninsula', 'fora' (Balears, Canàries i UE) o null si no hi enviem
export function zona(pais, codiPostal) {
  if (pais !== 'ES') return Object.hasOwn(PAISOS, pais) ? 'fora' : null;
  const cp = String(codiPostal || '').trim();
  if (!/^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/.test(cp)) return null;
  if (/^(51|52)/.test(cp)) return null;
  return /^(07|35|38)/.test(cp) ? 'fora' : 'peninsula';
}

export function enviament(subtotal, z, tarifes) {
  return subtotal >= tarifes[z + 'Gratis'] ? 0 : tarifes[z + 'Cost'];
}
