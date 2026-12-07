/* مقابلة القصاصات (ص173): «لا يعلمان بطلانه» كما في الصورة، في قائمة حالات ثبوت النسب. */
module.exports = (ch, H) => {
  const l = H.lesson('l19');
  let n = 0;
  for (const b of l.summary) if (b.t === 'list') b.items = b.items.map((x) => { if (typeof x === 'string' && x.includes('لا يعلمان ببطلانه، ودلت')) { n++; return x.replace('لا يعلمان ببطلانه، ودلت', 'لا يعلمان بطلانه، ودلت'); } return x; });
  if (!n) throw new Error('list item not found');
};
