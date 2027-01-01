// Chapter 1: guess the next word, then a real machine that read one book.
{ // The guessing game. The shares are an illustration and the page says it.
  const jeux = [
    { d: 'Il était une', o: [['fois', 97], ['époque', 1], ['femme', 1]], m: 'Presque aucune hésitation. Toute votre enfance a voté.' },
    { d: 'Pierre qui roule n’amasse pas', o: [['mousse', 98], ['de mousse', 1], ['fortune', 1]], m: 'Évident pour vous, parce que vous connaissez le proverbe. Impossible à deviner pour quelqu’un qui ne l’a jamais entendu.' },
    { d: 'Le matin, je bois un bol de', o: [['café', 38], ['chocolat', 24], ['thé', 21], ['lait', 14]], m: 'Cette fois, rien n’est sûr. Vous avez senti plusieurs réponses, certaines plus probables que d’autres. C’est exactement ce que calcule la machine.' },
  ];
  const r = $('#jeu'); let i = 0;
  const montre = () => {
    const j = jeux[i], liste = el('div', { className: 'barres' }), suite = el('button', { className: 'btn', type: 'button', textContent: i < jeux.length - 1 ? 'Phrase suivante' : 'Rejouer', hidden: true }), mot = el('p', { className: 'note', role: 'status' });
    const trou = el('span', { className: 'trou', textContent: '…' });
    [...j.o].sort((a, b) => a[0].localeCompare(b[0])).forEach(([w, p]) => { const b = el('button', { type: 'button', textContent: w }); b.onclick = () => { trou.textContent = w; trou.classList.add('plein'); [...liste.children].forEach(x => { const q = j.o.find(y => y[0] === x.firstChild.textContent)[1]; x.style.setProperty('--p', q / 100); x.disabled = true; if (!$('span', x)) x.append(el('span', { textContent: (q < 2 ? 'moins de 2' : q) + '\u00a0%' })); }); mot.textContent = j.m; suite.hidden = false; son.joue('bulle'); }; liste.append(b); });
    suite.onclick = () => { i = (i + 1) % jeux.length; montre(); };
    r.replaceChildren(el('p', { className: 'phrase' }, j.d + ' ', trou), liste, mot, suite);
  };
  montre();
}
{ // The smallest machine: for each pair of words of the novel, what came next.
  const r = $('#livre'), texte = $('.ecrit', r), liste = $('.barres', r), audace = $('input', r), info = $('.vu', r), bouts = $$('[data-b]', r);
  let paires, seuls, mots = [], court = 0;
  const DEBUTS = [['Le', 'capitaine'], ['Au', 'fond'], ['La', 'mer'], ['Je', 'ne'], ['Un', 'poisson'], ['Le', 'Nautilus']]; let nd = 0;
  const ajoute = (m, k, v) => { let x = m.get(k); if (!x) m.set(k, x = new Map()); x.set(v, (x.get(v) || 0) + 1); };
  const choix = () => { const n = mots.length, a = mots[n - 2], b = mots[n - 1], p = paires.get(a + ' ' + b), s = p || seuls.get(b) || seuls.get('.'); const t = Math.max(.15, +audace.value / 50), l = [...s].sort((x, y) => y[1] - x[1]), m = l[0][1]; let z = 0; const q = l.map(([w, c]) => { const v = Math.pow(c / m, 1 / t); z += v; return [w, v, c]; }); q.forEach(x => x[1] /= z); return { l: q, deux: !!p, total: l.reduce((u, x) => u + x[1], 0) }; };
  const colle = (a, b) => /^[.,…)]$/.test(b) || /'$/.test(a) ? '' : /^[;:!?»]$/.test(b) || a === '«' ? '\u00a0' : ' ';
  const dessine = () => {
    texte.replaceChildren(); let p = ''; const n = mots.length;
    mots.forEach((m, i) => { if (i) texte.append(colle(p, m)); texte.append(i >= n - 2 ? el('mark', { textContent: m }) : m); p = m; });
    texte.scrollTop = 1e6;
    const { l, deux, total } = choix(), haut = l.slice(0, 5), reste = l.slice(5).reduce((u, x) => u + x[1], 0);
    liste.replaceChildren(...haut.map(([w, p, c]) => { const b = el('button', { type: 'button', textContent: w }, el('span', { textContent: (p * 100 < 1 ? '< 1' : Math.round(p * 100)) + '\u00a0%' })); b.style.setProperty('--p', p); b.onclick = () => { arrete(); pousse(w); son.joue('goutte'); }; return b; }));
    const nb = new Intl.NumberFormat('fr-FR');
    info.textContent = (deux ? `Le livre contient ${nb.format(total)} fois « ${mots[n - 2]} ${mots[n - 1]} »` : `Le livre ne contient jamais cette paire : la machine ne regarde plus que « ${mots[n - 1]} »`) + (l.length > 5 ? `, avec ${nb.format(l.length)} suites différentes. Les autres pèsent ${Math.round(reste * 100)} %.` : '.');
  };
  const pousse = w => { mots.push(w); if (mots.length > 90) mots = mots.slice(-90); dessine(); };
  const tire = () => { let u = Math.random(); const { l } = choix(); for (const [w, p] of l) if ((u -= p) <= 0) return w; return l[0][0]; };
  const arrete = () => { clearInterval(court); court = 0; bouts[1].textContent = 'Laisser écrire'; };
  const debut = () => { arrete(); mots = [...DEBUTS[nd++ % DEBUTS.length]]; dessine(); };
  bouts[0].onclick = () => { arrete(); pousse(tire()); son.joue('goutte'); };
  bouts[1].onclick = () => { if (court) return arrete(); bouts[1].textContent = 'Arrêter'; let n = 0; court = setInterval(() => { const w = tire(); pousse(w); if (++n > 60 || (n > 24 && /^[.!?]$/.test(w))) arrete(); }, calme ? 30 : 190); };
  bouts[2].onclick = debut; audace.oninput = () => paires && dessine();
  bientot(r, async () => {
    try {
      const rep = await fetch('../assets/data/verne.txt?v=1'); if (!rep.ok) throw new Error(`réponse ${rep.status}`);
      const t = (await rep.text()).match(/[A-Za-zÀ-ÿœŒ0-9]+(?:-[A-Za-zÀ-ÿœŒ0-9]+)*'?|[.,;:!?»«…]/g); paires = new Map(); seuls = new Map();
      for (let i = 1; i < t.length; i++) { ajoute(seuls, t[i - 1], t[i]); if (i > 1) ajoute(paires, t[i - 2] + ' ' + t[i - 1], t[i]); }
      bouts.forEach(b => b.disabled = false); debut();
    } catch (e) { info.textContent = `Le roman n’a pas pu être chargé (${e.message}). Rechargez la page pour relancer l’expérience.`; }
  });
}
