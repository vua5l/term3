/* الدفعة 2، مقابلة القصاصات: ما ثبت خطؤه بالصورة في c6-2 (l15). */
module.exports = (ch, H) => {
  const l = H.lesson('l15');
  const b = l.summary[28];
  let n = 0;
  const fix = (s) => { if (typeof s !== 'string' || !s.includes('مُوفرًا')) return s; n++; return s.split('مُوفرًا').join('مُوفَّرًا'); };
  if (Array.isArray(b.parts)) b.parts = b.parts.map(fix);
  b.pre = fix(b.pre); b.post = fix(b.post); if (b.x) b.x = fix(b.x);
  if (!n) throw new Error('l15.s29: «مُوفرًا» not found');
};
