/* القصاصة المكبّرة (ص155): حركات نص المادة 62 كما في الصورة. و«صغارًا» تبقى، فلا معنى لـ«ضغارًا». */
module.exports = (ch, H) => {
  const l = H.lesson('l17');
  const b = l.summary[1];
  const a = 'الوالدان قادرين على التكسب', c = 'الوالدانِ قادِرَينِ على التكسُّب';
  if (!String(b.x).includes(a)) throw new Error('l17.s2: phrase not found');
  b.x = b.x.split(a).join(c);
};
