/* جدول «المدد النظامية» في جزء l30: «مادامت» موصولة في خانة المدة كما في قائمة الملخص المقابَلة بالصورة (ص230). */
module.exports = (ch) => {
  const t = ch.tables.find((x) => x.nums === true);
  if (!t) throw new Error('no nums table');
  let n = 0;
  for (const r of t.rows) for (let i = 0; i < r.length; i++) {
    if (typeof r[i] === 'string' && r[i].startsWith('ما دامت في العدة')) { r[i] = r[i].replace('ما دامت في العدة', 'مادامت في العدة'); n++; }
  }
  if (n !== 1) throw new Error('matches: ' + n);
};
