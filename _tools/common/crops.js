#!/usr/bin/env node
/* القصاصات المجمّعة للمدقق المستقل: يقصّ موضع كل نص منقول من صورة صفحته بدقتها الكاملة، بضع قصاصات في الصورة الواحدة، بلا تصغير.
   المدقق لا يحمل صور الصفحات: يقرأ الصور المجمّعة وفهرسه، ويكتب حكمه في ملف الأحكام. وما لم يتضح يُعرض وحده مكبّراً بـ --zoom.
   موضع النص تدلّ عليه القراءات الآلية لصفحته، وما خالفته فيه قراءة يُكتب في الفهرس ويُخطّ تحته بالأحمر. والحكم للصورة وحدها.
   ثلاثة استعمالات، ويجتمع الأولان:
     node _tools/common/crops.js <الرمز> <مجلد العمل> <مجلد الإخراج> --chapter <فصل.js ...>
         كل نص حرفي في ملف فصل أو جزء منه (كتل q وتعريفاتها، وبطاقات التعريف بنص الكتاب)، بمعرّفاته في show.js: l7.s3.
     node _tools/common/crops.js <الرمز> <مجلد العمل> <مجلد الإخراج> --list <ملف>
         نصوص بصفحاتها، سطر لكل نص «الصفحة | النص» أو «المعرّف | الصفحة | النص»: ما نُقل من أرقام وتواريخ وأرقام مواد وألفاظ أجنبية، واقتباسات بنود جيمني والمراجع.
     node _tools/common/crops.js <الرمز> <مجلد العمل> <مجلد الإخراج> --zoom <الكتاب.pdf> <معرّف ...>
         الموضع كله بدقة التكبير (scan.zoom)، لما لم يتضح في الصور المجمّعة: صورة لكل معرّف، أو أكثر إن كان أعرض أو أطول مما تسعه.
   --per عدد الصور لكل مدقق (20): تُقسم الصور بين المدققين عند حدّ لا يمتد عليه معرّف بين صورتين، ولكل مدقق فهرسه index-NNN.md.
   --seed <ملف المفتاح> أخطاء مدسوسة لقياس المدققين: قصاصة موضع من صور مدقق تُعاد في صور مدقق آخر بمعرّف جديد ونص أُفسد فيه شيء واحد
       (رقم، أو نقطة حرف، أو ترتيب إحالة، أو أداة ساقطة، أو همزة). لا يُمسّ نص حقيقي ولا محتوى الموقع، والمفتاح خارج مجلد الإخراج.
       و--seeds عددها لكل مدقق (3). ثم verdicts.js يقول ما التُقط منها وما فات.
   --width عرض الصورة (1100) و--pixels أقصى عدد نقاطها (1150000): ما زاد عليهما يصغّره قارئ الصور فتضيع الدقة.
   مجلد العمل ما كتبته pages.js. ومجلد الإخراج خارج المستودع. يكتب: sheet-001.png … وindex.md وindex-NNN.md وcrops.json وverdicts.template.tsv. */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const C = require('./ocrlib');
const L = C.L;

const { rest, flags } = L.args(process.argv.slice(2), { list: 1, chapter: 'many', zoom: 1, width: 1, pixels: 1, per: 1, seed: 1, seeds: 1 });
if (rest.length < 3 || !(flags.list || flags.chapter || flags.zoom)) L.die('usage: node _tools/common/crops.js <code> <work dir> <out dir> --chapter <chapter.js ...> | --list <file> [--per 20] [--seed <key file>] | --zoom <book.pdf> <id ...>');
const S = L.loadSubject(rest[0]);
const WORK = path.resolve(rest[1]), OUT = path.resolve(rest[2]);
const inside = (p, dir) => p === dir || p.startsWith(dir + path.sep);
if (inside(OUT, L.REPO)) L.die('the out dir must be outside the repository (crops are pieces of the book): ' + OUT);
fs.mkdirSync(OUT, { recursive: true });
const W = +(flags.width || 1100), PIXELS = +(flags.pixels || 1150000), LABEL = 28;
const HMAX = Math.min(1560, Math.floor(PIXELS / W));
const PER = Math.max(1, +(flags.per || 20)), SEEDS = Math.max(0, +(flags.seeds === undefined ? 3 : flags.seeds));

const draw = (job) => {
  const jf = path.join(OUT, '.job.json');
  fs.writeFileSync(jf, JSON.stringify(job));
  const r = spawnSync('python3', ['-I', path.join(__dirname, 'crops_draw.py'), jf], { encoding: 'utf8' });
  fs.unlinkSync(jf);
  if (r.error) L.die('NOT RUN: python3 is not installed', 3);
  if (r.status === 3) L.die((r.stdout || '').trim(), 3);
  if (r.status !== 0) L.die('crops_draw.py failed: ' + ((r.stderr || '').trim().split('\n').pop() || r.stdout));
};
const pageCache = {};
const pageOf = (p) => {
  if (pageCache[p] !== undefined) return pageCache[p];
  const pr = C.pageReadings(S, WORK, p);
  if (!pr || !pr.img) return (pageCache[p] = null);
  const rd = pr.R[0], hs = rd.toks.map((t) => t.box.h).sort((a, b) => a - b);
  return (pageCache[p] = { img: pr.img, rd, lh: hs.length ? hs[hs.length >> 1] : Math.round(S.scan.dpi / 6), w: rd.page ? rd.page.w : 0, h: rd.page ? rd.page.h : 0 });
};
/* مستطيلات القصّ لموضع: قصاصة واحدة حول الكلمة بعرض الصورة، أو بلاطات متداخلة من اليمين إلى اليسار إن كان أعرض أو أطول */
function rects(pg, box) {
  const pad = Math.round(1.1 * pg.lh), maxH = HMAX - LABEL;
  const y0 = Math.max(0, box.y - pad), y1 = Math.min(pg.h || 1e9, box.y + box.h + pad);
  const xs = [], ys = [];
  if (box.w + 80 <= W) {
    const cx = box.x + box.w / 2;
    xs.push(Math.round(Math.max(0, Math.min((pg.w || 1e9) - W, cx - W / 2))));
  } else {
    for (let x1 = Math.min(pg.w || 1e9, box.x + box.w + 40); ; x1 -= W - 100) { xs.push(Math.max(0, x1 - W)); if (x1 - W <= box.x - 40) break; }
  }
  if (y1 - y0 <= maxH) ys.push([y0, y1]);
  else for (let y = y0; ; y += maxH - 60) { ys.push([y, Math.min(y1, y + maxH)]); if (y + maxH >= y1) break; }
  const out = [];
  ys.forEach(([a, b]) => xs.forEach((x) => out.push([x, a, x + W, b])));
  return out;
}

/* رسم الأرقام المتصلة بشرطة مائلة كما يعرضها الموقع، يُكتب للمدقق بعد النص فلا يحسبه في ذهنه */
const drawn = (text) => { const r = C.slashRefs(text); return r.length ? ' — تُرسم أرقام الشرطة من اليسار إلى اليمين: ' + r.map((x) => x.vis.join(' ثم ')).join(' · ') : ''; };

/* --- الفهرس: طريقة العمل ومعيار المقابلة، ثم نصوص كل صورة --- */
/* ما يخص المادة: بنود قسم «معيار المدقق» في ملحقها، بجوار ملف إعداداتها */
function subjectStandard() {
  const f = path.join(path.dirname(S.file), 'APPENDIX.md');
  if (!fs.existsSync(f)) return [];
  const m = /^## معيار المدقق[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(fs.readFileSync(f, 'utf8'));
  return m ? m[1].split('\n').filter((l) => /^- /.test(l)) : [];
}
const own = subjectStandard();
const head = ['# قصاصات للمقابلة بالصورة — ' + S.name, '',
  'لكل قصاصة معرّفها في الشريط الرمادي فوقها. وفي كل سطر هنا النص المنقول إلى الموقع، ثم ما نبّهت إليه القراءة الآلية إن خالفته، وتحته في القصاصة خط أحمر.',
  'قابل المنقول بما في الصورة حرفاً بحرف (النقاط والهمزات خاصة، وكل كلمة ساقطة أو زائدة)، واكتب سطراً لكل معرّف في ملف الأحكام: «المعرّف <tab> ok أو wrong أو unclear <tab> ما في الصورة إن خالف المنقول».',
  'ok: المنقول مطابق للصورة · wrong: الصورة تخالف المنقول · unclear: لم يتضح، فيُطلب مكبّراً وحده، واذكر معه الكلمة التي لم تتضح. والقراءة الآلية تخطئ: الحكم للصورة وحدها.',
  'الحركات (الفتحة والضمة والكسرة والتنوين والشدة والسكون): حركة ظاهرة في الصورة خالفت المنقول أو سقطت منه wrong. وحركة لم تتبين لا تجعل الموضع unclear: اكتب ok واذكر كلمتها في العمود الثالث، إلا حركة تفرّق بين معنيين (مثل «مؤجِّر» و«مؤجَّر») فاكتبها unclear. والنص المشكول كله في الكتاب (آية أو حديث) إن نُقل بلا تشكيل فليس مخالفة: قابل حروفه وكلماته.',
  'الأرقام المتصلة بشرطة مائلة (إحالة جزء وصفحة، تاريخ): كُتب بعد نصها هنا كيف تُرسم في الموقع من اليسار إلى اليمين. قابل ذلك بالصورة: إن خالف ترتيبُ الأرقام حول الشرطة ما في الصورة فهو wrong، واختلاف المسافة وحده ليس مخالفة.']
  .concat(own.length ? ['وفي هذا الكتاب خاصة:'].concat(own) : []).concat(['']);

/* --- التكبير: الموضع كله بدقة التكبير، في صورة أو أكثر لكل معرّف --- */
if (flags.zoom) {
  const idx = path.join(OUT, 'crops.json');
  if (!fs.existsSync(idx)) L.die('no crops.json in ' + OUT + ': make the grouped crops first');
  const known = JSON.parse(fs.readFileSync(idx, 'utf8'));
  const ids = rest.slice(3);
  if (!ids.length) L.die('give the id(s) to zoom on');
  const k = S.scan.zoom / S.scan.dpi, sheets = [];
  const ZW = 1560, ZH = Math.min(1560, Math.floor(PIXELS / ZW));
  ids.forEach((id) => {
    const t = known[id];
    if (!t) L.die('unknown id: ' + id);
    const hi = path.join(OUT, '.zoom-p' + t.page);
    if (!fs.existsSync(hi + '.png')) {
      const pp = String(t.page - S.book.pdfOffset);
      const r = spawnSync('pdftoppm', ['-r', String(S.scan.zoom), '-gray', '-f', pp, '-l', pp, '-singlefile', '-png', path.resolve(flags.zoom), hi], { encoding: 'utf8' });
      if (r.error) L.die('NOT RUN: pdftoppm is not installed (poppler-utils)', 3);
      if (r.status !== 0 || !fs.existsSync(hi + '.png')) L.die('could not render page ' + t.page + ': ' + (r.stderr || '').trim());
    }
    const b = t.box, marks = (t.marks || []).map((m) => [Math.round(m[0] * k), Math.round(m[1] * k), Math.round(m[2] * k)]);
    /* الأعمدة: قصاصة واحدة حول الموضع إن وسعته، وإلا بلاطات متداخلة من اليمين إلى اليسار تغطيه كله */
    const xs = [];
    if ((b.w + 0.5 * t.lh) * k <= ZW) {
      const width = Math.min(ZW, Math.max(600, Math.round((b.w + 6 * t.lh) * k)));
      xs.push([Math.max(0, Math.round((b.x + b.w / 2) * k - width / 2)), width]);
    } else {
      const right = Math.round((b.x + b.w + t.lh) * k), left = Math.round((b.x - t.lh) * k), step = ZW - Math.round(4 * t.lh * k);
      for (let x1 = right; ; x1 -= step) { xs.push([Math.max(0, x1 - ZW), ZW]); if (x1 - ZW <= left) break; }
    }
    /* الصفوف: الموضع بسطر إلا خُمساً فوقه وتحته، وما طال قُسم بتداخل سطر */
    const top = Math.max(0, Math.round((b.y - 0.8 * t.lh) * k)), bot = Math.round((b.y + b.h + 0.8 * t.lh) * k), maxH = ZH - LABEL, ys = [];
    if (bot - top <= maxH) ys.push([top, bot]);
    else for (let y = top; ; y += maxH - Math.round(1.2 * t.lh * k)) { ys.push([y, Math.min(bot, y + maxH)]); if (y + maxH >= bot) break; }
    const tiles = [];
    ys.forEach(([a, c]) => xs.forEach(([x, w]) => tiles.push({ w, rect: [x, a, x + w, c] })));
    /* القطع المتتالية تُجمع في صورة ما وسعتها بلا تصغير */
    const outs = [];
    let cur = null;
    tiles.forEach((tl, n) => {
      const h = LABEL + (tl.rect[3] - tl.rect[1]);
      if (cur && (cur.height + h > ZH || cur.width !== tl.w)) { outs.push(cur); cur = null; }
      if (!cur) cur = { width: tl.w, height: 0, crops: [] };
      cur.crops.push({ label: id + (tiles.length > 1 ? ' (' + (n + 1) + '/' + tiles.length + ')' : '') + '  p' + t.page + '  x' + k, img: hi + '.png', rect: tl.rect,
        marks: marks.filter((m) => m[1] >= tl.rect[1] && m[1] <= tl.rect[3] && m[2] > tl.rect[0] && m[0] < tl.rect[2]) });
      cur.height += h;
    });
    if (cur) outs.push(cur);
    const base = 'zoom-' + id.replace(/[^0-9A-Za-z._-]/g, '_');
    fs.readdirSync(OUT).filter((f) => f === base + '.png' || (f.startsWith(base + '-') && /^-\d+\.png$/.test(f.slice(base.length)))).forEach((f) => fs.unlinkSync(path.join(OUT, f)));
    outs.forEach((o, n) => sheets.push({ id, out: path.join(OUT, base + (outs.length > 1 ? '-' + (n + 1) : '') + '.png'), width: o.width, crops: o.crops }));
  });
  draw({ sheets: sheets.map((s) => ({ out: s.out, width: s.width, crops: s.crops })) });
  fs.readdirSync(OUT).filter((f) => /^\.zoom-p\d+\.png$/.test(f)).forEach((f) => fs.unlinkSync(path.join(OUT, f)));
  /* فهرس الجولة لمدققها: الرأس نفسه، ثم لكل معرّف صوره ونصه. وأحكامه في verdicts-zoom.tsv بالمعرّفات نفسها */
  const zl = head.concat(['صورك مكبّرة: ' + sheets.map((s) => path.basename(s.out)).join(' ') + '. وأحكامك في verdicts-zoom.tsv، بالمعرّفات نفسها.', '']);
  ids.forEach((id) => { const mine = sheets.filter((s) => s.id === id).map((s) => path.basename(s.out)); zl.push('## ' + mine.join(' '), '- ' + id + ' · ص ' + known[id].page + ' · «' + (known[id].text || '') + '»' + drawn(known[id].text), ''); });
  fs.writeFileSync(path.join(OUT, 'index-zoom.md'), zl.join('\n'));
  console.log('zoomed crops (' + S.scan.zoom + ' dpi): ' + sheets.map((s) => path.basename(s.out)).join(' ') + ' · index-zoom.md');
  process.exit(0);
}

/* --- المواضع --- */
let targets = [];
const skipped = [];
const noteOf = (t) => (t.piece || '') + '«' + t.text + '»' + drawn(t.text) + (t.warn ? ' — انتبه: ' + t.warn : '');
/* نص منقول بصفحته (رقم أو مدى «130–131»): تدلّ القراءات الآلية على موضعه في صورة صفحته، وعلى ما خالفته فيه. والنص العابر إلى صفحة تالية قصاصتان */
function addQuote(id, pages, text) {
  if (!L.span(pages) || !text) { skipped.push(id + ' (no page or no text)'); return; }
  const r = C.checkQuote(S, WORK, pages, text);
  if (!r.found) { skipped.push(id + ' (' + (r.unready ? 'page ' + r.unready.join(', ') + ' has no image in the work dir' : r.why + ': pass a few distinctive words of it') + ')'); return; }
  const warn = r.flags.map(C.say).join('؛ ');
  r.pieces.forEach((pc, n) => targets.push({ id: r.pieces.length > 1 ? id + '~' + (n + 1) : id, page: pc.page, box: pc.box, marks: pc.marks, flagged: r.flags.length, text, warn,
    whole: r.pieces.length === 1, piece: r.pieces.length > 1 ? '(قصاصة ' + (n + 1) + ' من ' + r.pieces.length + ') ' : '' }));
}
if (flags.list) fs.readFileSync(flags.list, 'utf8').split('\n').forEach((ln, n) => {
  if (!ln.trim() || ln.trim().startsWith('#')) return;
  const c = ln.split('|').map((x) => x.trim());
  if (c.length >= 3) addQuote(c[0], c[1], c.slice(2).join('|')); else addQuote('q' + (n + 1), c[0], c.slice(1).join('|'));
});
/* ملف فصل أو جزء منه: كل نص حرفي فيه (كتلة q، وبطاقة تعريف بنص الكتاب، وخانة defs) بمعرّفه في show.js */
(flags.chapter || []).forEach((f) => {
  const ch = L.loadChapter(S, f);
  (ch.lessons || []).forEach((l) => {
    (l.summary || []).forEach((b, n) => { if (b && b.t === 'q') addQuote(l.id + '.s' + (n + 1), b.pg, L.isDefBlock(b) ? L.defFull(b) : b.x); });
    (l.cards || []).forEach((k) => { if (k.type === 'def' && k.bk === true && !k.auto) addQuote(k.id, k.pg, k.back); });
  });
  (ch.defs || []).forEach((d, n) => addQuote(ch.id + '.d' + (n + 1), d.pg, d.parts.join(' ')));
});
targets.sort((a, b) => a.page - b.page || a.box.y - b.box.y);

/* --- التجميع في صور --- */
const sheetNo = (name) => +/(\d+)/.exec(name)[1];
const sheetName = (n) => 'sheet-' + String(n).padStart(3, '0') + '.png';
function layout(list) {
  const sheets = [], index = {}, missing = [];
  let cur = null;
  const flush = () => { if (cur && cur.crops.length) sheets.push(cur); cur = null; };
  list.forEach((t) => {
    t.done = false;
    const pg = pageOf(t.page);
    if (!pg) { missing.push(t.id + ' (page ' + t.page + ' has no image in the work dir)'); return; }
    const rs = rects(pg, t.box);
    /* خط أحمر تحت كل كلمة نبّهت إليها القراءة الآلية */
    const marks = (t.marks || []).map((b) => [b.x, Math.min(b.y + b.h + Math.round(0.25 * pg.lh), (pg.h || 1e9) - 2), b.x + b.w]);
    index[t.id] = { page: t.page, box: t.box, lh: pg.lh, marks, sheets: [], text: t.text };
    rs.forEach((r, n) => {
      const h = LABEL + (r[3] - r[1]);
      if (cur && cur.height + h > HMAX) flush();
      if (!cur) cur = { out: path.join(OUT, sheetName(sheets.length + 1)), width: W, height: 0, crops: [], ids: [] };
      cur.crops.push({ label: t.id + (rs.length > 1 ? ' (' + (n + 1) + '/' + rs.length + ')' : '') + '  p' + t.page, img: pg.img, rect: r, marks: marks.filter((m) => m[1] >= r[1] && m[1] <= r[3] && m[2] > r[0] && m[0] < r[2]) });
      cur.height += h;
      if (!cur.ids.includes(t.id)) cur.ids.push(t.id);
      const nm = path.basename(cur.out);
      if (!index[t.id].sheets.includes(nm)) index[t.id].sheets.push(nm);
    });
    t.done = true; t.tiles = rs.length;
  });
  flush();
  return { sheets, index, missing };
}
/* تقسيم الصور بين المدققين: نحو PER صورة لكل واحد، عند أقرب حدّ لا يمتد عليه معرّف بين صورتين، فلا يحكم مدققان على معرّف واحد */
function split(lay, fixed) {
  const n = lay.sheets.length;
  if (!n) return [];
  const unsafe = new Set();
  Object.keys(lay.index).forEach((id) => { const s = lay.index[id].sheets.map(sheetNo); for (let b = Math.min(...s); b < Math.max(...s); b++) unsafe.add(b); });
  const v = Math.min(n, fixed || Math.max(1, Math.ceil(n / (PER * 1.2)))), cuts = [];
  for (let j = 1; j < v; j++) {
    let b = Math.round(j * n / v), d = 0;
    while (unsafe.has(b + d) && unsafe.has(b - d)) d++;
    b = unsafe.has(b + d) ? b - d : b + d;
    if (b > (cuts.length ? cuts[cuts.length - 1] : 0) && b < n) cuts.push(b);
  }
  const out = [];
  let a = 1;
  cuts.concat([n]).forEach((b) => { out.push({ from: a, to: b }); a = b + 1; });
  return out;
}

/* --- الأخطاء المدسوسة --- */
const DOTS = { ب: 'ت', ت: 'ب', ث: 'ت', ن: 'ت', ي: 'ب', ج: 'خ', ح: 'ج', خ: 'ح', د: 'ذ', ذ: 'د', ر: 'ز', ز: 'ر', س: 'ش', ش: 'س', ص: 'ض', ض: 'ص', ط: 'ظ', ظ: 'ط', ع: 'غ', غ: 'ع', ف: 'ق', ق: 'ف' };
const DIG = '8758929136';                 /* الرقم الذي يُبدَّل به كل رقم من 0 إلى 9 */
const KINDS = ['order', 'digit', 'dots', 'drop', 'hamza'];
function rng(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/* يُفسد في النص شيئاً واحداً من نوع kind، أو يردّ null إن لم يكن فيه ما يُفسد منه. was ما كان، وto ما صار.
   sib (اختياري): لكل رسم بلا نقاط كلمات الدفعة التي تشترك فيه، فتُبدَّل الكلمة بأختها في الرسم (مثل «يطلق» و«تطلق»): خطأ لا يكشفه إلا النظر */
function mutate(text, kind, rnd, sib) {
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const put = (at, len, to) => text.slice(0, at) + to + text.slice(at + len);
  let m;
  if (kind === 'order') {                  /* ترتيب رقمي الإحالة */
    const r = C.slashRefs(text).filter((x) => x.nums.length === 2 && x.nums[0] !== x.nums[1]);
    if (!r.length) return null;
    const x = pick(r), src = text.substr(x.at, x.raw.length), p = /^([0-9٠-٩]+)([^0-9٠-٩]+)([0-9٠-٩]+)$/.exec(src);
    return p ? { now: put(x.at, src.length, p[3] + p[2] + p[1]), was: src, to: p[3] + p[2] + p[1] } : null;
  }
  if (kind === 'digit') {                  /* رقمان متجاوران يتبادلان، أو رقم يُبدَّل */
    const runs = [], re = /[0-9٠-٩]+/g;
    while ((m = re.exec(text))) runs.push(m);
    if (!runs.length) return null;
    const x = pick(runs), s = x[0], lat = L.toLatin(s);
    let to = null;
    for (let i = 0; i + 1 < s.length && !to; i++) if (lat[i] !== lat[i + 1] && !(i === 0 && lat[1] === '0')) to = s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2);
    if (!to) { const i = Math.floor(rnd() * s.length), d = DIG[+lat[i]]; to = s.slice(0, i) + (/[٠-٩]/.test(s[i]) ? '٠١٢٣٤٥٦٧٨٩'[+d] : d) + s.slice(i + 1); }
    return { now: put(x.index, s.length, to), was: s, to };
  }
  if (kind === 'dots') {                   /* كلمة بأختها في الرسم من كلمات الدفعة، وإلا فنقط حرف في وسط كلمة */
    const bare = [], ws = [], re = /[ء-ي]{3,}/g, MARK = /[\u064B-\u0652\u0670]/;
    while ((m = re.exec(text))) { if (!MARK.test(text[m.index + m[0].length] || '') && !MARK.test(text[m.index - 1] || '')) bare.push(m); }
    const twins = [];
    bare.forEach((x) => ((sib && sib[C.skel(x[0])]) || []).forEach((o) => { if (o !== x[0] && o.length === x[0].length) twins.push([x.index, x[0], o]); }));
    if (twins.length) { const [at, w, to] = pick(twins); return { now: put(at, w.length, to), was: w, to }; }
    bare.forEach((x) => { if (x[0].length >= 4) for (let i = 1; i < x[0].length - 1; i++) if (DOTS[x[0][i]]) { ws.push([x.index, x[0], i]); break; } });
    if (!ws.length) return null;
    const [at, w, i] = pick(ws), to = w.slice(0, i) + DOTS[w[i]] + w.slice(i + 1);
    return { now: put(at, w.length, to), was: w, to };
  }
  if (kind === 'drop') {                   /* أداة تسقط من وسط النص */
    const parts = text.split(/(\s+)/), idx = [];
    for (let i = 2; i < parts.length - 2; i += 2) if (C.PARTICLES.has(C.clean(parts[i]).replace(/[^ء-ي]/g, ''))) idx.push(i);
    if (!idx.length) return null;
    const i = pick(idx), was = parts[i];
    parts.splice(i, 2);
    return { now: parts.join(''), was, to: '' };
  }
  if (kind === 'hamza') {                  /* «أن» و«إن» وما اتصل بهما: كلتاهما كلمة، فلا يكشف الخطأ إلا النظر */
    const hs = [], re = /(^|[\s«(])([وف]?)([أإ])(ن(?:ه|ها|هم|هما|هن|ك|ني|نا)?)(?=$|[\s،.؛:»)])/g;
    while ((m = re.exec(text))) hs.push([m.index + m[1].length + m[2].length, m[2] + m[3] + m[4]]);
    if (!hs.length) return null;
    const [at, w] = pick(hs), h = text[at] === 'أ' ? 'إ' : 'أ';
    return { now: put(at, 1, h), was: w, to: w.replace(/[أإ]/, h) };
  }
  return null;
}
/* يزيد على المواضع قصاصات مدسوسة: لكل مدقق SEEDS قصاصة من صور مدقق آخر (أو من النصف الآخر إن كان المدقق واحداً)، في وسط صوره.
   لا يُدسّ في موضع نبّهت القراءة الآلية إلى شيء فيه، ولا في نص عابر بين صفحتين، ولا في ما يأخذ أكثر من قصاصتين. */
function plant(list, lay, parts) {
  const rnd = rng(list.map((t) => t.id + t.text).join('|')), done = list.filter((t) => t.done);
  const chunkOf = (t) => parts.findIndex((p) => { const n = sheetNo(lay.index[t.id].sheets[0]); return n >= p.from && n <= p.to; });
  let zones;
  if (parts.length > 1) zones = parts.map((p, c) => ({ of: done.filter((t) => chunkOf(t) === c), n: SEEDS }));
  else { const h = done.length >> 1; zones = [{ of: done.slice(0, h), n: Math.ceil(SEEDS / 2) }, { of: done.slice(h), n: Math.floor(SEEDS / 2) }]; }
  const ok = (t) => !t.flagged && t.whole && t.tiles <= 2 && C.words(t.text).length >= 3;
  let next = Math.max(0, ...list.map((t) => (/^q(\d+)$/.exec(t.id) || [0, 0])[1]).map(Number), list.length) + 1;
  const taken = new Set(list.map((t) => t.id)), key = {}, add = [], sib = {};
  list.forEach((t) => C.words(t.text).forEach((w) => { if (w.k === 'ar' && w.w.length >= 3) { const a = (sib[w.sk] = sib[w.sk] || []); if (!a.includes(w.w)) a.push(w.w); } }));
  const shuffled = (a) => { const o = a.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)), x = o[i]; o[i] = o[j]; o[j] = x; } return o; };
  zones.forEach((z, c) => {
    if (z.of.length < 8) return;                                      /* صور قليلة: لا يُدسّ فيها */
    const from = zones[(c + 1) % zones.length].of, edge = Math.floor(from.length / 10);
    const pool = from.slice(edge, from.length - edge).filter(ok);      /* لا من طرف صور المدقق الآخر: قد ينتقل الطرف إلى صور هذا بعد الدسّ */
    for (let k = 0; k < z.n && pool.length; k++) {
      let made = null, src = null;
      for (let j = 0; j < KINDS.length && !made; j++) {              /* الأنواع بالدور، ولكل نوع أول موضع يصلح له */
        const kind = KINDS[(add.length + j) % KINDS.length];
        for (const i of shuffled(pool)) { const r = mutate(pool[i].text, kind, rnd, sib); if (r && r.now !== pool[i].text) { made = Object.assign({ kind }, r); src = pool.splice(i, 1)[0]; break; } }
      }
      if (!made) break;
      while (taken.has('q' + next)) next++;
      const id = 'q' + next; taken.add(id);
      const after = z.of[Math.floor((0.2 + 0.6 * rnd()) * z.of.length)];
      add.push({ after, t: { id, page: src.page, box: src.box, marks: [], flagged: 0, text: made.now, warn: '', whole: true, piece: '', seed: true } });
      key[id] = { from: src.id, kind: made.kind, was: made.was, to: made.to };
    }
  });
  const out = [];
  list.forEach((t) => { out.push(t); add.filter((a) => a.after === t).forEach((a) => out.push(a.t)); });
  return { list: out, key };
}

let lay = layout(targets), parts = split(lay), key = null;
if (flags.seed) {
  const kf = path.resolve(flags.seed);
  if (inside(kf, OUT)) L.die('the key file of the planted errors must be outside the crops dir, where no verifier reads it: ' + kf);
  if (inside(kf, L.REPO)) L.die('the key file must be outside the repository: ' + kf);
  const p = plant(targets, lay, parts);
  targets = p.list; key = p.key;
  const v = parts.length;
  lay = layout(targets); parts = split(lay, v);                        /* عدد المدققين كما كان قبل الدسّ */
  fs.mkdirSync(path.dirname(kf), { recursive: true });
  fs.writeFileSync(kf, JSON.stringify({ about: 'planted errors: copies of real spots with one thing spoiled in the text shown to the verifier. Never shown to a verifier.', seeds: key }, null, 1));
}
lay.missing.forEach((s) => skipped.push(s));
const { sheets, index } = lay;
fs.readdirSync(OUT).filter((f) => /^index-\d+\.md$/.test(f) || (/^sheet-\d+\.png$/.test(f) && sheetNo(f) > sheets.length)).forEach((f) => fs.unlinkSync(path.join(OUT, f)));
if (sheets.length) draw({ sheets: sheets.map((s) => ({ out: s.out, width: s.width, crops: s.crops.map((c) => ({ label: c.label, img: c.img, rect: c.rect, marks: c.marks })) })) });

const byId = {}; targets.forEach((t) => { byId[t.id] = t; });
const section = (s) => ['## ' + path.basename(s.out)].concat(s.ids.map((id) => { const t = byId[id]; return '- ' + id + ' · ص ' + t.page + ' · ' + noteOf(t); }), ['']);
fs.writeFileSync(path.join(OUT, 'index.md'), head.concat(...sheets.map(section)).join('\n'));
const plan = parts.map((p) => {
  const mine = sheets.slice(p.from - 1, p.to), tag = String(p.from).padStart(3, '0'), spots = new Set([].concat(...mine.map((s) => s.ids))).size;
  fs.writeFileSync(path.join(OUT, 'index-' + tag + '.md'), head.concat(['صورك: ' + sheetName(p.from) + ' إلى ' + sheetName(p.to) + ' (' + spots + ' موضعاً). وأحكامك في verdicts-' + tag + '.tsv.', ''], ...mine.map(section)).join('\n'));
  return '  verifier: ' + sheetName(p.from) + ' … ' + sheetName(p.to) + ' · index-' + tag + '.md · verdicts-' + tag + '.tsv · ' + spots + ' spot(s)';
});
fs.writeFileSync(path.join(OUT, 'crops.json'), JSON.stringify(index));
fs.writeFileSync(path.join(OUT, 'verdicts.template.tsv'), '# id\tok|wrong|unclear\twhat the image says\n' + targets.filter((t) => t.done).map((t) => t.id + '\t\t').join('\n') + '\n');
const tall = sheets.reduce((m, s) => Math.max(m, s.height), 0), real = targets.filter((t) => t.done && !t.seed);
console.log('crops: ' + real.length + ' spot(s) in ' + sheets.length + ' sheet(s), ' + W + ' px wide, tallest ' + tall + ' px, full resolution (' + S.scan.dpi + ' dpi)'
  + ' · flagged by the machine readings ' + real.filter((t) => t.flagged).length + (skipped.length ? ' · skipped ' + skipped.length : '') + ' · ' + OUT);
skipped.slice(0, 15).forEach((s) => console.log('  SKIPPED ' + s));
plan.forEach((l) => console.log(l));
if (key) console.log('  planted errors: ' + Object.keys(key).length + (Object.keys(key).length ? ' (their ids look like any other; the key is in ' + path.resolve(flags.seed) + ', never shown to a verifier)' : ' (too few spots to plant any)'));
