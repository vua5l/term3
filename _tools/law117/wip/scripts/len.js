// قياس طول ملخص درس مقابل طول نص صفحاته بالقراءة الآلية (لقاعدة الطول في law117).
// الاستعمال: node len.js <ملف الفصل أو الجزء.js> <معرّف الدرس> <مجلد العمل> <أول صفحة>-<آخر صفحة>
// لا يحفظ نصاً للكتاب: يعدّ حروف القراءة الآلية (a) فقط ويطبع العدد.
const fs = require('fs');
const path = require('path');
const [file, lid, dir, range] = process.argv.slice(2);
if (!file || !lid) { console.error('usage: len.js <file.js> <lessonId> [pagesDir A-B]'); process.exit(2); }
global.window = global;
const src = fs.readFileSync(path.resolve(file), 'utf8');
const key = (src.match(/window\.(LAW\d+)/) || [])[1];
new Function(src)();
const g = global[key];
let lesson = null;
for (const ch of g.chapters) for (const l of ch.lessons) if (l.id === lid) lesson = l;
if (!lesson) { console.error('lesson not found'); process.exit(1); }
const SKIP = new Set(['t', 'pg', 'id', 'card', 'fam', 'hide', 'front']);
function collect(v, k) {
  if (typeof v === 'string') return SKIP.has(k) ? 0 : v.replace(/\s+/g, ' ').trim().length;
  if (Array.isArray(v)) return v.reduce((a, x) => a + collect(x, k), 0);
  if (v && typeof v === 'object') return Object.keys(v).reduce((a, kk) => a + ((kk === 'x' && v.def) ? 0 : collect(v[kk], kk)), 0);
  return 0;
}
const sumLen = collect(lesson.summary || [], '');
const introLen = collect(lesson.intro || [], '');
const qLen = (lesson.summary || []).filter(b => b.t === 'q').reduce((a, b) => a + collect(b, ''), 0);
let ocr = null;
if (dir && range) {
  const [a, b] = range.split('-').map(Number);
  ocr = 0;
  for (let p = a; p <= b; p++) {
    const f = path.join(dir, 'p' + String(p).padStart(3, '0') + '.a.tsv');
    if (!fs.existsSync(f)) continue;
    const words = fs.readFileSync(f, 'utf8').split('\n').slice(1)
      .map(r => r.split('\t')).filter(c => c.length >= 12 && c[0] === '5' && c[11].trim());
    ocr += words.reduce((s, c) => s + c[11].trim().length + 1, 0);
  }
}
const total = sumLen + introLen;
console.log(`${lid}: الملخص ${sumLen} حرفاً (منها كتل q ${qLen}) + التمهيد ${introLen} = ${total}` +
  (ocr ? ` · القراءة الآلية لصفحاته ${ocr} · النسبة ${Math.round(100 * total / ocr)}٪ · الهدف ≤ ${Math.round(ocr * 2 / 3)}` : ''));
