/* مقابلة القصاصات (الدفعة 4) على l26: إحالة ابن القطان في حاشية ص209 على رسمها المرئي في الصورة «39/2». */
module.exports = (ch, H) => {
  const it = H.lesson('l26').summary[5].items;
  const re = /(?<!\d)2\/39(?!\d)/g;
  if ((it[2].match(re) || []).length !== 1) throw new Error('l26 ref 2/39 not as expected');
  it[2] = it[2].replace(re, '39/2');
};
