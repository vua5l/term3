/* يُبقي معرّفات جداول c9 المنشورة كما نُشرت (c9t2 جدول المدد في موضعه)، لأن التقدم المحفوظ للجداول مربوط بمعرّفاتها،
   فيُعاد جدول المدد المجموع إلى الموضع الثاني، وتأتي جداول الدفعة 4 بعد الجداول المنشورة. */
module.exports = (ch) => {
  const nums = ch.tables.find((t) => t.nums === true);
  if (!nums) throw new Error('no nums table');
  const rest = ch.tables.filter((t) => t !== nums);
  if (rest[0].title !== 'الطلاق المباح والمكروه والمستحب') throw new Error('first table not as published');
  ch.tables = [rest[0], nums, ...rest.slice(1)];
};
