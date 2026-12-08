/* جولة التصحيح بالمكبَّرة (الدفعة 5) على l31–l32: عنوان المادة 108 «للإضرار» بهمزة تحت الألف كما في المكبَّرة (يُرجع ما غيّرته b5-crops-c11-2)،
   و«إن تَيسر» بفتحة على التاء في نص المادة 109 كما في المكبَّرة. */
module.exports = (ch, H) => {
  let t108 = 0, tys = 0;
  const fx = (s) => {
    if (typeof s !== 'string') return s;
    if (s === 'المادة 108: الفسخ للاضرار بالزوجة') { t108++; s = 'المادة 108: الفسخ للإضرار بالزوجة'; }
    if (s.includes('أهلَيْهِما إن تيسر،')) { tys++; s = s.replace('أهلَيْهِما إن تيسر،', 'أهلَيْهِما إن تَيسر،'); }
    return s;
  };
  const walk = (v) => {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = fx(v[i]); else walk(v[i]); } return; }
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (typeof v[k] === 'string') v[k] = fx(v[k]); else walk(v[k]); }
  };
  walk(H.lesson('l31')); walk(H.lesson('l32'));
  if (t108 !== 1) throw new Error('title 108 matches: ' + t108);
  if (tys !== 1) throw new Error('tayassar matches: ' + tys);
};
