/* مقابلة القصاصات (ص192): «مُصدَّرَة» بفتحة الراء كما في الصورة، في نص التعريف وحده. */
module.exports = (ch, H) => {
  const b = H.lesson('l23').summary[17];
  let n = 0;
  const f = (x) => { if (typeof x !== 'string' || !x.includes('مُصدَّرة')) return x; n++; return x.split('مُصدَّرة').join('مُصدَّرَة'); };
  if (Array.isArray(b.parts)) b.parts = b.parts.map(f);
  b.pre = f(b.pre); b.post = f(b.post); b.x = f(b.x);
  if (!n) throw new Error('l23.s18: word not found');
};
