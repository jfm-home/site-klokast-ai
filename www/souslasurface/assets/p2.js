// Chapter 2: the shoal that spells words, and a real tokenizer learned on the novel.
{
  const c = $('#banc'); let pointe = null, cibles = null, k = 0, prochain = 0; const petit = innerWidth < 700, F = faune.banc.cree(petit ? 260 : 520), MOTS = ['bonjour', 'bon jour', 'marins', 'mar ins'];
  const police = s => `700 ${s}px "Instrument Sans", sans-serif`, pose = o => { const H = o.h * (petit ? .34 : .44), W = o.w * (petit ? .94 : .80); cibles = faune.banc.mot(MOTS[k % MOTS.length], W, H, F.length, police).map(([x, y]) => [x + (o.w - W) / 2, y + o.h * (petit ? .13 : .10)]); };
  const o = toile(c, o => { if (cibles) pose(o); });
  const s = c.parentElement; s.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); pointe = [e.clientX - r.left, e.clientY - r.top]; }); s.addEventListener('pointerleave', () => pointe = null);
  document.fonts.load('700 80px "Instrument Sans"').finally(() => anime(c, (t, dt) => {
    if (!prochain) prochain = t + .2; if (t > prochain) { if (cibles) k++; pose(o); prochain = t + 7.5; }
    if (calme) { const q = faune.banc; pose(o); for (let i = 0; i < 160; i++) { o.ctx.clearRect(0, 0, o.w, o.h); q.dessine(o.ctx, o.w, o.h, t, .05, F, { cibles, taille: petit ? 4.8 : 8.2 }); } return; }
    o.ctx.clearRect(0, 0, o.w, o.h); faune.banc.dessine(o.ctx, o.w, o.h, t, dt, F, { cibles, pointe, taille: petit ? 4.8 : 8.2 });
  }));
}
{
  const r = $('#decoupe'), zone = $('input[type=text]', r), cur = $('input[type=range]', r), sortie = $('.jetons', r), info = $('.vu', r), nom = $('output', r), ETAPES = [0, 20, 60, 150, 400, 1000, 2500, 6000];
  let rang = new Map(), numero = new Map(); const nb = new Intl.NumberFormat('fr-FR');
  const decoupe = (s, n) => { const out = []; for (const m of s.match(/ ?[A-Za-zÀ-ÿœŒæ]+| ?[0-9]+| ?[^\sA-Za-zÀ-ÿœŒæ0-9]+|\s/g) || []) { const w = [...m]; for (;;) { let b = -1, br = n; for (let i = 0; i < w.length - 1; i++) { const q = rang.get(w[i] + '|' + w[i + 1]); if (q !== undefined && q < br) { br = q; b = i; } } if (b < 0) break; w.splice(b, 2, w[b] + w[b + 1]); } out.push(...w); } return out; };
  const montre = () => { const n = ETAPES[+cur.value], l = decoupe(zone.value.slice(0, 160).replaceAll('’', "'"), n); sortie.replaceChildren(...l.map((m, i) => el('span', { className: 'jeton j' + i % 4 }, el('b', { textContent: m.replace(/ /g, '·') }), el('i', { textContent: numero.has(m) ? numero.get(m) : '?' })))); nom.textContent = n ? nb.format(n) : 'aucune'; info.textContent = `${l.length} morceau${l.length > 1 ? 'x' : ''} pour ${[...zone.value.slice(0, 160)].length} signes. Le point « · » marque une espace.`; };
  cur.oninput = montre; zone.oninput = montre; $$('[data-t]', r).forEach(b => b.onclick = () => { zone.value = b.dataset.t; montre(); son.joue('bulle'); });
  bientot(r, async () => { try { const x = await fetch('../assets/data/morceaux.txt?v=1'); if (!x.ok) throw new Error(`réponse ${x.status}`); const base = [...' abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZàâäçèéêëîïôöùûüœæÀÂÇÈÉÊËÎÏÔÙÛŒÆ0123456789.,;:!?\'-—«»()…']; base.forEach((c, i) => numero.set(c, i)); (await x.text()).split('\n').forEach((l, i) => { rang.set(l, i); const m = l.replace('|', ''); if (!numero.has(m)) numero.set(m, base.length + i); }); montre(); } catch (e) { info.textContent = `Le découpeur n’a pas pu être chargé (${e.message}).`; } });
}
