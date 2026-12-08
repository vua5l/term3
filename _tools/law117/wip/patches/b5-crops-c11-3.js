/* مقابلة القصاصات (الدفعة 5) على l33: «وطىء» ص249 بياء غير منقوطة قبل الهمزة كما في الصورة (q131). */
module.exports = (ch, H) => {
  let n = 0;
  const fx = (s) => (typeof s === 'string' && s.includes('متى قدر؛ وطيء')) ? (n++, s.replace('متى قدر؛ وطيء', 'متى قدر؛ وطىء')) : s;
  const walk = (v) => {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = fx(v[i]); else walk(v[i]); } return; }
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (typeof v[k] === 'string') v[k] = fx(v[k]); else walk(v[k]); }
  };
  walk(H.lesson('l33'));
  if (n !== 1) throw new Error('expected 1 match, got ' + n);
};
