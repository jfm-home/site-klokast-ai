// A small language model that learns in this worker: 14 characters in, the next one out.
// embedding (14 each) → 180 tanh neurons → softmax; cross-entropy, Adam, groups of 32.
const C = 14, E = 14, H = 180, B = 32; let V, D, mots, ix, P, G, M1, M2, pas = 0, n = 0, marche = false, moy = 0, jalons, jl = 0;
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
function monte(texte) {
  const t = texte.toLowerCase().replace(/[0-9°&()]/g, '').replace(/[—«»]/g, '').replace(/\s+/g, ' '); mots = [...new Set(t)].filter(c => t.split(c).length > 60).sort(); ix = new Map(mots.map((c, i) => [c, i])); V = mots.length; D = Uint8Array.from([...t].filter(c => ix.has(c)), c => ix.get(c));
  const T = [[V * E, .1], [C * E * H, 1 / Math.sqrt(C * E)], [H, 0], [H * V, .02], [V, 0]]; P = T.map(([k, s]) => Float32Array.from({ length: k }, () => s * gauss())); [G, M1, M2] = [0, 0, 0].map(() => T.map(([k]) => new Float32Array(k)));
}
const x = new Float32Array(C * E), h = new Float32Array(H), dh = new Float32Array(H), dx = new Float32Array(C * E); let z;
function avant(ctx, o) { const [e, w, b, u, a] = P; for (let c = 0; c < C; c++) { const q = ctx[o + c] * E; for (let k = 0; k < E; k++) x[c * E + k] = e[q + k]; } for (let j = 0; j < H; j++) { let s = b[j]; const r = j * C * E; for (let i = 0; i < C * E; i++) s += w[r + i] * x[i]; h[j] = Math.tanh(s); } let m = -1e9; for (let v = 0; v < V; v++) { let s = a[v]; const r = v * H; for (let j = 0; j < H; j++) s += u[r + j] * h[j]; z[v] = s; if (s > m) m = s; } let t = 0; for (let v = 0; v < V; v++) t += z[v] = Math.exp(z[v] - m); for (let v = 0; v < V; v++) z[v] /= t; }
function groupe() {
  const [, w, , u] = P, [ge, gw, gb, gu, ga] = G; let perte = 0; for (const g of G) g.fill(0);
  for (let q = 0; q < B; q++) {
    const o = Math.random() * (D.length - C - 1) | 0, but = D[o + C]; avant(D, o); perte -= Math.log(z[but] + 1e-9); z[but] -= 1; dh.fill(0);
    for (let v = 0; v < V; v++) { const d = z[v], r = v * H; ga[v] += d; for (let j = 0; j < H; j++) { gu[r + j] += d * h[j]; dh[j] += d * u[r + j]; } }
    dx.fill(0); for (let j = 0; j < H; j++) { const d = dh[j] * (1 - h[j] * h[j]), r = j * C * E; gb[j] += d; for (let i = 0; i < C * E; i++) { gw[r + i] += d * x[i]; dx[i] += d * w[r + i]; } }
    for (let c = 0; c < C; c++) { const r = D[o + c] * E; for (let k = 0; k < E; k++) ge[r + k] += dx[c * E + k]; }
  }
  pas++; n += B; const lr = .0022 * Math.max(.12, 1 - n / 3.2e6), c1 = 1 - Math.pow(.9, pas), c2 = 1 - Math.pow(.999, pas), k = lr / c1;
  P.forEach((p, l) => { const g = G[l], a = M1[l], b = M2[l]; for (let i = 0; i < p.length; i++) { const v = g[i] / B; a[i] = .9 * a[i] + .1 * v; b[i] = .999 * b[i] + .001 * v * v; p[i] -= k * a[i] / (Math.sqrt(b[i] / c2) + 1e-7); } });
  return perte / B;
}
function ecrit(l) { const c = Uint8Array.from({ length: C + l }, () => ix.get(' ')); let s = ''; for (let i = 0; i < l; i++) { avant(c, i); let t = 0; for (let v = 0; v < V; v++) t += z[v] = Math.pow(z[v], 1.35); let u = Math.random() * t, v = 0; while (v < V - 1 && (u -= z[v]) > 0) v++; c[i + C] = v; s += mots[v]; } return s.trim(); }
function tour() {
  if (!marche) return; const t0 = performance.now(); while (performance.now() - t0 < 180 && n < jalons[jl]) { const e = groupe(); moy = moy ? moy * .985 + e * .015 : e; }
  const atteint = n >= jalons[jl]; postMessage({ n, e: moy, t: atteint ? ecrit(150) : null, fin: atteint && jl === jalons.length - 1 }); if (atteint && ++jl === jalons.length) { marche = false; return; } setTimeout(tour, 8);
}
onmessage = ({ data: m }) => { if (m.texte) { monte(m.texte); z = new Float32Array(V); jalons = m.jalons; moy = Math.log(V); postMessage({ n: 0, e: moy, t: ecrit(150), p: P.reduce((a, p) => a + p.length, 0) }); jl = 1; } if ('marche' in m) { const avant = marche; marche = m.marche; if (marche && !avant) tour(); } };
