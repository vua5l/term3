#!/usr/bin/env node
/* يفحص «الزبدة» (law136/data/brief.js) ولا يكتب إلا دقائقها بخيار --minutes. يُشغَّل من جذر المستودع:
     node _tools/law136/brief-check.js             الفحص
     node _tools/law136/brief-check.js --minutes   يحسب دقائق كل درس له زبدة (قراءتها وأسئلته الظاهرة) ويكتبها في META.min، ثم يُعاد make-lessons.js
   يفحص: أن كل درس داخل المهام له زبدة، وأن ما بين «» فيها منقول حرفاً من ملخص الدرس الكامل أو بطاقاته أو جداول فصله،
   وأن كل رقم فيها وارد في درسه، وأن كل ref وكل سؤال في LESS موجود، وأن الدرس لا يبقى له أقل من ستة أسئلة ظاهرة. */
'use strict';
const fs = require('fs');
const vm = require('vm');
const D = 'law136/';
const ctx = { window: {} };
vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(D + f, 'utf8'), ctx, { filename: f });
run('config.js');
const cfg = ctx.window.LAW136_CONFIG;
cfg.chapters.forEach((c) => run('data/' + c + '.js'));
run('data/brief.js');
const B = ctx.window.LAW136_BRIEF, META = ctx.window.LAW136_BRIEF_META, LESS = ctx.window.LAW136_LESS;
const skip = new Set(), src = new Set(META.src || []);
Object.values(cfg.outSum || {}).forEach((g) => { if (g.skip) g.lessons.forEach((x) => skip.add(x)); });
const L = {}, Q = {};
ctx.window.LAW136.chapters.forEach((c) => c.lessons.forEach((l) => { L[l.id] = l; l.ch = c; (l.objective || []).forEach((q) => { Q[q.id] = q; }); }));

const norm = (s) => String(s).replace(/\s*\[[^\]]*\]/g, '').replace(/[ً-ْـ]/g, '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[إأآ]/g, 'ا').replace(/[^ء-يA-Za-z0-9%]+/g, ' ').trim();
const textOf = (o) => { let t = ''; (function w(x) { if (typeof x === 'string') t += ' ' + x; else if (Array.isArray(x)) x.forEach(w); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => { if (k !== 'ch') w(x[k]); }); })(o); return t; };
const errs = [], warn = [];
let total = 0;
const mins = {};
for (const id of Object.keys(L)) {
  const l = L[id], b = B[id];
  if (!b) { if (!skip.has(id)) errs.push(id + ': لا زبدة له وهو داخل المهام'); continue; }
  const full = norm(textOf(l)), chap = norm(textOf(l.ch.tables || []) + textOf(l.ch.night || []));
  let chars = 0;
  b.forEach((x) => {
    if (x.ref != null) { const r = (l.summary || []).find((s) => s.label === x.ref); if (!r) errs.push(id + ': ref غير موجود: ' + x.ref); else chars += r.x.length; return; }
    if (!['h', 'p', 'list'].includes(x.t)) errs.push(id + ': نوع كتلة غير معروف ' + x.t);
    const parts = [x.x, x.lead].concat(x.items || []).filter(Boolean);
    parts.forEach((s) => {
      chars += s.length;
      if ((s.match(/\*\*/g) || []).length % 2) errs.push(id + ': خط عريض غير مغلق: ' + s);
      if (src.has(id)) return;
      (s.match(/«[^«»]+»/g) || []).forEach((q) => { const n = norm(q.slice(1, -1)); if (full.indexOf(n) < 0 && chap.indexOf(n) < 0) errs.push(id + ': ليس بنصه في الدرس: ' + q); });
      (norm(s).match(/\d+/g) || []).forEach((n) => { if (!(new RegExp('(^|\\D)' + n + '(\\D|$)')).test(full)) warn.push(id + ': رقم غير وارد بصورته في الدرس: ' + n + ' ← ' + s.slice(0, 70)); });
    });
  });
  const shown = (l.objective || []).filter((q) => !LESS.includes(q.id)).length;
  if (!skip.has(id) && (l.objective || []).length && shown < 6) warn.push(id + ': بقي له ' + shown + ' أسئلة ظاهرة');
  mins[id] = Math.max(1, Math.round(chars / 420 + shown * 0.3));
  if (!skip.has(id)) total += mins[id];
}
LESS.forEach((q, i) => { if (!Q[q]) errs.push('LESS: سؤال غير موجود ' + q); if (LESS.indexOf(q) !== i) errs.push('LESS: مكرر ' + q); });
Object.keys(B).forEach((id) => { if (!L[id]) errs.push('زبدة لدرس غير موجود ' + id); });
if (process.argv.includes('--minutes')) {
  const f = D + 'data/brief.js', s = fs.readFileSync(f, 'utf8');
  const out = s.replace(/ min: \{[^}]*\}/, ' min: { ' + Object.keys(mins).filter((id) => !skip.has(id)).map((id) => id + ': ' + mins[id]).join(', ') + ' }');
  fs.writeFileSync(f, out); console.log('كُتبت الدقائق');
}
console.log('دروس لها زبدة: ' + Object.keys(B).length + '، دقائق ما هو داخل المهام: ' + total + '، أسئلة مطوية: ' + LESS.length + ' من ' + Object.keys(Q).length);
if (warn.length) console.log('تنبيهات:\n  ' + warn.join('\n  '));
if (errs.length) { console.log('أخطاء:\n  ' + errs.join('\n  ')); process.exit(1); }
console.log('الزبدة سليمة');
