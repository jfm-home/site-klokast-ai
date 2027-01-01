// Chapter 6: go down a slope in the dark, then train a real small language model in this browser.
{
  const c = $('#fond'), r = c.closest('.labo'), info = $('.vu', r), cur = $('#pas'); let trace = [], X = null, vit = 0, n = 0, fond = null;
  // The error for each position of two settings: a deep place, a false one, some slopes.
  const F = (x, y) => 3.1 + .55 * x * x * .5 + .5 * y * y * .55 - 2.9 * Math.exp(-((x - .95) ** 2 / .55 + (y - .38) ** 2 / .42)) - 1.55 * Math.exp(-((x + 1.05) ** 2 / .32 + (y + .45) ** 2 / .30)) + .22 * Math.sin(2.6 * x + 1.1) * Math.cos(2.9 * y);
  const D = (x, y) => { const e = .002; return [(F(x + e, y) - F(x - e, y)) / 2 / e, (F(x, y + e) - F(x, y - e)) / 2 / e]; }, LX = 2.1, o = toile(c, () => { fond = null; d(); }); const LY = () => LX * o.h / o.w, U = (x, y) => [o.w / 2 + x / LX * o.w / 2, o.h / 2 + y / LX * o.w / 2];
  const N = e => borne(Math.floor(e * 2.35), 0, 10); // the colour band of an error
  const carte = () => {
    const k = document.createElement('canvas'), W = k.width = Math.round(o.w), H = k.height = Math.round(o.h), g = k.getContext('2d'), im = g.createImageData(W, H), T = [[3, 24, 38], [5, 38, 55], [8, 54, 74], [13, 73, 95], [22, 95, 115], [37, 119, 136], [60, 144, 157], [92, 169, 177], [128, 193, 196], [166, 215, 214], [200, 232, 228]], Z = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) Z[y * W + x] = F((x / W * 2 - 1) * LX, (y - H / 2) / W * 2 * LX);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, b = N(Z[i]), t = T[b]; let l = 1; if (x < W - 1 && y < H - 1 && (N(Z[i + 1]) !== b || N(Z[i + W]) !== b)) l = .72; for (let e = 0; e < 3; e++) im.data[i * 4 + e] = t[e] * l; im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0); return k;
  };
  const d = () => { const g = o.ctx; if (!o.w) return; fond ||= carte(); g.drawImage(fond, 0, 0, o.w, o.h); if (!trace.length) return; g.lineJoin = 'round'; for (const [w, s] of [[6, '#020c1580'], [3, '#ff9a70']]) { g.lineWidth = w; g.strokeStyle = s; g.beginPath(); trace.forEach((p, i) => i ? g.lineTo(...U(...p)) : g.moveTo(...U(...p))); g.stroke(); } g.fillStyle = '#fff3e6'; for (const p of trace) { g.beginPath(); g.arc(...U(...p), 3.4, 0, 7); g.fill(); } const q = U(...X); faune.halo(g, ...q, 40, '#ff9a70aa'); g.fillStyle = '#fff'; g.beginPath(); g.arc(...q, 8, 0, 7); g.fill(); };
  const f = x => x.toFixed(2).replace('.', ',');
  const pas = () => { const [a, b] = D(...X), l = Math.pow(10, mel(-2.1, .36, cur.value / 100)); X = [borne(X[0] - a * l, -LX * 1.3, LX * 1.3), borne(X[1] - b * l, -LY() * 1.3, LY() * 1.3)]; trace.push(X); n++; d(); const e = F(...X), m = Math.hypot(...D(...X)), bouge = Math.hypot(a, b) * l; let fin = '';
    if (m < .06 && bouge < .05) fin = X[0] > .2 ? `Erreur ${f(e)} : vous avez trouvé le point le plus profond, en ${n} pas.` : `Erreur ${f(e)} : la sonde est coincée dans un creux secondaire. Lâchez-la ailleurs.`; else if (n >= 90) fin = l > .5 ? `Erreur ${f(e)} : vos pas sont trop grands. La sonde enjambe le creux sans jamais s’y poser.` : `Erreur ${f(e)} après ${n} pas : vos pas sont si petits que la descente n’en finit pas.`;
    info.textContent = fin || `Pas n° ${n}. Erreur : ${f(e)}`; if (fin) { clearInterval(vit); vit = 0; son.joue(X[0] > .2 && m < .06 ? 'cloche' : 'goutte'); } };
  const lache = (x, y) => { X = [x, y]; trace = [X]; n = 0; d(); clearInterval(vit); if (calme) { while (n < 90) { const k = n; pas(); if (!vit && k > 0 && /Erreur/.test(info.textContent) && !/Pas/.test(info.textContent)) break; } } else vit = setInterval(pas, 90); son.joue('bulle'); };
  c.addEventListener('click', e => { const q = c.getBoundingClientRect(); lache(((e.clientX - q.left) / o.w * 2 - 1) * LX, (e.clientY - q.top - o.h / 2) / o.w * 2 * LX); });
  $('#sonde').onclick = () => { const a = Math.random() * 6.28; lache(Math.cos(a) * 1.75, Math.sin(a) * Math.min(1.1, LY() * .85)); };
}
{
  const r = $('#apprenti'), go = $('[data-go]', r), info = $('.vu', r), pages = $('.pages', r), o = toile($('canvas', r), () => d()); let w = null, marche = false, courbe = [], dernier = 0, jalon = 0; const nb = new Intl.NumberFormat('fr-FR'), JALONS = [0, 2000, 10000, 40000, 120000, 300000, 700000, 1500000, 3000000];
  const d = () => { const g = o.ctx, W = o.w, H = o.h, hi = 4.1, lo = 1.2, X = i => 6 + Math.sqrt(i / Math.max(courbe.at(-1)?.[0] || 1, 60000)) * (W - 90), Y = v => 14 + (hi - v) / (hi - lo) * (H - 30); g.clearRect(0, 0, W, H); if (courbe.length < 2) return; g.beginPath(); courbe.forEach(([i, v], k) => k ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v))); g.strokeStyle = '#ff9a70'; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); g.lineTo(X(courbe.at(-1)[0]), H); g.lineTo(6, H); g.fillStyle = faune.grad(g, 0, 0, 0, H, '#ff9a7050', '#ff9a7000'); g.fill(); const p = courbe.at(-1), x = X(p[0]), y = Y(p[1]); faune.halo(g, x, y, 26, '#ff9a7099'); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.font = '600 17px "Instrument Sans", sans-serif'; g.textBaseline = 'middle'; g.fillText(p[1].toFixed(2).replace('.', ','), x + 14, y); };
  const page = (n, t) => { pages.prepend(el('div', { className: 'page' }, el('span', { textContent: n ? `Après ${nb.format(n)} exercices` : 'Avant la première leçon' }), el('p', { textContent: t }))); };
  const lance = async () => {
    go.disabled = true; info.textContent = 'La machine ouvre le livre…';
    try { const x = await fetch('../assets/data/verne.txt?v=1'); if (!x.ok) throw new Error(`réponse ${x.status}`); const t = await x.text(); w = new Worker('../assets/apprenti.js?v=1'); w.onerror = e => { info.textContent = `L’apprentissage s’est arrêté (${e.message}).`; };
      w.onmessage = ({ data: m }) => { courbe.push([m.n, m.e]); if (courbe.length > 400) courbe = courbe.filter((_, i) => i % 2 === 0 || i > 380); d(); if (m.t) { page(m.n, m.t); if (m.n) son.joue('goutte'); } info.textContent = `${nb.format(m.n)} exercices faits. Erreur moyenne : ${m.e.toFixed(2).replace('.', ',')}${m.fin ? '. Votre machine a fini ses classes.' : ''}`; if (m.fin) { marche = false; go.textContent = 'Apprentissage terminé'; go.disabled = true; son.joue('cloche'); } };
      w.postMessage({ texte: t, jalons: JALONS }); w.postMessage({ marche: true }); marche = true; go.disabled = false; go.textContent = 'Mettre en pause';
    } catch (e) { info.textContent = `Le roman n’a pas pu être chargé (${e.message}).`; go.disabled = false; }
  };
  go.onclick = () => { if (!w) return lance(); marche = !marche; w.postMessage({ marche }); go.textContent = marche ? 'Mettre en pause' : 'Reprendre les leçons'; };
  addEventListener('pagehide', () => w?.terminate());
}
