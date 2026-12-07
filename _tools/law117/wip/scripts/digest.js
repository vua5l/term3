// خلاصة لمساعد «المدد النظامية» وسدّ النقص: نصوص المواد، وما في الملخص من مدد وشروط وتعريفات، وأسئلة الدرس وبطاقاته باختصار.
// الاستعمال: node digest.js <جزء.js ...> > digest.md   (لا صور ولا قراءات آلية: من ملفات الأجزاء المقابَلة وحدها)
const fs = require('fs');
const path = require('path');
global.window = global;
const UNIT = /(يوم|أيام|يومًا|يوماً|ليلة|شهر|أشهر|شهرًا|شهراً|شهور|سنة|سنتين|سنتان|سنوات|سنين|عام|أعوام|ساعة|أسبوع|حول|حولين|قرء|قروء|حيض|سنّ|سن |عمر|ريال|نصف|ثلث|ربع)/;
const flat = (v) => typeof v === 'string' ? v : Array.isArray(v) ? v.map(flat).join(' ؛ ') : (v && typeof v === 'object') ? Object.values(v).map(flat).join(' ') : '';
const L = [];
for (const f of process.argv.slice(2)) {
  delete global.LAW117;
  new Function(fs.readFileSync(path.resolve(f), 'utf8'))();
  for (const ch of global.LAW117.chapters) {
    L.push('# ' + path.basename(f) + ' · الفصل ' + ch.id + ' ' + ch.title);
    (ch.tables || []).forEach((t) => L.push('- جدول ' + t.id + ': ' + t.title + (t.nums ? ' (مدد)' : '')));
    for (const l of ch.lessons) {
      if (l.pending) continue;
      L.push('\n## ' + l.id + ' ' + l.title + ' (ص' + l.pages + ')');
      L.push('### نصوص المواد والمدد والشروط والتعريفات في الملخص');
      (l.summary || []).forEach((b, i) => {
        const id = l.id + '.s' + (i + 1) + ' ص' + (b.pg || '');
        if (b.t === 'q' && /نص المادة/.test(b.label || '')) L.push('- ' + id + ' [' + b.label + '] ' + String(b.x || '').replace(/\n/g, ' / '));
        else if (b.t === 'q' && b.def) L.push('- ' + id + ' [تعريف: ' + b.def.term + ']');
        else if (b.t === 'list' && /شرط|شروط|أركان|ضوابط|حالات/.test(b.lead || '')) L.push('- ' + id + ' [قائمة ' + (b.items || []).length + '] ' + b.lead + ' ' + flat(b.items));
        else { const x = flat(b.x || b.items || ''); if (UNIT.test(x) && /\d|اثن|ثلاث|أربع|خمس|ست|سبع|ثمان|تسع|عشر|سنتين|حولين|شهرين|يومين/.test(x)) L.push('- ' + id + ' ' + x); }
      });
      L.push('### الأسئلة الموجودة');
      (l.objective || []).forEach((q) => L.push('- ' + q.id + ' (' + q.k + ') ' + q.q + (q.opts ? ' ← ' + q.opts[q.a] : ' ← ' + (q.a ? 'صح' : 'خطأ'))));
      (l.cards || []).forEach((k) => L.push('- ' + k.id + ' [بطاقة ' + k.type + '] ' + (k.front || k.lead || k.rule || '')));
      (l.essay || []).forEach((e) => L.push('- ' + e.id + ' [مقالي] ' + e.q));
    }
    L.push('### ليلة الاختبار');
    (ch.night || []).forEach((n, i) => L.push('- n' + (i + 1) + ' ' + flat(n.x || n)));
  }
}
console.log(L.join('\n'));
