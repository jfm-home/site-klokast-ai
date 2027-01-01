// Chapter 3: two numbers, then the map of real word vectors, then sums of words.
{
  const c = $('#deux'), info = $('#deux-info'), B = [['sardine', .07, .05], ['thon', .30, .22], ['chat', .15, .34], ['chien', .28, .46], ['mouton', .36, .08], ['cheval', .66, .20], ['lion', .58, .86], ['requin', .72, .93], ['éléphant', .90, .42], ['moustique', .02, .52]]; let P = null;
  const o = toile(c, () => d()); const X = x => 46 + x * (o.w - 66), Y = y => o.h - 46 - y * (o.h - 70);
  const d = () => { const g = o.ctx, e = couleur('--encre'), v = couleur('--vif'); g.clearRect(0, 0, o.w, o.h); g.strokeStyle = e; g.lineWidth = 1.5; g.globalAlpha = .5; g.beginPath(); g.moveTo(46, 14); g.lineTo(46, o.h - 46); g.lineTo(o.w - 12, o.h - 46); g.stroke(); g.globalAlpha = 1; g.fillStyle = e; g.font = '500 16px "Instrument Sans", sans-serif'; g.textAlign = 'right'; g.fillText('plus grand', o.w - 12, o.h - 18); g.save(); g.translate(26, 14); g.rotate(-Math.PI / 2); g.fillText('plus dangereux', 0, 0); g.restore();
    g.font = '500 19px Newsreader, Georgia, serif'; for (const [n, x, y] of B) { g.fillStyle = e; g.beginPath(); g.arc(X(x), Y(y), 5, 0, 7); g.fill(); g.textAlign = x > .8 ? 'right' : 'left'; g.fillText(n, X(x) + (x > .8 ? -11 : 11), Y(y) + 6); }
    if (P) { const q = proche(); g.strokeStyle = v; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(X(P[0]), Y(P[1])); g.lineTo(X(q[1]), Y(q[2])); g.stroke(); g.setLineDash([]); g.fillStyle = v; g.beginPath(); g.arc(X(P[0]), Y(P[1]), 9, 0, 7); g.fill(); } };
  const proche = () => [...B].sort((a, b) => Math.hypot(a[1] - P[0], a[2] - P[1]) - Math.hypot(b[1] - P[0], b[2] - P[1]))[0];
  c.addEventListener('click', e => { const r = c.getBoundingClientRect(); P = [borne((e.clientX - r.left - 46) / (o.w - 66)), borne((o.h - 46 - e.clientY + r.top) / (o.h - 70))]; d(); const f = x => x.toFixed(2).replace('.', ','); info.textContent = `Pour la machine, votre animal s’écrit désormais (${f(P[0])} ; ${f(P[1])}). Son plus proche voisin : le ${proche()[0]}.`.replace('le éléphant', 'l’éléphant').replace('le sardine', 'la sardine'); son.joue('goutte'); });
  document.fonts.ready.then(d);
}
const mots = (async () => { const r = await fetch('../assets/data/mots.json?v=1'); if (!r.ok) throw new Error(`réponse ${r.status}`); const j = await r.json(), b = Int8Array.from(atob(j.vec), x => x.charCodeAt(0)), N = j.mots.length, D = j.dim; j.V = Array.from({ length: N }, (_, i) => { const v = Float32Array.from(b.subarray(i * D, i * D + D)), n = Math.hypot(...v); return v.map(x => x / n); }); j.brut = Array.from({ length: N }, (_, i) => b.subarray(i * D, i * D + D)); j.ix = new Map(j.mots.map((m, i) => [m, i])); j.sim = (a, b) => { let s = 0; for (let k = 0; k < D; k++) s += a[k] * b[k]; return s; }; j.voisins = (v, sauf, k) => { const n = Math.hypot(...v); return j.mots.map((m, i) => [m, i, j.sim(v, j.V[i]) / n]).filter(x => !sauf.includes(x[1])).sort((a, b) => b[2] - a[2]).slice(0, k); }; return j; })();
mots.then(M => {
  const c = $('#carte'), info = $('#carte-info'), puces = $('#regions'), G = [...new Set(M.groupes)], TON = { mer: '#0c7c86', animaux: '#b53a12', personnes: '#5b3f8c', lieux: '#1c6b3c', table: '#9a5b00', 'métiers': '#33527a', sentiments: '#a8275e', corps: '#7a4632', arts: '#6b3a9a', sciences: '#0b5f9c', temps: '#4a6b00', maison: '#6a5140', 'qualités': '#444f55' };
  let vue = { x: 0, y: 0, z: 1 }, but = { ...vue }, choisi = -1, V = [], surv = -1, tire = null, bouge = false;
  const o = toile(c), PX = i => o.w / 2 + (M.pos[i][0] - vue.x) * o.w * .47 * vue.z, PY = i => o.h / 2 + (M.pos[i][1] - vue.y) * o.h * .46 * vue.z;
  const choisit = i => { choisi = i; V = M.voisins(M.V[i], [i], 5); const z = Math.max(vue.z, innerWidth < 700 ? 3 : 2); but = { x: M.pos[i][0], y: M.pos[i][1], z }; const f = x => Math.round(x * 100); info.replaceChildren('Les plus proches de ', el('strong', { textContent: M.mots[i] }), ' : ' + V.map(v => `${v[0]} (${f(v[2])} %)`).join(', ') + '. Le pourcentage mesure la ressemblance des vrais vecteurs.'); son.joue('goutte'); };
  const touche = (x, y) => { let b = -1, bd = 34; M.mots.forEach((_, i) => { const d = Math.hypot((PX(i) - x) * .6, PY(i) - y); if (d < bd) { bd = d; b = i; } }); return b; };
  const place = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.addEventListener('pointerdown', e => { tire = [...place(e), but.x, but.y]; bouge = false; });
  c.addEventListener('pointermove', e => { const p = place(e); if (tire && e.pointerType === 'mouse' && e.buttons) { if (Math.hypot(p[0] - tire[0], p[1] - tire[1]) > 5) bouge = true; if (bouge) { but.x = tire[2] - (p[0] - tire[0]) / (o.w * .47 * vue.z); but.y = tire[3] - (p[1] - tire[1]) / (o.h * .46 * vue.z); } } surv = touche(...p); c.style.cursor = surv >= 0 ? 'pointer' : 'grab'; });
  c.addEventListener('click', e => { if (bouge) return; const i = touche(...place(e)); if (i >= 0) { choisit(i); A.redessine(); } });
  const region = g => { const I = M.groupes.flatMap((x, i) => x === g ? [i] : []), q = k => I.map(i => M.pos[i][k]).sort((a, b) => a - b)[I.length >> 1]; but = { x: q(0), y: q(1), z: innerWidth < 700 ? 3.4 : 2.5 }; };
  puces.append(...[['Toute la carte', () => { but = { x: 0, y: 0, z: 1 }; choisi = -1; V = []; info.textContent = 'Touchez un mot pour voir ses voisins.'; }], ...G.map(g => [g, () => region(g)])].map(([t, f]) => { const b = el('button', { type: 'button', className: 'puce', textContent: t }); if (TON[t]) b.style.setProperty('--t', TON[t]); b.onclick = () => { f(); A.redessine(); son.joue('bulle'); }; return b; }));
  const ordre = M.mots.map((_, i) => i).sort((a, b) => (a * 7919 % 229) - (b * 7919 % 229));
  const A = anime(c, (t, dt) => {
    const g = o.ctx, k = calme ? 1 : 1 - Math.exp(-dt * 4.5); for (const a of 'xyz') vue[a] += (but[a] - vue[a]) * k; g.clearRect(0, 0, o.w, o.h);
    if (choisi >= 0) { V.forEach(([, j, s]) => { g.strokeStyle = '#e8562a'; g.globalAlpha = .35 + .65 * s; g.lineWidth = 1 + 5 * s * s; const x = PX(choisi), y = PY(choisi), X = PX(j), Y = PY(j); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2, (y + Y) / 2 - 22, X, Y); g.stroke(); }); g.globalAlpha = 1; }
    const pris = [], tete = [choisi, surv, ...V.map(v => v[1])].filter(i => i >= 0), corps = borne(15 + vue.z * 2.2, 17, 23);
    for (const i of [...tete, ...ordre]) {
      if (i !== undefined && pris.some(p => p.i === i)) continue; const x = PX(i) + (calme ? 0 : Math.sin(t * .6 + i) * 1.6), y = PY(i) + (calme ? 0 : Math.cos(t * .5 + i * 2) * 1.6); if (x < -60 || y < -20 || x > o.w + 60 || y > o.h + 20) continue;
      const fort = tete.includes(i), s = i === choisi ? corps + 8 : corps; g.font = `${fort ? 650 : 470} ${s}px Newsreader, Georgia, serif`; const w = g.measureText(M.mots[i]).width, b = { i, x0: x - w / 2 - 3, x1: x + w / 2 + 3, y0: y - s * .62, y1: y + s * .5 }, heurt = pris.some(p => p.x0 < b.x1 && p.x1 > b.x0 && p.y0 < b.y1 && p.y1 > b.y0);
      const ton = TON[M.groupes[i]]; if (heurt && !fort || b.x0 < 0 || b.x1 > o.w) { g.fillStyle = ton; g.globalAlpha = .55; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); g.globalAlpha = 1; continue; }
      pris.push(b); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = '#dff3f1'; g.strokeText(M.mots[i], x, y); g.fillStyle = i === choisi ? '#a33310' : ton; g.fillText(M.mots[i], x, y);
    }
  });
  // Sums of words
  const S = $$('#calcul select'), res = $('#resultat'), tri = [...M.mots].sort((a, b) => a.localeCompare(b, 'fr'));
  S.forEach(s => s.append(...tri.map(m => el('option', { value: m, textContent: m }))));
  const calcule = (bruit = true) => { const [a, b, c] = S.map(s => M.ix.get(s.value)), v = new Float32Array(M.dim); for (let k = 0; k < M.dim; k++) v[k] = M.brut[a][k] - M.brut[b][k] + M.brut[c][k]; const R = M.voisins(v, [a, b, c], 3); res.replaceChildren(...R.map(([m, , s]) => { const d = el('div', { textContent: m }, el('span', { textContent: `${Math.round(s * 100)} %` })); d.style.setProperty('--p', s); return d; })); if (bruit) son.joue('goutte'); };
  const pose = l => { l.split(' ').forEach((m, i) => S[i].value = m); }; pose('roi homme femme'); calcule(false); S.forEach(s => s.onchange = () => calcule());
  $$('[data-calc]').forEach(b => b.onclick = () => { pose(b.dataset.calc); calcule(); });
}).catch(e => { $('#carte-info').textContent = `La carte n’a pas pu être chargée (${e.message}).`; });
