// The animals and the vessels. Each function draws in the box w × h of a 2D canvas, at the time t (s).
const faune = (() => {
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  const grad = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
  const halo = (c, x, y, r, s, e = s.slice(0, 7) + '00') => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, s); g.addColorStop(1, e); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  // Centre a drawing made in a box of bw × bh units.
  const cadre = (c, w, h, bw, bh, f, ax = .5, ay = .5) => { const s = Math.min(w / bw, h / bh); c.save(); c.translate((w - bw * s) * ax, (h - bh * s) * ay); c.scale(s, s); f(s); c.restore(); };
  // A smooth closed or open line through points.
  const lisse = (c, p, ferme) => { const n = p.length; c.beginPath(); if (ferme) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } c.closePath(); } else { c.moveTo(...p[0]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(...p[n - 1]); } };
  // A tapered body around a spine: pts [[x,y]], width(u) for u in 0..1.
  const fuseau = (pts, large) => { const g = [], d = [], n = pts.length; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, e = large(i / (n - 1)); g.push([pts[i][0] + nx * e, pts[i][1] + ny * e]); d.unshift([pts[i][0] - nx * e, pts[i][1] - ny * e]); } return g.concat(d); };

  function voilier(c, w, h, t) {
    cadre(c, w, h, 300, 330, () => {
      c.translate(150, 292 + sin(t * .9) * 3); c.rotate(sin(t * .7) * .028 - .035);
      c.strokeStyle = '#12303b'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(8, 0); c.lineTo(8, -272); c.stroke();
      c.lineWidth = 1; c.beginPath(); c.moveTo(8, -270); c.lineTo(118, -12); c.moveTo(8, -270); c.lineTo(-112, -14); c.stroke();
      const g = 8 + sin(t * 1.1) * 3;
      c.fillStyle = grad(c, -110, 0, 10, 0, '#f4e6d2', '#fffaf0', '#e9d6bd'); c.beginPath(); c.moveTo(3, -262); c.bezierCurveTo(-18 - g, -180, -60 - g, -80, -104, -30); c.quadraticCurveTo(-50, -18, 3, -26); c.closePath(); c.fill();
      c.strokeStyle = '#c9b193'; c.lineWidth = 1; for (const k of [.28, .5, .72]) { c.beginPath(); c.moveTo(3, mel(-262, -26, k)); c.quadraticCurveTo(-30 * k - 10, mel(-250, -26, k) + 8, -107 * k * .96, mel(-262, -28, k) - 2); c.stroke(); }
      c.fillStyle = grad(c, 10, 0, 112, 0, '#e8562a', '#ff8a5c'); c.beginPath(); c.moveTo(13, -250); c.bezierCurveTo(28 + g, -170, 66 + g, -80, 110, -24); c.quadraticCurveTo(58, -14, 13, -34); c.closePath(); c.fill();
      c.fillStyle = grad(c, 0, -12, 0, 30, '#173c49', '#0b2530'); c.beginPath(); c.moveTo(-122, -14); c.quadraticCurveTo(0, -3, 132, -20); c.bezierCurveTo(112, 14, 84, 30, 40, 32); c.lineTo(-72, 32); c.quadraticCurveTo(-112, 24, -122, -14); c.fill();
      c.strokeStyle = '#f4e6d2'; c.lineWidth = 3; c.beginPath(); c.moveTo(-119, -5); c.quadraticCurveTo(0, 7, 126, -11); c.stroke();
      c.fillStyle = '#12303b'; c.beginPath(); c.arc(-62, -24, 6, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-71, -8); c.quadraticCurveTo(-62, -30, -52, -8); c.fill();
    }, .5, 1);
  }

  function bouteille(c, w, h, t) {
    cadre(c, w, h, 420, 260, () => {
      c.translate(210, 140 + sin(t * .8) * 8); c.rotate(-.42 + sin(t * .55) * .07);
      const corps = () => { c.beginPath(); c.moveTo(-150, -44); c.lineTo(50, -46); c.bezierCurveTo(84, -44, 92, -18, 122, -17); c.lineTo(158, -17); c.lineTo(158, 17); c.lineTo(122, 17); c.bezierCurveTo(92, 18, 84, 44, 50, 46); c.lineTo(-150, 44); c.bezierCurveTo(-170, 40, -170, -40, -150, -44); c.closePath(); };
      corps(); c.fillStyle = grad(c, 0, -46, 0, 46, '#d5f4e9cc', '#7cc3b866', '#2e8b8f99'); c.fill();
      c.save(); c.translate(-38, 2); c.rotate(.05);
      c.fillStyle = grad(c, 0, -30, 0, 30, '#fffaf0', '#f0dfc4', '#d9c19c'); c.beginPath(); c.roundRect(-84, -27, 168, 54, 12); c.fill();
      c.strokeStyle = '#8a7350'; c.lineWidth = 2.2; c.lineCap = 'round'; for (let l = 0; l < 4; l++) { c.beginPath(); const y = -15 + l * 10, x1 = [60, 66, 52, 8][l]; for (let x = -68; x <= x1; x += 3) { const v = y + sin(x * .9 + l * 7) * 1.9 * (sin(x * .23 + l * 3) > -.72 ? 1 : 0); x === -68 ? c.moveTo(x, v) : sin(x * .23 + l * 3) > -.72 ? c.lineTo(x, v) : c.moveTo(x, v); } c.stroke(); }
      c.fillStyle = '#e8562a'; c.beginPath(); c.roundRect(40, -29, 11, 58, 3); c.fill(); c.restore();
      c.fillStyle = grad(c, 0, -14, 0, 14, '#cf9a63', '#8d5f35'); c.beginPath(); c.roundRect(138, -14, 42, 28, 5); c.fill();
      corps(); c.strokeStyle = '#ffffffb0'; c.lineWidth = 2.4; c.stroke();
      c.strokeStyle = '#ffffffd0'; c.lineWidth = 6; c.beginPath(); c.moveTo(-138, -31); c.lineTo(30, -33); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(126, -10); c.lineTo(136, -10); c.stroke();
    });
  }

  // A shoal. banc.cree(n) keeps its state; cibles = [[x,y]…] in pixels, or null to swim in a ring.
  const banc = {
    cree(n) { return Array.from({ length: n }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, a: 0, k: i / n, r: Math.random(), neuf: true })); },
    dessine(c, w, h, t, dt, F, { cibles = null, pointe = null, taille = 11, teintes = ['#0f4f63', '#2f8a9d', '#e8562a'] } = {}) {
      for (const f of F) {
        if (f.neuf) { f.x *= w; f.y *= h; f.neuf = false; }
        let tx, ty, raide = 2.6;
        if (cibles?.length) { const q = cibles[Math.floor(f.k * cibles.length)]; tx = q[0] + sin(t * 1.3 + f.r * 30) * 2.2; ty = q[1] + cos(t * 1.1 + f.r * 50) * 1.4; raide = 8; }
        else { const a = f.k * TAU + t * (.34 + .1 * f.r), e = .55 + .45 * f.r; tx = w / 2 + cos(a) * w * .38 * e + sin(t * .4 + f.r * 9) * 14; ty = h / 2 + sin(a) * h * .34 * e + cos(a * 2 + t * .5) * h * .06; }
        let ax = (tx - f.x) * raide, ay = (ty - f.y) * raide; const m = Math.hypot(ax, ay), M = cibles ? 700 : 420; if (m > M) { ax *= M / m; ay *= M / m; }
        if (pointe) { const dx = f.x - pointe[0], dy = f.y - pointe[1], d = Math.hypot(dx, dy), R = 105; if (d < R) { const q = (1 - d / R) * 4200 / (d + 8); ax += dx * q; ay += dy * q; } }
        const fr = Math.exp((cibles ? -4.6 : -3.1) * dt); f.vx = f.vx * fr + ax * dt; f.vy = f.vy * fr + ay * dt; f.x += f.vx * dt; f.y += f.vy * dt;
        const v = Math.hypot(f.vx, f.vy), but = v > (cibles ? 24 : 9) ? Math.atan2(f.vy, f.vx) : cibles ? 0 : f.a; f.a += Math.atan2(sin(but - f.a), cos(but - f.a)) * Math.min(1, dt * (v > 9 ? 9 : 2.5));
        const s = taille * (.72 + .6 * f.r), q = sin(t * (7 + f.r * 5) + f.r * 40) * .32;
        c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.scale(s / 10, s / 10 * (cos(f.a) < 0 ? -1 : 1) * (cibles ? 1.25 : 1));
        c.fillStyle = teintes[f.r > .93 ? 2 : f.r > .5 ? 1 : 0]; c.beginPath(); c.moveTo(11, 0); c.quadraticCurveTo(3, -5.4, -7, -.9); c.lineTo(-13, -4.6 + q * 7); c.lineTo(-11, q * 6); c.lineTo(-13, 4.6 + q * 7); c.lineTo(-7, .9); c.quadraticCurveTo(3, 5, 11, 0); c.fill();
        c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(2, 1.5, 6, 1.1, 0, 0, TAU); c.fill(); c.restore();
      }
    },
    // The points of a word, for the shoal.
    mot(texte, w, h, n, police) {
      const k = document.createElement('canvas'), W = k.width = Math.round(w), H = k.height = Math.round(h), x = k.getContext('2d', { willReadFrequently: true });
      let s = h * .9; x.font = police(s); s *= Math.min(1, w * .94 / x.measureText(texte).width); x.font = police(s); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(texte, W / 2, H / 2);
      const d = x.getImageData(0, 0, W, H).data, p = []; for (let y = 0; y < H; y += 2) for (let i = 0; i < W; i += 2) if (d[(y * W + i) * 4 + 3] > 120) p.push([i, y]);
      for (let i = p.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; }
      // Farthest-point choice in small groups gives an even spacing.
      const o = []; for (let i = 0; i < n && p.length; i++) { let b = null, bd = -1; for (let e = 0; e < 14; e++) { const q = p[Math.random() * p.length | 0]; let m = 1e9; for (const r of o) { const z = (q[0] - r[0]) ** 2 + (q[1] - r[1]) ** 2; if (z < m) m = z; } if (m > bd) { bd = m; b = q; } } o.push(b); }
      return o.sort((a, b) => a[0] - b[0]);
    },
  };

  function meduse(c, w, h, t) {
    cadre(c, w, h, 340, 520, () => {
      c.translate(170, 130 + sin(t * .5) * 12); c.rotate(sin(t * .33) * .07);
      const p = (sin(t * 1.5) + 1) / 2, L = 112 - p * 17, H = 96 + p * 13;
      halo(c, 0, 0, 118, '#ffffff44');
      c.lineCap = 'round';
      for (let i = 0; i < 18; i++) { const u = i / 17 * 2 - 1, n = 26, x0 = u * L * .9, lg = 210 + 90 * sin(i * 2.4) ** 2; c.beginPath(); for (let j = 0; j <= n; j++) { const v = j / n, x = x0 * (1 - v * .35) + sin(t * 1.25 - v * 5 + i * .8) * 17 * v, y = 12 + v * lg; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = i % 3 ? '#ffffff6e' : '#e8562a8c'; c.lineWidth = i % 3 ? 1.5 : 2.2; c.stroke(); }
      for (let i = 0; i < 5; i++) { const u = (i - 2) / 2, pts = []; for (let j = 0; j <= 14; j++) { const v = j / 14; pts.push([u * 34 * (1 - v * .2) + sin(t * 1.1 - v * 4.4 + i) * 20 * v, 4 + v * (150 + 20 * sin(i * 3))]); } lisse(c, fuseau(pts, v => (9 + 3 * sin(v * 24 + t * 2 + i)) * (1 - v) + .6), true); c.fillStyle = '#fff3ea78'; c.fill(); }
      const dome = (l, hh, y) => { c.beginPath(); c.moveTo(-l, y); c.bezierCurveTo(-l * 1.06, -hh * .78 + y, -l * .6, -hh + y, 0, -hh + y); c.bezierCurveTo(l * .6, -hh + y, l * 1.06, -hh * .78 + y, l, y); };
      dome(L, H, 10); for (let i = 7; i >= 0; i--) { const x = mel(-L, L, i / 8), x2 = mel(-L, L, (i + 1) / 8); c.quadraticCurveTo((x + x2) / 2, 24 + 4 * sin(t * 1.5 + i), x, 10); } c.closePath();
      c.fillStyle = grad(c, 0, -H, 0, 24, '#fffaf4ee', '#ffd9c4b8', '#f49a7588'); c.fill(); c.strokeStyle = '#ffffffc8'; c.lineWidth = 2; c.stroke();
      dome(L * .6, H * .62, 0); c.fillStyle = '#e8562a50'; c.fill();
      c.strokeStyle = '#ffffff60'; c.lineWidth = 1.6; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 6, -H + 14); c.quadraticCurveTo(i * L * .24, -H * .55, i * L * .285, 6); c.stroke(); }
      c.strokeStyle = '#ffffffb0'; c.lineWidth = 6; c.beginPath(); c.arc(-L * .22, -H * .28, L * .52, 3.5, 4.4); c.stroke();
    });
  }

  function raie(c, w, h, t) {
    cadre(c, w, h, 560, 420, () => {
      c.translate(280 + sin(t * .3) * 10, 200 + sin(t * .55) * 10); c.rotate(-.30 + sin(t * .37) * .05);
      const f = sin(t * 1.15), aile = s => { const y = f * 46, x = 236 - Math.abs(f) * 16; c.bezierCurveTo(s * 84, -74, s * (x - 62), -52 + y * .5, s * x, -2 + y); c.bezierCurveTo(s * (x - 66), 14 + y * .5, s * 96, 46 + y * .1, s * 34, 92); };
      // tail
      c.strokeStyle = '#1f5f70'; c.lineCap = 'round'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 86); c.bezierCurveTo(6 + f * 8, 130, -10 - f * 10, 170, 6 + sin(t * .9) * 22, 226); c.stroke();
      c.beginPath(); c.moveTo(0, -84); c.quadraticCurveTo(22, -84, 34, -74); aile(1); c.quadraticCurveTo(0, 112, -34, 92);
      { const y = f * 46, x = 236 - Math.abs(f) * 16; c.bezierCurveTo(-96, 46 + y * .1, -(x - 66), 14 + y * .5, -x, -2 + y); c.bezierCurveTo(-(x - 62), -52 + y * .5, -84, -74, -34, -74); } c.quadraticCurveTo(-22, -84, 0, -84); c.closePath();
      c.fillStyle = grad(c, 0, -90, 0, 110, '#6fc0ca', '#2f7c8d', '#174d5e'); c.fill();
      c.save(); c.clip(); c.fillStyle = '#9fdcdc38'; c.beginPath(); c.ellipse(0, -88, 210, 34, 0, 0, TAU); c.fill();
      for (const s of [-1, 1]) { c.fillStyle = '#eaf5f3c8'; c.beginPath(); c.moveTo(s * 20, -46); c.bezierCurveTo(s * 66, -52, s * 104, -34, s * 122, -12); c.bezierCurveTo(s * 86, -16, s * 52, -12, s * 24, -14); c.closePath(); c.fill(); } c.restore();
      for (const s of [-1, 1]) { c.fillStyle = '#2f7c8d'; c.beginPath(); c.moveTo(s * 20, -80); c.bezierCurveTo(s * 22, -112, s * 30, -124, s * 24, -138); c.bezierCurveTo(s * 50, -124, s * 48, -94, s * 42, -72); c.closePath(); c.fill(); c.fillStyle = '#eaf5f3'; c.beginPath(); c.arc(s * 40, -68, 3.6, 0, TAU); c.fill(); }
    });
  }

  function poulpe(c, w, h, t, actif = -1) {
    cadre(c, w, h, 560, 520, () => {
      c.translate(280, 190 + sin(t * .6) * 8);
      const bras = k => {
        const s = k < 4 ? -1 : 1, i = k % 4, N = 30; let a = Math.PI / 2 + s * (.18 + i * .40), x = s * (10 + i * 15), y = 52 - i * 8; const p = [[x, y]], pas = 9.6 + (i === 1 ? 1.6 : 0);
        for (let j = 1; j <= N; j++) { const u = j / N; a += s * (-.034 + .02 * i) + sin(t * .9 - j * .22 + k * 1.7) * (.035 + .075 * u) + s * .135 * Math.max(0, u - .62) * (i % 2 ? 2.1 : -2.3); x += cos(a) * pas; y += sin(a) * pas; p.push([x, y]); } return p;
      };
      for (const k of [3, 7, 0, 4, 2, 6, 1, 5]) {
        const p = bras(k), fonce = k % 4 === 3 || k % 4 === 0; lisse(c, fuseau(p, u => 18 * Math.pow(1 - u, .85) + 1.2), true);
        c.fillStyle = grad(c, 0, 30, 0, 300, fonce ? '#a83c1f' : '#d9532c', fonce ? '#6d2517' : '#a13a20'); c.fill();
        for (let j = 3; j < 27; j += 1) { const r = 4.6 * (1 - j / 30) + .5, s = k < 4 ? 1 : -1, q = p[j], z = p[j + 1], l = Math.hypot(z[0] - q[0], z[1] - q[1]), nx = -(z[1] - q[1]) / l, ny = (z[0] - q[0]) / l, e = 10 * Math.pow(1 - j / 30, .85); c.fillStyle = '#ffd2bb'; c.globalAlpha = .75; c.beginPath(); c.arc(q[0] + nx * e * s, q[1] + ny * e * s, r, 0, TAU); c.fill(); c.globalAlpha = 1; }
        // signals that run in the arms
        for (let m = 0; m < 2; m++) { const u = (t * .33 + k * .137 + m * .5) % 1, q = p[Math.floor(u * 29)]; halo(c, q[0], q[1], 15 * (1 - u * .4), '#93f0e0cc'); c.fillStyle = '#eafffa'; c.beginPath(); c.arc(q[0], q[1], 2.8, 0, TAU); c.fill(); }
      }
      const r = sin(t * 1.1) * 3; c.beginPath(); c.moveTo(-40, 62); c.bezierCurveTo(-62, 34, -56, -4, -58, -36); c.bezierCurveTo(-96 - r, -96, -66, -172 - r, 4, -174 - r); c.bezierCurveTo(74, -172 - r, 98 + r, -96, 58, -36); c.bezierCurveTo(56, -4, 62, 34, 40, 62); c.quadraticCurveTo(0, 88, -40, 62); c.closePath();
      c.fillStyle = grad(c, -60, -170, 50, 70, '#ff9568', '#e05a30', '#a83c1f'); c.fill();
      c.save(); c.clip(); c.fillStyle = '#ffc7ab4d'; c.beginPath(); c.ellipse(-26, -118, 42, 52, .4, 0, TAU); c.fill(); c.fillStyle = '#8c301a66'; [[30, -130, 9], [46, -96, 6], [14, -96, 5], [34, -62, 7], [-38, -62, 5], [6, -142, 5]].forEach(([x, y, q]) => { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); }); c.restore();
      for (const s of [-1, 1]) { c.fillStyle = '#c2482a'; c.beginPath(); c.ellipse(s * 42, -4, 25, 22, 0, 0, TAU); c.fill(); c.fillStyle = '#fff4e6'; c.beginPath(); c.ellipse(s * 43, -3, 16, 13, 0, 0, TAU); c.fill(); c.fillStyle = '#0b2b36'; c.beginPath(); c.roundRect(s * 43 - 11 + sin(t * .4) * 2, -6.5, 22, 7.5, 3.6); c.fill(); }
    });
  }

  // The sea floor as lines, and a probe that goes down to the lowest place.
  const fondMarin = (x, y) => .62 * sin(x * 2.1 + .6) * cos(y * 1.7 - .4) + .34 * sin(x * 4.3 - y * 2.6) - 1.05 * Math.exp(-((x - .55) ** 2 + (y - .3) ** 2) * 2.3) + .12 * sin(x * 9 + y * 6);
  const sonde = { x: 1.1, y: -.7, vx: 0, vy: 0, trace: [], repos: 0 };
  function relief(c, w, h, t, dt = .03) {
    const N = 34, M = 90, px = (x, y) => w / 2 + x * w * .30 * (1 + (y + 1.3) * .22), py = (x, y, z) => h * .34 + (y + 1.3) / 2.6 * h * .52 - z * h * .125 * (1 + (y + 1.3) * .2);
    for (let k = 0; k < 2; k++) { const e = .01, gx = (fondMarin(sonde.x + e, sonde.y) - fondMarin(sonde.x - e, sonde.y)) / 2 / e, gy = (fondMarin(sonde.x, sonde.y + e) - fondMarin(sonde.x, sonde.y - e)) / 2 / e, q = Math.min(dt, .05) / 2; sonde.vx = (sonde.vx - gx * q * .9) * Math.exp(-q * 1.5); sonde.vy = (sonde.vy - gy * q * .9) * Math.exp(-q * 1.5); sonde.x += sonde.vx * q * 1.5; sonde.y += sonde.vy * q * 1.5; }
    sonde.trace.push([sonde.x, sonde.y]); if (sonde.trace.length > 260) sonde.trace.shift();
    if (Math.hypot(sonde.vx, sonde.vy) < .03) sonde.repos += dt; else sonde.repos = 0;
    if (sonde.repos > 3.5 || Math.abs(sonde.x) > 1.75 || Math.abs(sonde.y) > 1.35) { const a = (Math.random() - .5) * 2.6; Object.assign(sonde, { x: .1 + cos(a), y: sin(a) * .95, vx: 0, vy: 0, trace: [], repos: 0 }); }
    const ys = (sonde.y + 1.3) / 2.6 * N;
    for (let j = 0; j <= N; j++) {
      const y = j / N * 2.6 - 1.3; c.beginPath(); for (let i = 0; i <= M; i++) { const x = i / M * 3.5 - 1.75, X = px(x, y), Y = py(x, y, fondMarin(x, y)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
      const u = j / N; c.strokeStyle = `rgba(147,240,224,${.34 + .6 * u})`; c.lineWidth = 1 + u * 1.1; c.stroke(); c.lineTo(px(1.75, y), h + 9); c.lineTo(px(-1.75, y), h + 9); c.closePath(); c.fillStyle = `rgba(6,32,46,${.62 + .2 * u})`; c.fill();
      if (ys >= j && ys < j + 1) {
        c.strokeStyle = '#ff9a70'; c.lineWidth = 2.2; c.beginPath(); sonde.trace.forEach((p, i) => { const X = px(...p), Y = py(...p, fondMarin(...p)) - 7; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke();
        const X = px(sonde.x, sonde.y), Y = py(sonde.x, sonde.y, fondMarin(sonde.x, sonde.y)) - 9; c.strokeStyle = '#ffffff50'; c.lineWidth = 1; c.beginPath(); c.moveTo(X, Y); c.lineTo(X, 0); c.stroke(); halo(c, X, Y, 46, '#ff9a7099'); c.fillStyle = '#fff1e8'; c.beginPath(); c.arc(X, Y, 7, 0, TAU); c.fill();
      }
    }
  }

  function cachalot(c, w, h, t) {
    cadre(c, w, h, 1000, 420, () => {
      c.translate(0, 205 + sin(t * .4) * 10); const N = 40, k = u => sin(t * .9 - u * 2.6) * 46 * u * u * u - 14 * u * u, pts = []; for (let i = 0; i <= N; i++) { const u = i / N; pts.push([40 + u * 800, k(u)]); }
      const haut = u => u < .03 ? 62 + 400 * u : u < .34 ? 76 + 8 * sin(u / .34 * 3.1) : 82 * Math.pow(1 - (u - .34) / .66, .88) + 13 * Math.exp(-(((u - .66) / .035) ** 2)) + 7, bas = u => u < .3 ? 40 + 42 * Math.pow(u / .3, .7) : 82 * Math.pow(1 - (u - .3) / .7, .92) + 7;
      // flukes
      const e = pts[N], a = Math.atan2(k(1) - k(.93), 56) + cos(t * .9 - 2.9) * .25; c.save(); c.translate(e[0] - 8, e[1]); c.rotate(a); c.fillStyle = grad(c, 0, -60, 0, 60, '#7aa3ae', '#2a5263', '#173a4a'); c.beginPath(); c.moveTo(0, -9); c.bezierCurveTo(40, -22, 76, -56, 132, -66); c.bezierCurveTo(118, -36, 104, -14, 92, 0); c.bezierCurveTo(110, 10, 128, 26, 138, 48); c.bezierCurveTo(88, 42, 40, 20, 0, 9); c.closePath(); c.fill(); c.restore();
      const p = pts.map((q, i) => [q[0], q[1] - haut(i / N)]).concat(pts.map((q, i) => [q[0], q[1] + bas(i / N)]).reverse());
      // lower jaw
      c.fillStyle = '#8fb4bb'; c.beginPath(); c.moveTo(88, 46); c.bezierCurveTo(120, 62, 190, 76, 268, 72); c.lineTo(262, 50); c.bezierCurveTo(190, 54, 130, 46, 88, 46); c.fill();
      lisse(c, p, true); c.fillStyle = grad(c, 0, -90, 0, 90, '#86b0ba', '#47727f', '#24495a', '#163544'); c.fill();
      c.save(); c.clip();
      c.strokeStyle = '#0e2a3870'; c.lineWidth = 2.4; for (let i = 0; i < 15; i++) { const x = 400 + i * 30, y = k((x - 40) / 800); c.beginPath(); c.moveTo(x, y - 34 + 9 * sin(i * 2.2)); c.quadraticCurveTo(x + 16, y - 4, x + 4, y + 30 - 8 * sin(i)); c.stroke(); }
      c.strokeStyle = '#d5ecec66'; c.lineWidth = 2; [[70, -30, 44, 20], [96, 4, 52, -14], [130, -48, 30, 24], [176, 10, 40, 16]].forEach(([x, y, dx, dy]) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * .6, y, x + dx, y + dy); c.stroke(); }); c.restore();
      c.strokeStyle = '#0e2a38'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(76, 42); c.bezierCurveTo(140, 58, 210, 58, 276, 44); c.stroke();
      c.fillStyle = '#071e2a'; c.beginPath(); c.ellipse(292, 26, 7.5, 6, .2, 0, TAU); c.fill(); c.strokeStyle = '#a8cace'; c.lineWidth = 2; c.beginPath(); c.arc(292, 26, 12, 3.5, 5.9); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(294, 24, 1.8, 0, TAU); c.fill();
      c.save(); c.translate(352, 62); c.rotate(.5 + sin(t * .7) * .13); c.fillStyle = grad(c, 0, 0, 0, 84, '#3a6373', '#173a4a'); c.beginPath(); c.moveTo(-24, -6); c.bezierCurveTo(-26, 40, -4, 80, 22, 88); c.bezierCurveTo(34, 64, 34, 24, 26, -4); c.closePath(); c.fill(); c.restore();
    });
  }

  function baudroie(c, w, h, t) {
    cadre(c, w, h, 700, 560, () => {
      c.translate(425, 346 + sin(t * .5) * 9); const o = .5 + .5 * sin(t * .8), lx = -222 + sin(t * .8) * 10, ly = -150 + cos(t * .63) * 9, l = .82 + .18 * sin(t * 2.3);
      halo(c, lx, ly, 196, '#93f0e04a');
      // tail
      c.fillStyle = '#123647'; c.save(); c.translate(168, -6); c.rotate(sin(t * 1.3) * .16); c.beginPath(); c.moveTo(-10, -26); c.bezierCurveTo(40, -30, 62, -72, 98, -78); c.bezierCurveTo(88, -30, 88, 30, 100, 72); c.bezierCurveTo(62, 62, 40, 26, -10, 26); c.fill(); c.strokeStyle = '#2c6273'; c.lineWidth = 2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(26, i * 9); c.lineTo(88, i * 30); c.stroke(); } c.restore();
      c.fillStyle = '#123647'; c.beginPath(); c.moveTo(20, -118); c.bezierCurveTo(50, -172, 96, -166, 126, -150); c.bezierCurveTo(122, -116, 130, -96, 124, -78); c.fill();
      // body, lit from the lure on its left side
      c.beginPath(); c.moveTo(-148, -16); c.bezierCurveTo(-142, -86, -70, -136, 10, -128); c.bezierCurveTo(90, -120, 138, -60, 186, -26); c.lineTo(186, 20); c.bezierCurveTo(140, 62, 92, 128, 0, 132); c.bezierCurveTo(-84, 136, -156, 104, -170, 54 + o * 8); c.bezierCurveTo(-130, 66, -76, 52, -48, 14); c.bezierCurveTo(-84, 2, -120, -4, -148, -16); c.closePath();
      const g = c.createRadialGradient(lx + 60, ly + 70, 10, lx + 60, ly + 70, 430); g.addColorStop(0, '#8ed9cf'); g.addColorStop(.22, '#3d8288'); g.addColorStop(.55, '#173f50'); g.addColorStop(1, '#0a2433'); c.fillStyle = g; c.fill();
      c.fillStyle = '#041019'; c.beginPath(); c.moveTo(-148, -14); c.bezierCurveTo(-118, -2, -84, 2, -44, 14); c.bezierCurveTo(-76, 52, -128, 68, -170, 54 + o * 8); c.bezierCurveTo(-160, 30, -152, 10, -148, -14); c.fill();
      c.fillStyle = '#eafffa'; const dent = (x, y, b, H) => { c.beginPath(); c.moveTo(x - b, y); c.quadraticCurveTo(x - 1, y + H * .6, x + 1, y + H); c.quadraticCurveTo(x + b, y + H * .4, x + b, y + 1); c.fill(); };
      [[-140, -12, 4, 30], [-122, -6, 4, 20], [-104, -2, 5, 34], [-86, 1, 4, 20], [-68, 5, 4, 24]].forEach(q => dent(...q)); [[-162, 54, 4, -34], [-144, 59, 4, -22], [-124, 59, 5, -36], [-104, 54, 4, -20], [-86, 46, 4, -24]].forEach(([x, y, b, H]) => dent(x, y + o * 7, b, H));
      // pectoral fin, eye, skin
      c.save(); c.translate(44, 42); c.rotate(.3 + sin(t * 1.7) * .22); c.fillStyle = '#2b6473'; c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(44, -32, 76, -14, 88, 12); c.bezierCurveTo(70, 34, 30, 40, 0, 18); c.fill(); c.restore();
      c.fillStyle = '#eafffa'; c.beginPath(); c.arc(-64, -56, 13, 0, TAU); c.fill(); c.fillStyle = '#04121b'; c.beginPath(); c.arc(-67, -57, 7.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-70, -60, 2.4, 0, TAU); c.fill();
      c.fillStyle = '#0a243380'; [[-10, -84, 6], [26, -62, 8], [66, -44, 6], [4, 84, 7], [-40, 96, 5], [60, 78, 7], [96, 4, 6], [-20, -34, 5]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
      // rod and lure
      c.strokeStyle = '#3d8288'; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, -116); c.bezierCurveTo(-66, -214, -180, -236, lx, ly); c.stroke();
      halo(c, lx, ly, 74 * l, '#d9fff6ee', '#93f0e000'); c.fillStyle = '#fbfffd'; c.beginPath(); c.arc(lx, ly, 11, 0, TAU); c.fill();
    });
  }

  function bathyscaphe(c, w, h, t, faisceau = true) {
    cadre(c, w, h, 620, 460, () => {
      c.translate(300, 150 + sin(t * .5) * 6); c.rotate(sin(t * .4) * .012);
      if (faisceau) { c.fillStyle = grad(c, -20, 118, -235, 295, '#fff3cfb0', '#fff3cf00'); c.beginPath(); c.moveTo(-26, 112); c.lineTo(-330, 260); c.lineTo(-150, 340); c.lineTo(-12, 124); c.fill(); }
      c.beginPath(); c.moveTo(-236, 0); c.bezierCurveTo(-232, -38, -196, -52, -150, -52); c.lineTo(170, -52); c.bezierCurveTo(214, -50, 244, -26, 250, 0); c.bezierCurveTo(244, 28, 214, 50, 170, 52); c.lineTo(-150, 52); c.bezierCurveTo(-196, 52, -232, 38, -236, 0); c.closePath();
      c.fillStyle = grad(c, 0, -52, 0, 52, '#fffaf0', '#dfe6df', '#8fa9ab', '#4b6b73'); c.fill();
      c.save(); c.clip(); for (const x of [-196, -96, 4, 104, 204]) { c.fillStyle = grad(c, 0, -52, 0, 52, '#ff8a5c', '#e8562a', '#93331a'); c.fillRect(x - 17, -60, 34, 120); } c.restore();
      c.fillStyle = grad(c, 0, -104, 0, -50, '#fffaf0', '#a9bcbb'); c.beginPath(); c.moveTo(-34, -50); c.lineTo(-28, -96); c.lineTo(34, -96); c.lineTo(42, -50); c.fill(); c.strokeStyle = '#cdd9d5'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-28, -96); c.lineTo(-28, -114); c.lineTo(34, -114); c.lineTo(34, -96); c.moveTo(3, -96); c.lineTo(3, -138); c.stroke(); c.fillStyle = '#e8562a'; c.beginPath(); c.moveTo(3, -138); c.lineTo(32, -129); c.lineTo(3, -120); c.fill();
      c.fillStyle = '#4b6b73'; c.beginPath(); c.moveTo(186, -50); c.lineTo(238, -84); c.lineTo(246, -20); c.fill();
      c.fillStyle = '#5d7c83'; c.fillRect(-22, 50, 60, 20);
      c.fillStyle = grad(c, -30, 62, 46, 132, '#fdf6ea', '#9db4b5', '#3f5f68'); c.beginPath(); c.arc(8, 100, 37, 0, TAU); c.fill();
      halo(c, -12, 106, 26, '#fff3cfcc'); c.fillStyle = '#fff7dc'; c.beginPath(); c.arc(-12, 106, 9.5, 0, TAU); c.fill(); c.strokeStyle = '#33525a'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#4b6b73'; for (const x of [-120, 120]) { c.beginPath(); c.moveTo(x - 22, 50); c.lineTo(x + 22, 50); c.lineTo(x + 12, 84); c.lineTo(x - 12, 84); c.fill(); }
      c.strokeStyle = '#eafffa80'; c.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const u = (t * .22 + i * .111) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(214 + sin(i * 9 + t) * 10 * u + i * 2, -60 - u * 120, 2 + (i % 3) * 2, 0, TAU); c.stroke(); } c.globalAlpha = 1;
    });
  }
  return { voilier, bouteille, banc, meduse, raie, poulpe, relief, cachalot, baudroie, bathyscaphe, halo, grad, lisse, fuseau };
})();

// <canvas data-faune="poulpe"> draws itself.
$$('canvas[data-faune]').forEach(c => {
  let a = null, F = null, pointe = null; const nom = c.dataset.faune, o = toile(c, () => a?.redessine());
  if (nom === 'banc') { F = faune.banc.cree(+(c.dataset.n || 130)); c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); pointe = [e.clientX - r.left, e.clientY - r.top]; }); c.addEventListener('pointerleave', () => pointe = null); }
  a = anime(c, (t, dt) => { o.ctx.clearRect(0, 0, o.w, o.h); F ? faune.banc.dessine(o.ctx, o.w, o.h, t, dt, F, { pointe, taille: +(c.dataset.taille || 11) }) : faune[nom](o.ctx, o.w, o.h, t, dt || .03); });
});
