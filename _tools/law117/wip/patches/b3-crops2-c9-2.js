/* مقابلة القصاصات (ص194–196): تنوين «بمُحرَّمٍ» في نص المادة 80، وإحالات المراجع على رسمها في الصورة (الرقمان متصلان بترتيبهما المرئي). */
module.exports = (ch, H) => {
  const l = H.lesson('l23');
  const reps = [['بمُحرَّم.', 'بمُحرَّمٍ.'], ['سننه 1/271', 'سننه 271/1'], ['المحتاج 3/279', 'المحتاج 279/3'],
    ['المغني 7/289', 'المغني 289/7'], ['خنين 1/459', 'خنين 459/1'], ['النهى 3/127', 'النهى 127/3']];
  const n = {};
  const walk = (o) => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string') { let s = v; for (const [a, b] of reps) if (s.includes(a)) { s = s.split(a).join(b); n[a] = (n[a] || 0) + 1; } o[k] = s; } else if (v && typeof v === 'object') walk(v); } };
  walk(l);
  const miss = reps.filter(([a]) => !n[a]).map(([a]) => a);
  if (miss.length) throw new Error('not found: ' + miss.join(' '));
};
