(async () => {
  let lang = 'ca';
  try { lang = localStorage.getItem('glamxet-lang') || 'ca'; } catch {}
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b) return;
    try { localStorage.setItem('glamxet-lang', b.dataset.lang); } catch {}
    location.reload();
  });
  if (lang !== 'es' && lang !== 'en') return;
  const net = (s) => s.replace(/’/g, "'").replace(/\s+/g, ' ').trim();
  const data = await (await fetch('/traduccions.json')).json();
  const dic = new Map(data.textos.filter((t) => t[lang]).map((t) => [net(t.ca), t[lang]]));
  // Textos amb variables, com {email} a les pàgines legals
  const patrons = [...dic].filter(([k]) => /\{\w+\}/.test(k)).map(([k, v]) => {
    const noms = [];
    const re = k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{(\w+)\}/g, (m, n) => { noms.push(n); return '(.+?)'; });
    return { re: new RegExp('^' + re + '$'), noms, v };
  });
  const busca = (s) => {
    if (dic.has(s)) return dic.get(s);
    for (const { re, noms, v } of patrons) {
      const m = s.match(re);
      if (m) return v.replace(/\{(\w+)\}/g, (x, n) => m[noms.indexOf(n) + 1] ?? x);
    }
  };
  const tradueix = () => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) {
      const t = busca(net(n.nodeValue));
      if (!t) continue;
      const nou = n.nodeValue.match(/^\s*/)[0] + t + n.nodeValue.match(/\s*$/)[0];
      if (nou !== n.nodeValue) n.nodeValue = nou;
    }
    for (const a of ['placeholder', 'aria-label']) {
      document.querySelectorAll(`[${a}]`).forEach((el) => {
        const t = dic.get(net(el.getAttribute(a)));
        if (t && t !== el.getAttribute(a)) el.setAttribute(a, t);
      });
    }
    document.documentElement.lang = lang;
  };
  const engega = () => setTimeout(() => {
    tradueix();
    new MutationObserver(tradueix).observe(document.body, { childList: true, subtree: true, characterData: true });
  }, 300);
  document.readyState === 'complete' ? engega() : addEventListener('load', engega);
})();
