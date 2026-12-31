const assert = require('assert'), fs = require('fs'), L = require('../love.js'), root = __dirname + '/..';
const S = JSON.parse(fs.readFileSync(root + '/data/stats.json')), N = JSON.parse(fs.readFileSync(root + '/data/names.json')), text = fs.readFileSync(root + '/index.html', 'utf8') + fs.readFileSync(root + '/README.md', 'utf8');
// 다른 사이트에 실린 예시
for (const [a, b, k, v] of [['김민수', '이지은', '쓰는획', 99], ['이지은', '김민수', '쓰는획', 33], ['홍길동', '성춘향', '꺾은획', 26], ['성춘향', '홍길동', '꺾은획', 60], ['민수', '지영', '꺾은획', 97], ['지영', '민수', '꺾은획', 31], ['홍길동', '김철수', '꺾은획', 23]]) assert.equal(L.score(a, b, k), v);
assert.equal(L.strokes('닭', '꺾은획'), 12); assert.equal(L.strokes('A'), null);
const ch = () => String.fromCharCode(0xAC00 + Math.floor(Math.random() * 11172));
for (let i = 0; i < 20000; i++) for (const k of Object.keys(L.TABLES)) {
  const a = ch() + ch() + ch(), b = ch() + ch() + ch(), s = L.score(a, b, k), h = x => (L.strokes(x[0], k) + L.strokes(x.at(-1), k)) % 2;
  assert.equal(s, L.shortcut(a, b, k)); assert.equal(Math.floor(s / 10) % 2, h(a)); assert.equal(s % 2, h(b));
  const c = ch() + ch(), d = ch() + ch(), t = L.score(c, d, k); assert.equal(Math.floor(t / 10) % 2, h(c)); assert.equal(t % 2, h(d));
}
assert.equal(N.surnames.length, 10); assert.equal(new Set(N.m).size, N.m.length); assert.equal(new Set(N.f).size, N.f.length);
assert.equal(N.surnames.length ** 2 * N.m.length * N.f.length, 428400); assert(text.includes(`이름 ${N.m.length + N.f.length}개`));
assert.deepEqual(Object.values(S).map(x => Math.round(x['앞에서_90점대_불가'])), [52, 49]); assert(text.includes('52%, 49%'));
for (const x of Object.values(S)) { assert.equal(Math.round(x['순서_바꾸면_차이']), 33); assert(Math.abs(x['90점대'] - 10) < 1 && x['두쪽_다_90점대'] < 1.5); }
console.log('모두 맞음');
