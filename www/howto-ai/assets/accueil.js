// The opening page: the scroll is the dive. One water canvas stays behind all the page.
{
  const S = $$('.station'), barre = $('.barre'), prof = $('.barre .prof'), jauge = $('.jauge'), liens = $$('.jauge a'), ciel = $('.ciel'), etat = { H: .67, D: 0, L: .1, S: .78 }, nb = new Intl.NumberFormat('fr-FR'); let R = [], M = [], zone = '';
  const entre = (T, y) => { if (y <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (y <= T[i][0]) return mel(T[i - 1][1], T[i][1], (y - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T.at(-1)[1]; };
  const surface = () => ciel.offsetHeight * parseFloat(getComputedStyle(ciel).getPropertyValue('--h'));
  const mesure = () => { const s = surface(), t = e => e.getBoundingClientRect().top + scrollY, seuil = $('.seuil'); R = [[s, 0]]; M = [[s, 0]]; S.forEach(e => { const y = t(e), h = e.offsetHeight; R.push([y + h * .1, +e.dataset.d - .02], [y + h * .95, +e.dataset.d + .02]); M.push([y + h * .5, +e.dataset.m]); if (e.id === 'p3') R.push([t(seuil) + seuil.offsetHeight * .40, .42]); }); suit(); };
  const suit = () => {
    const y = scrollY, h = innerHeight, H = (surface() - y) / h, haut = y + Math.max(0, H) * h, a = entre(R, haut), b = entre(R, y + h); etat.H = Math.max(-1, H); etat.D = a; etat.L = Math.max(.015, b - a) / Math.max(.15, 1 - Math.max(0, H));
    const m = Math.round(entre(M, y + h * .5)), p = nb.format(m > 300 ? Math.round(m / 10) * 10 : m); prof.textContent = (m ? '−' : '') + p + '\u00a0m';
    const c = entre(R, y + 30), z = c < .28 ? '1' : '5'; if (z !== zone) { zone = z; barre.dataset.z = jauge.dataset.z = z; } jauge.classList.toggle('la', y > h * .9 && y < document.documentElement.scrollHeight - h * 2.1);
    jauge.style.color = 'var(--encre)'; let k = -1; S.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.top < h * .6 && r.bottom > h * .4) k = i; }); liens.forEach((l, i) => i === k ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  };
  mesure(); addEventListener('scroll', suit, { passive: true }); addEventListener('resize', mesure); addEventListener('load', mesure); document.fonts.ready.then(mesure); new ResizeObserver(mesure).observe($('main'));
  const A = eau($('.mer'), etat, .55); if (calme) addEventListener('scroll', () => A?.dessine(20), { passive: true });
  $$('[data-plonge]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); son.regle(b.dataset.plonge === '1'); son.joue('vague'); const y = $('#depart').getBoundingClientRect().top + scrollY; scrollTo({ top: y - innerHeight * .02, behavior: calme ? 'auto' : 'smooth' }); }));
  // A quiet drop at each new station.
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); son.joue({ p4: 'sonar', p7: 'baleine', p9: 'sonar' }[e.target.id] || 'bulle'); } }), { threshold: .5 }); S.forEach(s => o.observe(s));
}
