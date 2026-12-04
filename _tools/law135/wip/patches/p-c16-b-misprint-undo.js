// تراجع: الحرف بعد «ال» في «العربى» بحاشية ص 48 هو عين خط الحواشي نفسه في «العربية» (ص 48 ح) و«والعشرين» (ص 45 ح)، قوبلت الكلمات الثلاث مكبّرة جنباً إلى جنب؛ فلا خطأ مطبعي
const { rep } = require('/home/claude/term3/_tools/law135/helpers/rep.js');
module.exports = (ch, H) => {
  const L = H.lesson('l108');
  const b = L.summary.find((x) => x.t === 'list' && (x.items || []).some((s) => /الميثاق المربى \[العربى\]/.test(s)));
  if (!b) throw new Error('list not found');
  const i = b.items.findIndex((s) => /الميثاق المربى \[العربى\]/.test(s));
  rep(b.items, i, 'الميثاق المربى [العربى] لحقوق الإنسان', 'الميثاق العربى لحقوق الإنسان');
};
