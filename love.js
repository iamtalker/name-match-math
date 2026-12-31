// 이름 궁합: 두 이름을 번갈아 적고, 획수를 이웃끼리 더해 일의 자리만 남기기를 두 숫자가 될 때까지 되풀이한다.
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JONG = ['', 'ㄱ', 'ㄲ', 'ㄱㅅ', 'ㄴ', 'ㄴㅈ', 'ㄴㅎ', 'ㄷ', 'ㄹ', 'ㄹㄱ', 'ㄹㅁ', 'ㄹㅂ', 'ㄹㅅ', 'ㄹㅌ', 'ㄹㅍ', 'ㄹㅎ', 'ㅁ', 'ㅂ', 'ㅂㅅ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const VOWEL = { ㅏ: 2, ㅐ: 3, ㅑ: 3, ㅒ: 4, ㅓ: 2, ㅔ: 3, ㅕ: 3, ㅖ: 4, ㅗ: 2, ㅘ: 4, ㅙ: 5, ㅚ: 3, ㅛ: 3, ㅜ: 2, ㅝ: 4, ㅞ: 5, ㅟ: 3, ㅠ: 3, ㅡ: 1, ㅢ: 2, ㅣ: 1 };
// 사람마다 세는 법이 달라 널리 쓰이는 두 가지를 둔다
const TABLES = {
  쓰는획: { ㄱ: 1, ㄴ: 1, ㄷ: 2, ㄹ: 3, ㅁ: 3, ㅂ: 4, ㅅ: 2, ㅇ: 1, ㅈ: 2, ㅊ: 3, ㅋ: 2, ㅌ: 3, ㅍ: 4, ㅎ: 3 },
  꺾은획: { ㄱ: 2, ㄴ: 2, ㄷ: 3, ㄹ: 5, ㅁ: 4, ㅂ: 4, ㅅ: 2, ㅇ: 1, ㅈ: 3, ㅊ: 4, ㅋ: 3, ㅌ: 4, ㅍ: 4, ㅎ: 3 }
};
const DOUBLE = { ㄲ: 'ㄱ', ㄸ: 'ㄷ', ㅃ: 'ㅂ', ㅆ: 'ㅅ', ㅉ: 'ㅈ' };
function strokes(ch, kind = '쓰는획') {
  const i = ch.charCodeAt(0) - 0xAC00, T = TABLES[kind];
  if (!(i >= 0 && i < 11172)) return null;
  const c = x => [...x].reduce((s, y) => s + (DOUBLE[y] ? 2 * T[DOUBLE[y]] : T[y]), 0);
  return c(CHO[Math.floor(i / 588)]) + VOWEL[JUNG[Math.floor(i / 28) % 21]] + c(JONG[i % 28]);
}
/** 번갈아 적기. 한쪽이 길면 남는 글자를 뒤에 붙인다 */
const weave = (a, b) => { const o = [], x = [...a], y = [...b]; for (let i = 0; i < Math.max(x.length, y.length); i++) { if (x[i]) o.push([x[i], 0]); if (y[i]) o.push([y[i], 1]); } return o; };
function rows(nums) { const r = [nums]; while (r.at(-1).length > 2) { const l = r.at(-1); r.push(l.slice(1).map((v, i) => (v + l[i]) % 10)); } return r; }
const score = (a, b, kind) => { const l = rows(weave(a, b).map(x => strokes(x[0], kind))).at(-1); return l[0] % 10 * 10 + l[1] % 10; };
/** 세 글자 이름끼리일 때의 지름길: 홀짝과 5로 나눈 나머지만으로 두 자리를 바로 구한다 */
function shortcut(a, b, kind) {
  const [a1, a2, a3] = [...a].map(c => strokes(c, kind)), [b1, b2, b3] = [...b].map(c => strokes(c, kind)), m = (x, n) => ((x % n) + n) % n;
  const join = (two, five) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find(x => x % 2 === m(two, 2) && x % 5 === m(five, 5));
  return join(a1 + a3, a1 + a2 + a3 - b1 - b2) * 10 + join(b1 + b3, b1 + b2 + b3 - a2 - a3);
}
if (typeof module !== 'undefined') module.exports = { strokes, weave, rows, score, shortcut, TABLES };
