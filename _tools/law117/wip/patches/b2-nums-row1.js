/* جدول المدد: موضع الصف الأول بصفحته كسائر الصفوف. */
module.exports = (ch, H) => {
  const t = ch.tables.find((x) => x.nums === true);
  if (t.rows[0][2] !== 'المادة 51') throw new Error('row 1 changed');
  t.rows[0][2] = 'المادة 51 · ص138';
};
