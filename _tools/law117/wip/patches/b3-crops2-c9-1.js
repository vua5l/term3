/* مقابلة القصاصات (ص187–189): ترتيب رقمي المغني كما في الصورة (323/10) في مواضعه كلها، و«فاءو» برسم الآية كما طُبعت. */
module.exports = (ch, H) => {
  const l = H.lesson('l22');
  const reps = [['المغني 10/323', 'المغني 323/10'], ['(10/323)', '(323/10)'], ['فإن فاءوا', 'فإن فاءو']];
  const n = {};
  const walk = (o) => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { let s = v; for (const [a, b] of reps) if (s.includes(a)) { s = s.split(a).join(b); n[a] = (n[a] || 0) + 1; } o[k] = s; } else if (v && typeof v === 'object') walk(v); } };
  walk(l);
  for (const [a] of reps) if (!n[a]) throw new Error('not found: ' + a);
};
