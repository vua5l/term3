/* تقرير جيمني على الدفعة 3 (l20.s5): تعريفا اللعان لغة واصطلاحاً أعادهما الكتاب ص174 بنصهما الذي في المادة 24.
   لا يُكتبان تعريفاً (def) لئلا يتكررا في خانة التعريفات، بل كتلة q عادية في موضع الإحالة، نصها منسوخ من الجزء المنشور c3 حرفاً بحرف. */
const lib = require('/home/claude/term3/_tools/common/lib');

module.exports = (ch, H) => {
  const S = lib.loadSubject('law117');
  const c3 = lib.loadChapter(S, '/home/claude/term3/law117/data/c3.js');
  const defs = [];
  c3.lessons.forEach((l) => (l.summary || []).forEach((b) => { if (b.t === 'q' && b.def && b.def.fam === 'اللعان لغة، اللعان اصطلاحًا') defs.push(b); }));
  const pick = (term) => { const b = defs.find((d) => d.def.term === term); if (!b) throw new Error('c3: no definition ' + term); return b.x; };
  const lugha = pick('اللعان لغة'), istilah = pick('اللعان اصطلاحًا');
  if (lugha !== 'مصدر لاعن يلاعن بمعنى دعا باللعنة، واللعنة: الطرد والإبعاد') throw new Error('c3 linguistic definition differs: ' + lugha);
  if (istilah !== 'شهادات مؤكدات بأيمان من زوجين، مقرونة باللعن والغضب، قائمة مقام حد قذف أو تعزير في جانبه، أو حد زنى في جانبها') throw new Error('c3 technical definition differs: ' + istilah);

  const l = H.lesson('l20');
  const label = 'تعريف اللعان (سبق في المادة 24)';
  if (l.summary.some((b) => b.label === label)) throw new Error('already added');
  const h = l.summary.findIndex((b) => b.t === 'h' && b.x === 'تعريف اللعان لغة واصطلاحاً');
  const i = l.summary.findIndex((b) => b.t === 'p' && b.x.startsWith('أعاد الكتاب هنا تعريفي اللعان لغةً واصطلاحاً'));
  if (h < 0 || i !== h + 1) throw new Error('l20: the reference paragraph is not right after its heading');
  /* بعد العنوان «تعريف اللعان لغة واصطلاحاً» مباشرة، وقبل فقرة الإحالة التي تنتهي إلى تعريف ابن عرفة */
  l.summary.splice(i, 0, { t: 'q', label, pg: '174', x: lugha + '\n' + istilah });
};
