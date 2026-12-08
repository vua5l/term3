/* مقابلة القصاصات (الدفعة 5) على l31–l32:
   - إحالات «الجزء/ الصفحة» على رسمها المرئي في الصورة (الصفحة يساراً)، كما وصفها المدقق (q70–q73 وq76 وq97 وq101–q103 وq113 وq114 وq122 وq125).
   - عنوان المادة 108 بلفظ الكتاب «للاضرار» بلا همزة (q77)، و«أهلَيْهِما» بكسرة تحت الهاء في الموضعين في نص المادة 109 (q87). */
module.exports = (ch, H) => {
  const map = { '5/671': '5/ 671', '5/563': '5/ 563', '10/49': '10/ 49', '11/366': '11/ 366', '5/478': '5/ 478', '32/280': '32/ 280', '2/346': '2/ 346', '3/261': '3/ 261', '10/264': '10/ 264', '5/394': '5/ 394', '1/587': '1/ 587', '5/175': '5/ 175', '1/644': '1/ 644' };
  const seen = {};
  const re = /(?<![\d/])(\d+)\/(\d+)(?![\d/])/g;
  let t108 = 0, ahl = 0;
  const fx = (s) => {
    if (typeof s !== 'string') return s;
    s = s.replace(re, (m) => { if (map[m]) { seen[m] = (seen[m] || 0) + 1; return map[m]; } return m; });
    if (s === 'المادة 108: الفسخ للإضرار بالزوجة') { t108++; s = 'المادة 108: الفسخ للاضرار بالزوجة'; }
    if (s.includes('أهلَيْهما')) { ahl += s.split('أهلَيْهما').length - 1; s = s.split('أهلَيْهما').join('أهلَيْهِما'); }
    return s;
  };
  const walk = (v) => {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = fx(v[i]); else walk(v[i]); } return; }
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (typeof v[k] === 'string') v[k] = fx(v[k]); else walk(v[k]); }
  };
  walk(H.lesson('l31')); walk(H.lesson('l32'));
  if (ch.tables) walk(ch.tables);
  if (ch.night) walk(ch.night);
  const miss = Object.keys(map).filter((k) => !seen[k]);
  if (miss.length) throw new Error('refs not found: ' + miss.join(' '));
  if (t108 !== 1) throw new Error('title 108 matches: ' + t108);
  if (ahl !== 2) throw new Error('ahlayhima matches: ' + ahl);
};
