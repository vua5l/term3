// ص 48 ح: المطبوع «الميثاق المربى» (مكبَّراً 600 نقطة، وبمقارنة «العربية» في السطر نفسه من الحاشية)، والصواب مطبوع في ص 46 «الميثاق العربى لحقوق الإنسان»
const { rep } = require('/home/claude/term3/_tools/law135/helpers/rep.js');
module.exports = (ch, H) => {
  const L = H.lesson('l108');
  const b = L.summary.find((x) => x.t === 'list' && (x.items || []).some((s) => /تطبيق الميثاق العربى لحقوق الإنسان/.test(s)));
  if (!b) throw new Error('list not found');
  const i = b.items.findIndex((s) => /تطبيق الميثاق العربى لحقوق الإنسان/.test(s));
  rep(b.items, i, 'الميثاق العربى لحقوق الإنسان', 'الميثاق المربى [العربى] لحقوق الإنسان');
};
