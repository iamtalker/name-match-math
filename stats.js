// 흔한 이름으로 만든 모든 짝의 점수를 센다
const fs = require('fs'), L = require('./love.js'), N = JSON.parse(fs.readFileSync(__dirname + '/data/names.json', 'utf8'));
const M = N.surnames.flatMap(s => N.m.map(x => s + x)), F = N.surnames.flatMap(s => N.f.map(x => s + x)), out = {};
for (const kind of Object.keys(L.TABLES)) {
  const S = new Map([...M, ...F].map(n => [n, [...n].map(c => L.strokes(c, kind))]));
  const quick = (a, b) => { const x = [a[0], b[0], a[1], b[1], a[2], b[2]]; return (x[0] + 4 * x[1] + 6 * x[2] + 4 * x[3] + x[4]) % 10 * 10 + (x[1] + 4 * x[2] + 6 * x[3] + 4 * x[4] + x[5]) % 10; };
  const h = Array(100).fill(0); let n = 0, hi = 0, hi2 = 0, gap = 0, sum = 0;
  for (const m of M) for (const f of F) { const p = quick(S.get(m), S.get(f)), q = quick(S.get(f), S.get(m)); h[p]++; h[q]++; n++; hi += p >= 90 || q >= 90; hi2 += p >= 90 && q >= 90; gap += Math.abs(p - q); sum += p + q; }
  const all = [...M, ...F], even = all.filter(x => { const s = S.get(x); return (s[0] + s[2]) % 2 === 0; });
  const sorted = h.map((c, i) => [c / (2 * n) * 100, i]).sort((a, b) => b[0] - a[0]);
  out[kind] = { 짝: n, 앞에서_90점대_불가: +(100 * even.length / all.length).toFixed(1), 평균: +(sum / 2 / n).toFixed(1), 순서_바꾸면_차이: +(gap / n).toFixed(1), 한쪽이라도_90점대: +(100 * hi / n).toFixed(1), 두쪽_다_90점대: +(100 * hi2 / n).toFixed(2),
    '90점대': +(h.slice(90).reduce((a, b) => a + b) / (2 * n) * 100).toFixed(1), 가장_흔한: sorted.slice(0, 3).map(x => [x[1], +x[0].toFixed(2)]), 가장_드문: sorted.slice(-3).map(x => [x[1], +x[0].toFixed(2)]),
    성별로_짝수: Object.fromEntries(N.surnames.map(s => [s, +(100 * even.filter(x => x[0] === s).length / all.filter(x => x[0] === s).length).toFixed(0)])) };
}
fs.writeFileSync(__dirname + '/data/stats.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
