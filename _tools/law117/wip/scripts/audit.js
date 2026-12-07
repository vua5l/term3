// تدقيق تغطية توجيه الدكتور (law117): المدد النظامية والشروط والتعريفات في كل درس.
// الاستعمال: node audit.js <جزء.js ...>
// يطبع لكل درس: المدد في نصوص المواد وشرحها التي لا يذكرها سؤال ولا بطاقة ولا مقالي،
// وقوائم الشروط التي لا بطاقة عدد لها ولا سؤال، والتعريفات التي لا يذكر مصطلحَها سؤال.
const fs = require('fs');
const path = require('path');
global.window = global;
const files = process.argv.slice(2);
const UNIT = /(يوم|أيام|يومًا|يوماً|ليلة|شهر|أشهر|شهرًا|شهراً|شهور|سنة|سنتين|سنتان|سنوات|سنين|عام|أعوام|ساعة|ساعات|أسبوع|أسابيع|حول|حولين|قرء|قروء|أقراء|حيضة|حيض|سن)/;
const NUM = /(واحد|اثن|ثلاث|أربع|خمس|ست|سبع|ثمان|تسع|عشر|عشرين|ثلاثين|أربعين|ستين|مائة|مئة|\d+)/;
const norm = (s) => String(s || '').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const flat = (v) => typeof v === 'string' ? v : Array.isArray(v) ? v.map(flat).join(' ') : (v && typeof v === 'object') ? Object.values(v).map(flat).join(' ') : '';
for (const f of files) {
  delete global.LAW117;
  new Function(fs.readFileSync(path.resolve(f), 'utf8'))();
  for (const ch of global.LAW117.chapters) for (const l of ch.lessons) {
    if (l.pending) continue;
    const asked = norm([flat(l.objective), flat(l.cards), flat(l.essay), flat(ch.night)].join(' '));
    const out = [];
    // المدد: عبارات قصيرة فيها عدد ووحدة زمن أو سن، من نصوص المواد والملخص
    const seen = new Set();
    (l.summary || []).forEach((b, i) => {
      const text = b.t === 'q' && b.def ? [b.pre, ...(b.parts || []), b.post].join(' ') : flat(b.x || b.items || b.lead || '');
      const words = String(text).split(/\s+/);
      words.forEach((w, j) => {
        if (!UNIT.test(w)) return;
        const span = words.slice(Math.max(0, j - 3), j + 2).join(' ');
        if (!NUM.test(span) && !/سنتين|سنتان|حولين|شهرين|يومين/.test(span)) return;
        const key = norm(span).replace(/[^ء-ي0-9 ]/g, '').trim();
        if (seen.has(key)) return; seen.add(key);
        const core = norm(w).replace(/^(و|ف|ب|ل|لل|ال)+/, '');
        const numw = (span.match(NUM) || [''])[0];
        if (!(asked.includes(norm(numw)) && asked.includes(core.slice(0, 3)))) out.push('  مدة؟ ' + l.id + '.s' + (i + 1) + ' ص' + (b.pg || '') + ': «' + span + '»');
      });
    });
    // الشروط: قوائم رأسها فيه شرط أو شروط
    (l.summary || []).forEach((b, i) => {
      if (b.t !== 'list' || !/شرط|شروط|أركان|ضوابط|حالات/.test(b.lead || '')) return;
      const n = (b.items || []).length;
      const hasCard = (l.cards || []).some((k) => k.type === 'count' && k.n === n);
      const first = norm(flat(b.items[0])).split(' ').slice(0, 3).join(' ');
      const inQ = norm(flat(l.objective) + flat(l.essay)).includes(first.slice(0, 12));
      if (!hasCard || !inQ) out.push('  شروط؟ ' + l.id + '.s' + (i + 1) + ' ص' + (b.pg || '') + ' (' + n + ' بنود): بطاقة عدد ' + (hasCard ? 'نعم' : 'لا') + '، سؤال أو مقالي ' + (inQ ? 'نعم' : 'لا') + ' · «' + String(b.lead).slice(0, 70) + '»');
    });
    // التعريفات: مصطلح لا يذكره سؤال موضوعي ولا مقالي
    (l.summary || []).forEach((b, i) => {
      if (!(b.t === 'q' && b.def)) return;
      const term = norm(b.def.term).replace(/^(ال)/, '');
      const q = norm(flat(l.objective) + flat(l.essay));
      if (!q.includes(term.slice(0, Math.min(term.length, 8)))) out.push('  تعريف؟ ' + l.id + '.s' + (i + 1) + ' «' + b.def.term + '» لا يذكره سؤال ولا مقالي');
    });
    const o = l.objective || [];
    console.log(l.id + ' · أسئلة ' + o.length + ' (صح وخطأ ' + o.filter((q) => q.type === 'tf').length + ') · بطاقات ' + (l.cards || []).length + ' · مقالي ' + (l.essay || []).length + (out.length ? '\n' + out.join('\n') : ' · لا نقص ظاهر'));
  }
}
