/* مقابلة القصاصات (الدفعة 4) على l28: إحالات المراجع على رسمها المرئي في الصورة كما أثبتته أحكام المدققين
   (ما وافق سطرَ القائمة كُتب بصورته بمسافته، و«335/5» كما وصف المدقق الصورة)، في كل موضع من الدرس. */
module.exports = (ch, H) => {
  const map = { '6/171': '6/ 171', '3/156': '3/ 156', '1/386': '1/ 386', '5/268': '5/ 268', '10/3': '10/ 3', '7/457': '7/ 457', '10/267': '10/ 267', '5/335': '335/5', '7/374': '7/ 374', '22/5': '22/ 5', '22/13': '22/ 13', '12/134': '12/ 134', '12/171': '12/ 171', '22/6': '22/ 6' };
  const seen = {};
  const re = /(?<!\d)(\d+)\/(\d+)(?!\d)/g;
  const fx = (s) => typeof s !== 'string' ? s : s.replace(re, (m) => { if (map[m]) { seen[m] = (seen[m] || 0) + 1; return map[m]; } return m; });
  const walk = (v) => {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = fx(v[i]); else walk(v[i]); } return; }
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (typeof v[k] === 'string') v[k] = fx(v[k]); else walk(v[k]); }
  };
  walk(H.lesson('l28'));
  const miss = Object.keys(map).filter((k) => !seen[k]);
  if (miss.length) throw new Error('not found: ' + miss.join(' '));
};
