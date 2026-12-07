/* يجمع جداول «المدد النظامية» (nums: true) في الفصل جدولاً واحداً بترتيب الأجزاء، فيبقى للفصل جدول مدد واحد. */
module.exports = (ch, H) => {
  const all = ch.tables.filter((t) => t.nums === true);
  if (all.length < 2) return;
  const first = all[0];
  first.rows = all.flatMap((t) => t.rows);
  const pgs = all.flatMap((t) => String(t.pg || '').split(/[–-]/)).map(Number).filter((n) => n > 0);
  first.pg = Math.min(...pgs) + '–' + Math.max(...pgs);
  first.title = 'المدد النظامية';
  ch.tables = ch.tables.filter((t) => t.nums !== true || t === first);
  const i = ch.tables.indexOf(first);
  ch.tables.splice(i, 1);
  ch.tables.push(first);
};
