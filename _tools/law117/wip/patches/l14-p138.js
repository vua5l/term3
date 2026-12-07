/* موضع السقط المحتمل في ص138 («ولم يطلبها هو إلى بيته وامتنعت بغير حق»): على قاعدة الملحق، كموضع ص141.
   تنبيه «كذا في المطبوع» بعد القائمة، وحذف البطاقة المبنية عليه، وإخراجه من نقطة المقالي. */
module.exports = (ch, H) => {
  const l = H.lesson('l14');
  const KEY = 'ولم يطلبها هو إلى بيته';
  const i = l.summary.findIndex((b) => b.t === 'list' && (b.items || []).some((x) => String(x).includes(KEY)));
  if (i < 0) throw new Error('list not found');
  if (l.summary[i + 1] && l.summary[i + 1].t === 'note' && String(l.summary[i + 1].x).includes('كذا في المطبوع')) throw new Error('note already there');
  l.summary.splice(i + 1, 0, { t: 'note', pg: '138',
    x: 'كذا في المطبوع. وظاهر الثالثة «وامتنعت بغير حق» يعارض ما في ص139 من أن النشوز يُسقط النفقة، فلعل في المطبوع سقطاً. والذي يوافق قاعدة الكتاب: أن امتناعها بغير حق نشوزٌ يُسقط نفقتها، وأن امتناعها بحق، كأن تمتنع حتى تقبض مهرها الحالّ (المادة 43)، لا يُسقطها.' });
  H.del('l14k1');
  const e = H.find('l14e1');
  const p = e.points.find((x) => String(x.x).includes(KEY));
  if (!p) throw new Error('essay point not found');
  p.x = 'نفقتها في ماله حفاظاً على كرامتها، حتى لو كانت موسرة، أو مختلفة معه في الدين.';
};
