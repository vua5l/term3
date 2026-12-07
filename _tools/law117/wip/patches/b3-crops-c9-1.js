/* مقابلة القصاصات (ص187): الآية كما في الصورة إلى آخرها، لا مقطوعة داخل القوسين. */
module.exports = (ch, H) => {
  const l = H.lesson('l22');
  const a = '﴿ثم أوحينا إليك أن اتبع ملة إبراهيم حنيفا﴾', b = '﴿ثم أوحينا إليك أن اتبع ملة إبراهيم حنيفا وما كان من المشركين﴾';
  let n = 0;
  const walk = (o) => { for (const k of Object.keys(o)) { if (typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); n++; } else if (o[k] && typeof o[k] === 'object') walk(o[k]); } };
  walk(l);
  if (!n) throw new Error('verse not found');
};
