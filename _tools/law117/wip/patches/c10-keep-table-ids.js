/* يُبقي معرّفات جداول c10 المنشورة كما نُشرت (c10t1 وc10t2 مقارنتان، وc10t3 جدول المدد)، لأن التقدم المحفوظ للجداول مربوط بمعرّفاتها،
   فيُعاد جدول المدد المجموع إلى الموضع الثالث، وتأتي جداول الدفعة 5 بعد الجداول المنشورة. */
module.exports = (ch) => {
  const nums = ch.tables.find((t) => t.nums === true);
  if (!nums) throw new Error('no nums table');
  const rest = ch.tables.filter((t) => t !== nums);
  if (rest[0].title !== 'أحكام الخلع بحسب حالاته') throw new Error('first table not as published: ' + rest[0].title);
  if (rest[1].title !== 'أهلية الزوجة وأهلية الزوج في الخلع') throw new Error('second table not as published: ' + rest[1].title);
  ch.tables = [rest[0], rest[1], nums, ...rest.slice(2)];
};
