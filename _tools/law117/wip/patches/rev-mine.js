/* بنود المراجعين 2 و7 و17 و21 بعد مقابلتها بالقصاصات (ص139 وص151 وص174 وص187). يُطبَّق على كل جزء، ويصنع فيه ما يخصّه. */
module.exports = (ch, H) => {
  const ids = ch.lessons.map((l) => l.id);
  const done = [];
  if (ids.includes('l17')) { // البند 2: جدول المدد للفصل c6
    const t = ch.tables.find((x) => x.nums === true);
    const i = t.rows.findIndex((r) => /أقصى مدة سابقة تُسمع عنها الدعوى بنفقة الزوجة/.test(r[0]));
    if (i < 0) throw new Error('item 2: anchor row not found');
    if (!t.rows.some((r) => /ثبوت نفقة الزوجة ديناً/.test(r[0]))) t.rows.splice(i + 1, 0, ['ثبوت نفقة الزوجة ديناً في ذمة الزوج', 'من وقت امتناعه عن الإنفاق، ما لم يكن نشوز مسقط لها', 'المادة 52 · ص139']);
    done.push(2);
  }
  if (ids.includes('l16')) { // البند 7
    const q = H.find('l16o8');
    if (!String(q.why).includes('وختم المؤلف جوابه')) throw new Error('item 7: phrase not found');
    q.why = q.why.replace('وختم المؤلف جوابه', 'وصدّر المؤلف جوابه');
    done.push(7);
  }
  if (ids.includes('l20')) { // البند 17
    const b = H.lesson('l20').summary.find((x) => /سبق في المادة 24/.test(x.label || ''));
    const [a, c] = b.x.split('\n');
    if (!a.startsWith('مصدر لاعن') || !c.startsWith('شهادات مؤكدات')) throw new Error('item 17: block changed');
    b.x = 'تعريف اللعان لغةً: ' + a + '\n' + 'واللعان في الاصطلاح: ' + c;
    done.push(17);
  }
  if (ids.includes('l22')) { // البند 21
    let n = 0;
    const walk = (o) => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === 'string' && v.includes('فتح القدير 3/462، ومواهب الجليل 5/268')) { o[k] = v.split('فتح القدير 3/462، ومواهب الجليل 5/268').join('فتح القدير 462/3، ومواهب الجليل 268/5'); n++; } else if (v && typeof v === 'object') walk(v); } };
    walk(H.lesson('l22'));
    if (!n) throw new Error('item 21: refs not found');
    done.push(21);
  }
  if (!done.length) throw new Error('nothing for this part');
};
