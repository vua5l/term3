// يبحث عن عبارات في ملف جزء أو فصل ويطبع موضع كل منها (المسار في الكائن) ومقتطفاً قصيراً حوله.
// الاستعمال: node findin.js <جزء.js> "<عبارة>" ["<عبارة>" ...]
const fs = require('fs');
const path = require('path');
const [file, ...needles] = process.argv.slice(2);
global.window = global;
const src = fs.readFileSync(path.resolve(file), 'utf8');
const key = (src.match(/window\.(LAW\d+)/) || [])[1];
delete global[key];
new Function(src)();
const ch = global[key].chapters[global[key].chapters.length - 1];
const hits = [];
const walk = (v, p) => {
  if (typeof v === 'string') { hits.push([p, v]); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, p + '[' + i + ']')); return; }
  if (v && typeof v === 'object') {
    const tag = v.id ? '{' + v.id + '}' : '';
    for (const k of Object.keys(v)) walk(v[k], p + tag + '.' + k);
  }
};
walk(ch, ch.id);
for (const n of needles) {
  console.log('== «' + n + '»');
  let c = 0;
  for (const [p, s] of hits) {
    let i = s.indexOf(n);
    while (i >= 0) {
      c++;
      const a = Math.max(0, i - 40), b = Math.min(s.length, i + n.length + 40);
      console.log('  ' + p.replace(/\.lessons\[\d+\]/g, '') + ' :: …' + s.slice(a, b).replace(/\n/g, ' ⏎ ') + '…');
      i = s.indexOf(n, i + 1);
    }
  }
  if (!c) console.log('  (not found)');
}
