// Chapter 4: who looks at whom. The weights are drawn by hand for the explanation; the page says it.
{
  // For each sentence: the words, and for some words the words that they look at, with a weight.
  const P = {
    grand: { t: 'Le trophée n’entre pas dans le sac parce qu’ il est trop grand', r: { il: { trophée: .62, grand: .20, entre: .08, sac: .05 }, grand: { trophée: .48, trop: .22, il: .16, sac: .08 }, entre: { trophée: .40, sac: .34, pas: .18 }, trophée: { grand: .30, entre: .26, Le: .14 }, sac: { dans: .34, entre: .30, le: .16 } }, d: 'il', m: '« Il » regarde surtout le trophée : c’est lui qui est trop grand.' },
    petit: { t: 'Le trophée n’entre pas dans le sac parce qu’ il est trop petit', r: { il: { sac: .61, petit: .21, entre: .09, trophée: .05 }, petit: { sac: .49, trop: .22, il: .15, dans: .08 }, entre: { trophée: .38, sac: .36, pas: .18 }, trophée: { entre: .36, Le: .16, sac: .14 }, sac: { dans: .30, petit: .30, entre: .18 } }, d: 'il', m: 'Un seul mot a changé, et « il » s’est retourné vers le sac.' },
    mur: { t: 'Un avocat bien mûr attend dans le panier du marché', r: { avocat: { mûr: .52, panier: .24, marché: .16 }, mûr: { avocat: .66, bien: .20 }, attend: { avocat: .46, panier: .26 }, panier: { marché: .40, avocat: .26, dans: .16 } }, d: 'avocat', m: '« Mûr », « panier », « marché » : cet avocat est un fruit.' },
    proces: { t: 'Un avocat bien préparé attend devant la porte du tribunal', r: { avocat: { tribunal: .50, préparé: .28, porte: .09 }, préparé: { avocat: .64, bien: .20 }, attend: { avocat: .48, porte: .24, devant: .14 }, tribunal: { porte: .34, avocat: .32, du: .12 } }, d: 'avocat', m: '« Tribunal », « préparé » : cet avocat plaide.' },
  };
  const r = $('#regards'), ligne = $('.ligne', r), info = $('.vu', r), svg = $('svg', r); let cle = 'grand', sel = 0;
  const arcs = () => {
    const S = [...ligne.children], R = r.getBoundingClientRect(), q = P[cle], src = S[sel], mot = src.textContent, poids = q.r[mot] || {}; svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`); svg.replaceChildren();
    S.forEach((s, i) => { const p = i === sel ? 0 : poids[s.textContent] || 0; s.style.setProperty('--p', p); s.classList.toggle('choisi', i === sel); s.setAttribute('aria-pressed', i === sel);
      if (!p) return; const a = src.getBoundingClientRect(), b = s.getBoundingClientRect(), x1 = a.left + a.width / 2 - R.left, y1 = a.top - R.top + 4, x2 = b.left + b.width / 2 - R.left, y2 = b.top - R.top + 4, h = Math.min(150, 34 + Math.abs(x2 - x1) * .28), ym = Math.max(6, Math.min(y1, y2) - h), e = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      e.setAttribute('d', `M${x1} ${y1}C${x1} ${ym} ${x2} ${ym} ${x2} ${y2}`); e.setAttribute('stroke-width', (1.5 + p * 13).toFixed(1)); e.style.opacity = .35 + p; const l = 1400; e.style.strokeDasharray = l; if (!calme) e.animate([{ strokeDashoffset: l }, { strokeDashoffset: 0 }], { duration: 900, easing: 'ease-out' }); svg.append(e); });
    const top = Object.entries(poids).sort((a, b) => b[1] - a[1]); info.textContent = mot === q.d ? q.m : top.length ? `« ${mot} » regarde surtout « ${top[0][0]} »${top[1] ? `, puis « ${top[1][0]} »` : ''}.` : `« ${mot} » a peu à demander : il regarde un peu partout, sans insister.`;
  };
  const pose = k => { cle = k; const m = P[k].t.split(' '); ligne.replaceChildren(...m.map((w, i) => { const b = el('button', { type: 'button', textContent: w }); b.onclick = () => { sel = i; arcs(); son.joue('goutte'); }; return b; })); sel = m.indexOf(P[k].d); $$('[data-p]', r.parentElement).forEach(b => b.setAttribute('aria-pressed', b.dataset.p === k)); arcs(); };
  $$('[data-p]').forEach(b => b.onclick = () => { pose(b.dataset.p); son.joue('bulle'); });
  document.fonts.ready.then(() => pose('grand')); new ResizeObserver(() => ligne.children.length && arcs()).observe(r);
}
{ // What « il » becomes from layer to layer (written by hand, as the page says).
  const E = [['À l’entrée', 'il', 'Deux lettres. Aucun sens particulier.'], ['Premières couches', 'un pronom, masculin, singulier', 'La grammaire d’abord : il remplace un nom masculin.'], ['Couches du milieu', 'le trophée', 'Parmi les noms possibles, « trophée » s’accorde avec « trop grand ».'], ['Dernières couches', 'le trophée, trop volumineux pour qu’on le range', 'Le mot porte maintenant toute la situation. La machine peut deviner la suite.']];
  const r = $('#couches'), c = $('input', r), t = $('.niveau', r), m = $('.sens', r), n = $('.note', r), f = () => { const e = E[+c.value]; t.textContent = e[0]; m.textContent = e[1]; n.textContent = e[2]; m.style.setProperty('--n', c.value); }; c.oninput = () => { f(); son.joue('goutte'); }; f();
}
