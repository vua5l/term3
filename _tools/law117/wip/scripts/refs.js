// يقابل إحالات المراجع (رقم/رقم) في محتوى الجزء بإحالاتها في قائمة المقابلة وأحكام المدققين،
// بالترتيب المرئي في سطر عربي: بلا مسافة «A/B» يُرى A يساراً وB يميناً، ومع مسافة حول الشرطة يُرى B يساراً وA يميناً.
// الاستعمال: node refs.js <جزء.js> <قائمة.list> <index.md> <verdicts.tsv ...>
const fs = require('fs');
const path = require('path');
const [file, listFile, indexFile, ...vfiles] = process.argv.slice(2);
global.window = global;
const src = fs.readFileSync(path.resolve(file), 'utf8');
const key = (src.match(/window\.(LAW\d+)/) || [])[1];
delete global[key];
new Function(src)();
const ch = global[key].chapters[global[key].chapters.length - 1];
const RE = /(\d+)(\s*)\/(\s*)(\d+)/g;
const vis = (a, s1, s2, b) => (s1 || s2) ? [b, a] : [a, b]; // [يسار, يمين]
const strs = [];
const walk = (v, p) => {
  if (typeof v === 'string') { strs.push([p, v]); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, p + '[' + i + ']')); return; }
  if (v && typeof v === 'object') { const t = v.id ? '{' + v.id + '}' : ''; for (const k of Object.keys(v)) walk(v[k], p + t + '.' + k); }
};
walk(ch, '');
// القائمة: معرّفات qN بترتيب سطورها كما في index.md
const idx = fs.readFileSync(indexFile, 'utf8');
const lineToId = {};
for (const m of idx.matchAll(/^- (q\d+) · ص (\d+) · «([^\n]*?)»(?: — |$)/gm)) lineToId[m[2] + '|' + m[3]] = m[1];
const verdict = {};
for (const vf of vfiles) for (const l of fs.readFileSync(vf, 'utf8').split('\n')) { const [id, v, w] = l.split('\t'); if (id && !id.startsWith('#')) verdict[id] = [v, w || '']; }
const listRefs = [];
for (const l of fs.readFileSync(listFile, 'utf8').split('\n')) {
  const m = l.match(/^(\d+) \| (.*)$/); if (!m) continue;
  const id = lineToId[m[1] + '|' + m[2]] || '?';
  for (const r of m[2].matchAll(RE)) listRefs.push({ pg: m[1], id, raw: r[0], v: vis(r[1], r[2], r[3], r[4]), set: [r[1], r[4]].sort().join(','), verdict: (verdict[id] || ['?'])[0], why: (verdict[id] || ['', ''])[1] });
}
let bad = 0, n = 0;
for (const [p, s] of strs) for (const r of s.matchAll(RE)) {
  n++;
  const v = vis(r[1], r[2], r[3], r[4]);
  const set = [r[1], r[4]].sort().join(',');
  const cands = listRefs.filter((x) => x.set === set);
  const ctx = s.slice(Math.max(0, r.index - 28), r.index).replace(/\n/g, ' ');
  if (!cands.length) { console.log('NOLIST  ' + p.replace(/\.lessons\[\d+\]/g, '') + ' «…' + ctx + r[0] + '»'); bad++; continue; }
  const c = cands[0];
  const same = c.v[0] === v[0] && c.v[1] === v[1];
  const flag = c.verdict === 'wrong' ? 'LISTWRONG' : (same ? 'ok' : 'REVERSED');
  if (flag !== 'ok') bad++;
  if (flag !== 'ok') console.log(flag.padEnd(9) + p.replace(/\.lessons\[\d+\]/g, '') + ' «…' + ctx + r[0] + '» ⇐ list ' + c.id + ' p' + c.pg + ' «' + c.raw + '» (' + c.verdict + ')' + (c.verdict === 'wrong' ? ' :: ' + c.why.slice(0, 140) : ''));
}
console.log('refs in content: ' + n + ' · to look at: ' + bad);
