/* مقابلة جدول المدد بالصور: خانة المدة في صف دعوى الرجوع بلفظ الكتاب (ص158). */
module.exports = (ch, H) => {
  const t = ch.tables.find((x) => x.nums === true);
  const r = t.rows.find((x) => x[1] === 'قبل انتهاء الأشهر الستة التي تم فيها الإنفاق');
  if (!r) throw new Error('row not found');
  r[1] = 'قبل انتهاء الستة أشهر التي تم الإنفاق فيها';
};
