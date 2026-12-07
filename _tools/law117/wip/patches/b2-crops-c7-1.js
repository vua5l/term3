/* الدفعة 2، مقابلة القصاصات: حركات ثبتت بالصورة في c7-1 (l18). */
module.exports = (ch, H) => {
  const l = H.lesson('l18');
  const fixes = [[34, 'لفترة', 'لِفترة'], [46, 'من أب آخر', 'من أب آخرَ'], [49, 'الحسِّ', 'الحِسِّ']];
  for (const [s, a, b] of fixes) {
    const blk = l.summary[s - 1];
    let n = 0;
    const f = (x) => { if (typeof x !== 'string' || !x.includes(a)) return x; n++; return x.split(a).join(b); };
    if (Array.isArray(blk.parts)) blk.parts = blk.parts.map(f);
    blk.pre = f(blk.pre); blk.post = f(blk.post); blk.x = f(blk.x);
    if (!n) throw new Error('l18.s' + s + ': «' + a + '» not found');
  }
};
