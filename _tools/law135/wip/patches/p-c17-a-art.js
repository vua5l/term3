// تصحيح ترتيب أرقام المواد ذات الفقرة في l115: مثال ملاحظات c17 كان خطأً مني («94/2»)،
// والصواب على اصطلاح الموقع: الفقرة أولاً ثم المادة، فيبقى رقم المادة بجوار «المادة» كما طُبع (2/94، 2/18، 1/9، وخيارات الأرقام القريبة كذلك)
module.exports = (ch) => {
  let n = 0;
  const fix = (v) => {
    if (typeof v === 'string') return v.replace(/(\d+)\/(\d+)/g, (m, a, b) => { n++; return b + '/' + a; });
    if (Array.isArray(v)) return v.map(fix);
    if (v && typeof v === 'object') { for (const k of Object.keys(v)) if (k !== 'pg' && k !== 'pages' && k !== 'id') v[k] = fix(v[k]); return v; }
    return v;
  };
  ['lessons', 'tables', 'night', 'map', 'defs'].forEach((k) => { if (ch[k]) ch[k] = fix(ch[k]); });
  console.error('swapped ' + n);
};
