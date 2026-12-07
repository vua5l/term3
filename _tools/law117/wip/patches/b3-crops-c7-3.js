/* مقابلة القصاصات (ص179): تنوين «حياً» على الألف كما في الصورة، في خانة جدول المدد وفقرة الشرح. */
module.exports = (ch, H) => {
  const t = ch.tables.find((x) => x.nums === true);
  const r = t.rows.find((x) => x[1] === 'خاص بالأب مادام حيًا');
  if (!r) throw new Error('nums row not found');
  r[1] = 'خاص بالأب مادام حياً';
};
