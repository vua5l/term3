// ص 63: المطبوع «شرط الدولى الأولى بالرعاية» (مكبَّراً: ياء لا تاء مربوطة)، والصواب مطبوع في ص 68 «شرط الدولة الأولى بالرعاية»
const { rep } = require('/home/claude/term3/_tools/law135/helpers/rep.js');
module.exports = (ch, H) => {
  const L = H.lesson('l111');
  const b = L.summary.find((x) => x.t === 'list' && (x.items || []).some((s) => /من خلال تطبيق شرط الدولة الأولى بالرعاية/.test(s)));
  if (!b) throw new Error('list not found');
  const i = b.items.findIndex((s) => /من خلال تطبيق شرط الدولة الأولى بالرعاية/.test(s));
  rep(b.items, i, 'شرط الدولة الأولى بالرعاية', 'شرط الدولى [الدولة] الأولى بالرعاية');
};
