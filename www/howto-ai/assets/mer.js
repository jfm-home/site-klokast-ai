// Shared parts of all pages: the water, the sounds, the top bar, the question form.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mel = (a, b, t) => a + (b - a) * t;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const garde = { lire(k) { try { return localStorage.getItem('surface.' + k); } catch { return null; } }, ecrire(k, v) { try { localStorage.setItem('surface.' + k, v); } catch { } } };

// Call dessine(t, dt) about 40 times each second, only while `cible` is on the screen.
function anime(cible, dessine, ips = 40) {
  let vu = false, der = 0, id = 0;
  const tour = now => { id = vu && !document.hidden ? requestAnimationFrame(tour) : 0; if (now - der < 1000 / ips - 3) return; const dt = Math.min(.06, (now - der) / 1000); der = now; dessine(now / 1000, dt); };
  const part = () => { if (!id && vu && !document.hidden) { if (calme) dessine(20, 0); else id = requestAnimationFrame(tour); } };
  new IntersectionObserver(e => { vu = e.at(-1).isIntersecting; part(); }, { rootMargin: '80px' }).observe(cible);
  document.addEventListener('visibilitychange', part);
  return { redessine() { if (calme && vu) dessine(20, 0); } };
}
// Call f() one time, when `cible` comes near the screen.
function bientot(cible, f, marge = '600px') { const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: marge }); o.observe(cible); }
// Keep the pixels of a canvas equal to its size on the page. Returns an object with w, h and ctx.
function toile(c, apres, max = 2) {
  const o = { c, ctx: c.getContext('2d'), w: 0, h: 0 };
  const mesure = premier => { const r = Math.min(devicePixelRatio || 1, max), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; o.w = w; o.h = h; c.width = Math.round(w * r); c.height = Math.round(h * r); o.ctx.setTransform(r, 0, 0, r, 0, 0); if (premier !== true) apres?.(o); };
  new ResizeObserver(() => mesure()).observe(c); mesure(true); return o; // the observer calls `apres` for the first size too
}
const couleur = (nom, e = document.body) => getComputedStyle(e).getPropertyValue(nom).trim();

/* ---------- The water: one fragment shader, from the dawn to the trench ---------- */
const RAMPE = [[0, 0xa6dfdd], [.1, 0x9ad9da], [.22, 0x84cdd2], [.33, 0x2f8a9d], [.42, 0x0f4f63], [.55, 0x0b3c50], [.68, 0x082b3c], [.8, 0x061d2c], [.9, 0x03131f], [1, 0x01080f]];
const hex = h => `vec3(${[16, 8, 0].map(s => ((h >> s & 255) / 255).toFixed(4)).join()})`;
const FRAG = `precision highp float;uniform vec2 R,M;uniform float T,H,D,L,S;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 eau(float d){vec3 c=${hex(RAMPE[0][1])};${RAMPE.slice(1).map(([p, c], i) => `c=mix(c,${hex(c)},smoothstep(${RAMPE[i][0].toFixed(3)},${p.toFixed(3)},d));`).join('')}return c;}
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;float a=R.x/R.y;vec2 p=vec2((u.x-.5)*a,u.y);
float w=H+.010*sin(p.x*4.3+T*.7)+.006*sin(p.x*9.7-T*1.05)+.003*sin(p.x*21.+T*1.6);
float hz=H-.075;vec2 so=vec2((S-.5)*a,hz-.10);vec3 c=vec3(0.);float e=1.2/R.y;
if(u.y<hz){float k=clamp(u.y/max(hz,.01),0.,1.);c=mix(vec3(.55,.77,.85),vec3(.84,.91,.89),smoothstep(0.,.62,k));c=mix(c,vec3(1.,.87,.74),smoothstep(.45,1.,k));
 float nu=n(vec2(p.x*1.7+T*.012,u.y*9.))*.6+n(vec2(p.x*4.1-T*.02,u.y*23.))*.4;c=mix(c,vec3(1.,.95,.9),smoothstep(.5,.85,nu)*.55*smoothstep(.05,.5,k));
 float q=length(p-so);c=mix(c,vec3(1.,.93,.80),.85*exp(-q*4.5));c=mix(c,vec3(1.,.99,.95),smoothstep(.049,.045,q));}
vec3 ci=c;float bo=smoothstep(w-e,w+e,u.y);if(u.y>=hz&&bo<1.){float k=(u.y-hz)/max(w-hz,.001);c=mix(vec3(.60,.80,.81),vec3(.16,.47,.54),pow(k,.7));
 float v=n(vec2(p.x*mix(60.,16.,k)+T*.5,k*26.-T*1.2));c+=(v-.5)*.10;
 float gl=smoothstep(.66,.95,n(vec2(p.x*mix(90.,26.,k),k*34.+T*1.6)))*exp(-abs(p.x-so.x)*mix(11.,4.5,k));c+=vec3(1.,.8,.55)*gl*.95;ci=c;}
if(bo>0.){float y=max(0.,u.y-max(H,0.));float d=D+y*L;c=eau(clamp(d,0.,1.));
 vec2 o=vec2(so.x,min(H,0.)-.42);float an=atan(p.x-o.x,u.y-o.y),q=length(p-o);
 float r=n(vec2(an*13.+2.,T*.11))*n(vec2(an*31.-T*.05,T*.17+8.));r*=exp(-(q-.35)*1.15)*(1.-smoothstep(.12,.50,d));c+=vec3(.55,.66,.56)*r*mix(.62,.9,smoothstep(.05,.3,d));
 if(H>-.3){float b=exp(-(u.y-w)*26.);c+=vec3(.26,.24,.20)*b*(.25+.75*n(vec2(p.x*13.+T*.6,T*.8)));}
 for(int i=0;i<3;i++){float f=float(i);float z=9.+f*8.;vec2 g=p*z+vec2(T*(.10-.05*f)+M.x*(.9-.2*f),-T*(.12+.05*f)-D*z*6.+M.y*.5);vec2 ce=floor(g);float e=h(ce+f*17.);vec2 j=vec2(h(ce+3.1),h(ce+7.7))*.7+.15;
  float s=length(fract(g)-j);float pr=smoothstep(.42,1.,d);float ta=mix(.030,.045,pr)*(.5+e);float br=smoothstep(ta,0.,s)*step(.52,e);float sc=.5+.5*sin(T*(.5+e*1.6)+e*40.);
  c+=mix(vec3(.55,.68,.66)*.30,mix(vec3(.45,.95,.88),vec3(.55,.75,1.),h(ce+9.))*(.18+.95*pow(sc,3.)),pr)*br;
  c+=vec3(.20,.75,.70)*pr*step(.86,e)*exp(-s*9.)*.16*sc;}
 c*=1.-.28*smoothstep(.3,1.,d)*dot(u-.5,u-.5)*2.2;c=mix(ci,c,bo);}
c+=(h(gl_FragCoord.xy+fract(T))-.5)/170.;gl_FragColor=vec4(c,1);}`;
// etat: {H waterline from the top in heights, D depth 0..1, L change of depth over the height, S place of the sun 0..1}
function eau(c, etat, echelle = .62) {
  const g = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!g) { c.parentElement.classList.add('sans-eau'); c.remove(); return null; }
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); return x; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { c.remove(); return null; }
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const u = Object.fromEntries([...'RMTHDLS'].map(k => [k, g.getUniformLocation(p, k)])), m = [0, 0], but = [0, 0];
  addEventListener('pointermove', e => { but[0] = e.clientX / innerWidth - .5; but[1] = e.clientY / innerHeight - .5; }, { passive: true });
  const dessine = t => {
    const r = Math.min(devicePixelRatio || 1, 1.6) * echelle, w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r);
    if (!w || !h) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); }
    m[0] += (but[0] - m[0]) * .04; m[1] += (but[1] - m[1]) * .04;
    g.uniform2f(u.R, w, h); g.uniform2f(u.M, m[0], m[1]); g.uniform1f(u.T, t % 3600); g.uniform1f(u.H, etat.H); g.uniform1f(u.D, etat.D); g.uniform1f(u.L, etat.L); g.uniform1f(u.S, etat.S ?? .7); g.drawArrays(g.TRIANGLES, 0, 3);
  };
  return Object.assign(anime(c, dessine, 36), { dessine });
}

/* ---------- Sounds: made here, short, only when the reader wants them ---------- */
const son = (() => {
  let ac, sortie, salle, actif = garde.lire('son') === '1', attente = null;
  const pret = () => {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    sortie = ac.createGain(); sortie.gain.value = .5; sortie.connect(ac.destination);
    const n = ac.sampleRate * 4, b = ac.createBuffer(2, n, ac.sampleRate);
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * .35; d[i] = y * Math.pow(1 - i / n, 2.6); } }
    const c = ac.createConvolver(); c.buffer = b; salle = ac.createGain(); salle.gain.value = .5; salle.connect(c).connect(sortie);
  };
  const env = (g, t, monte, haut, tombe) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(haut, t + monte); g.gain.exponentialRampToValueAtTime(.0001, t + monte + tombe); };
  const note = (f, t, monte, haut, tombe, type = 'sine', f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + monte + tombe); env(g, t, monte, haut, tombe); o.connect(g); g.connect(sortie); g.connect(salle); o.start(t); o.stop(t + monte + tombe + .1); return o; };
  const souffle = (t, duree, f1, f2, haut) => {
    const n = ac.sampleRate * duree | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let y = 0; for (let i = 0; i < n; i++) { y = (y + (Math.random() * 2 - 1) * .06) / 1.02; d[i] = y * 3; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + duree * .4); f.frequency.exponentialRampToValueAtTime(f1, t + duree);
    env(g, t, duree * .42, haut, duree * .56); s.connect(f).connect(g); g.connect(sortie); g.connect(salle); s.start(t);
  };
  const SONS = {
    vague(t) { souffle(t, 5.5, 240, 1500, .4); souffle(t + 2.6, 5, 200, 900, .32); },
    bulle(t) { for (let i = 0; i < 4; i++) { const f = 320 + Math.random() * 420; note(f, t + i * .075 + Math.random() * .04, .012, .07, .11, 'sine', f * 1.9); } },
    goutte(t) { note(880 + Math.random() * 120, t, .006, .10, .22, 'sine', 1500); },
    cloche(t) { [[294, .16, 4.2], [588, .08, 3], [879, .05, 2.2], [1410, .018, 1.4]].forEach(([f, v, d]) => note(f, t, .02, v, d)); note(440.6, t + .5, .03, .07, 3.6); },
    sonar(t) { note(740, t, .015, .14, 1.5, 'sine', 725); note(740, t + 1.5, .03, .035, 1.5, 'sine', 725); },
    abysse(t) { [55, 82.6, 110.4].forEach((f, i) => note(f, t + i * .5, 2.4, .17 - i * .04, 4.6, 'sine')); note(165.2, t + .8, 2.6, .05, 4, 'sine'); note(220.5, t + 1.2, 2.6, .03, 3.6, 'sine'); souffle(t, 7, 90, 260, .45); },
    baleine(t) { const o = note(150, t, .7, .27, 2.6, 'triangle', 265), v = ac.createOscillator(), g = ac.createGain(); v.frequency.value = 4.3; g.gain.value = 6; v.connect(g).connect(o.frequency); v.start(t); v.stop(t + 3.6); note(250, t + 2.7, .5, .17, 2.4, 'triangle', 118); },
    remonte(t) { [220, 277.2, 329.6, 440, 554.4].forEach((f, i) => note(f, t + i * .34, .12, .085, 2.8)); souffle(t, 5, 200, 2200, .25); },
  };
  const joue = nom => {
    if (!actif || !SONS[nom]) return;
    pret(); if (ac.state === 'running') return SONS[nom](ac.currentTime + .03);
    attente = nom; ac.resume().then(() => { if (attente) { const n = attente; attente = null; SONS[n](ac.currentTime + .05); } });
  };
  // A browser starts sound only after a first gesture on the page.
  for (const g of ['pointerdown', 'keydown']) addEventListener(g, () => { if (actif && ac && ac.state !== 'running') ac.resume(); }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : actif && ac.resume(); });
  const regle = v => { actif = v; garde.ecrire('son', v ? '1' : '0'); $$('[data-son-bouton]').forEach(b => { b.setAttribute('aria-pressed', v); b.title = v ? 'Couper le son' : 'Mettre le son'; }); if (!v) { attente = null; ac?.suspend(); } };
  return { joue, regle, get actif() { return actif; } };
})();

/* ---------- Top bar, index, depth ---------- */
{
  const barre = $('.barre'), index = $('dialog.index'), prof = $('.barre .prof');
  $('[data-son-bouton]')?.addEventListener('click', () => { son.regle(!son.actif); son.joue('bulle'); });
  son.regle(son.actif);
  $('[data-index]')?.addEventListener('click', e => { if (!index?.showModal) return; e.preventDefault(); index.showModal(); son.joue('goutte'); });
  index?.addEventListener('click', e => { if (e.target === index || e.target.closest('[data-ferme]')) index.close(); });
  const [de, a] = (document.body.dataset.m || '').split(',').map(Number);
  const nb = new Intl.NumberFormat('fr-FR');
  const suit = () => {
    barre?.classList.toggle('posee', !document.body.dataset.libre && scrollY > innerHeight * .55);
    if (prof && !isNaN(de + a)) { const t = borne(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); const m = Math.round(mel(de, a, t * t)); prof.textContent = (m ? '−' : '') + nb.format(m) + '\u00a0m'; }
  };
  addEventListener('scroll', suit, { passive: true }); suit();
  // One sound for each strong moment of the text, one time for each visit.
  const entend = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { entend.unobserve(e.target); son.joue(e.target.dataset.son); } }), { threshold: .55 });
  $$('[data-son]').forEach(e => entend.observe(e));
  const o = $('.scene canvas.eau'); if (o) eau(o, { H: +(o.dataset.h ?? -1), D: +o.dataset.d, L: +(o.dataset.l ?? .1), S: +(o.dataset.s ?? .72) });
}

/* ---------- Questions. No file has the address /_question/…: the web server answers 404, and the
   VM of the site keeps the address (klokast-static, "Questions of the visitors"). ---------- */
$$('form.question').forEach(f => {
  const zone = $('textarea', f), etat = $('.etat', f), bouton = $('button', f);
  zone.addEventListener('input', () => { const reste = zone.maxLength - zone.value.length; etat.textContent = reste > 120 ? '' : reste ? `Encore ${reste} signes.` : 'C’est la longueur maximale. Envoyez la suite dans un second message.'; });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const texte = zone.value.trim(), code = encodeURIComponent(texte.replace(/[\u00a0\u202f]/g, ' ')).replace(/%20/g, '+');
    if (texte.length < 3) { etat.textContent = 'Écrivez d’abord votre question.'; zone.focus(); return; }
    if (code.length > 1300) { etat.textContent = 'Votre message est trop long pour un seul envoi. Raccourcissez-le, ou envoyez-le en deux fois.'; return; }
    bouton.disabled = true; etat.textContent = 'Envoi…';
    try {
      const r = await fetch(`/_question/${f.dataset.page}/${code}`, { cache: 'no-store', credentials: 'omit' });
      if (r.status !== 404 && !r.ok) throw new Error(`le serveur a répondu ${r.status}`);
      zone.value = ''; etat.textContent = 'Merci. Votre question est partie. Elle sera lue, et les réponses utiles à tous rejoindront ces pages.'; son.joue('goutte');
    } catch (x) { etat.textContent = `Votre question n’est pas partie (${x.message}). Votre texte est toujours là : vous pouvez le copier.`; }
    bouton.disabled = false;
  });
});
