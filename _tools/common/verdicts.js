#!/usr/bin/env node
/* حصيلة أحكام مدققي القصاصات، بعد أن يفرغوا وقبل أي تصحيح. يقرأ crops.json وكل verdicts-*.tsv في مجلد القصاصات، ويطبع:
     - عدد المواضع وأحكامها لكل مدقق، وما بقي بلا حكم، وما حكم عليه مدققان بحكمين.
     - ما ثبت خطؤه (wrong) بوصف المدقق، ليُصحَّح من الصورة. وما لم يتضح (unclear) مع أمر تكبيره.
     - الأخطاء المدسوسة (--seed ملف المفتاح الذي كتبته crops.js): كم التُقط منها، ومن فاته شيء منها تُعاد صوره عند مدقق آخر.
     - إحالات المحتوى (--refs جزء.js ...): كل أرقام متصلة بشرطة مائلة في محتوى الجزء تُقابل بما حُكم عليه ok من النصوص المقصوصة،
       برسمها في السطر العربي: REVERSED رسمها في المحتوى عكس المُقابَل · NOLIST ليست في نص مقصوص · LISTWRONG سطرها حُكم عليه wrong · UNVERIFIED سطرها بلا حكم ok.
       وما حُكم على سطره wrong ثم كُتب في المحتوى على غير رسم السطر، كما وصف المدقق الصورة في ملاحظته، يُعدّ مصحَّحاً ولا يُطبع.
   الاستعمال: node _tools/common/verdicts.js <الرمز> <مجلد القصاصات> [--seed <ملف المفتاح>] [--refs <جزء.js ...>] [--also <مجلد قصاصات آخر ...>]
   أحكام جولة التكبير في verdicts-zoom*.tsv بالمعرّفات نفسها، وتحلّ محل unclear وحده. و--also مجلدات قصاصات أخرى حُكم فيها (جولة تصحيح) تُضم نصوصها المُقابَلة لفحص الإحالات.
   يكتب verdicts.tsv (الحكم الأخير لكل موضع حقيقي). ويخرج بـ 1 إن فات مدققاً خطأ مدسوس، أو بقي موضع بلا حكم، أو تعارض حكمان، أو خالفت إحالة. */
'use strict';
const fs = require('fs');
const path = require('path');
const C = require('./ocrlib');
const L = C.L;

const { rest, flags } = L.args(process.argv.slice(2), { seed: 1, refs: 'many', also: 'many' });
if (rest.length < 2) L.die('usage: node _tools/common/verdicts.js <code> <crops dir> [--seed <key file>] [--refs <part.js ...>] [--also <crops dir ...>]');
const S = L.loadSubject(rest[0]);
const WORDS = ['ok', 'wrong', 'unclear'];

/* مجلد قصاصات: مواضعه، وأحكام الجولة الأولى لكل ملف، وأحكام جولة التكبير */
function readDir(dir) {
  const D = path.resolve(dir), kf = path.join(D, 'crops.json');
  if (!fs.existsSync(kf)) L.die('no crops.json in ' + D + ': make the crops first (crops.js)');
  const known = JSON.parse(fs.readFileSync(kf, 'utf8')), first = {}, zoom = {}, files = {}, bad = [], unknown = [], clash = [];
  fs.readdirSync(D).filter((f) => /^verdicts-.+\.tsv$/.test(f)).sort().forEach((f) => {
    const z = f.startsWith('verdicts-zoom');
    if (!z) files[f] = { ok: 0, wrong: 0, unclear: 0, ids: [] };
    fs.readFileSync(path.join(D, f), 'utf8').split('\n').forEach((ln, n) => {
      if (!ln.trim() || ln.startsWith('#')) return;
      const c = ln.split('\t'), id = (c[0] || '').trim(), v = (c[1] || '').trim().toLowerCase(), note = c.slice(2).join(' ').trim();
      if (!id || !WORDS.includes(v)) { bad.push(f + ':' + (n + 1) + ' «' + ln.slice(0, 60) + '»'); return; }
      if (!known[id]) { unknown.push(f + ': ' + id); return; }
      if (z) { zoom[id] = { v, note, file: f }; return; }
      if (first[id]) { if (first[id].v !== v) clash.push(id + ': ' + first[id].v + ' in ' + first[id].file + ', ' + v + ' in ' + f); return; }
      first[id] = { v, note, file: f }; files[f][v]++; files[f].ids.push(id);
    });
  });
  const last = {};
  Object.keys(first).forEach((id) => { last[id] = first[id].v === 'unclear' && zoom[id] && zoom[id].v !== 'unclear' ? zoom[id] : first[id]; });
  return { D, known, first, zoom, last, files, bad, unknown, clash };
}
const R = readDir(rest[1]);
let seeds = {};
if (flags.seed) {
  if (!fs.existsSync(flags.seed)) L.die('no key file: ' + flags.seed);
  seeds = JSON.parse(fs.readFileSync(flags.seed, 'utf8')).seeds || {};
}
const isSeed = (id) => Object.prototype.hasOwnProperty.call(seeds, id);
const ids = Object.keys(R.known), real = ids.filter((id) => !isSeed(id));
const count = (list, of, v) => list.filter((id) => of[id] && of[id].v === v).length;
const none = real.filter((id) => !R.first[id]);
let problems = 0;

console.log('verdicts: ' + real.length + ' spot(s) · ok ' + count(real, R.first, 'ok') + ' · wrong ' + count(real, R.first, 'wrong') + ' · unclear ' + count(real, R.first, 'unclear') + ' · no verdict ' + none.length
  + (Object.keys(R.zoom).length ? '  →  after the zoom pass: ok ' + count(real, R.last, 'ok') + ' · wrong ' + count(real, R.last, 'wrong') + ' · unclear ' + count(real, R.last, 'unclear') : ''));
Object.keys(R.files).forEach((f) => {
  const mine = R.files[f].ids, r = mine.filter((id) => !isSeed(id)), s = mine.filter(isSeed);
  console.log('  ' + f + ': ' + r.length + ' · ok ' + count(r, R.first, 'ok') + ' · wrong ' + count(r, R.first, 'wrong') + ' · unclear ' + count(r, R.first, 'unclear')
    + (s.length ? ' · planted ' + count(s, R.first, 'wrong') + '/' + s.length + ' caught' : ''));
});
const say = (title, list) => { if (list.length) { console.log(title); list.forEach((l) => console.log('  ' + l)); } };
say('BAD LINES (not «id <tab> ok|wrong|unclear <tab> note»):', R.bad); say('UNKNOWN IDS:', R.unknown); say('TWO VERDICTS:', R.clash);
say('NO VERDICT (' + none.length + '):', none.slice(0, 30).map((id) => id + ' · ' + R.known[id].sheets.join(' ')));
problems += R.bad.length + R.clash.length + none.length;

/* --- المدسوس --- */
const sids = Object.keys(seeds);
if (flags.seed) {
  const caught = sids.filter((id) => R.first[id] && R.first[id].v === 'wrong'), missed = sids.filter((id) => R.first[id] && R.first[id].v === 'ok');
  const open = sids.filter((id) => R.first[id] && R.first[id].v === 'unclear'), unseen = sids.filter((id) => !R.first[id]);
  console.log('PLANTED: ' + caught.length + ' of ' + sids.length + ' caught' + (open.length ? ' · left unclear ' + open.length : '') + (unseen.length ? ' · no verdict ' + unseen.length : '') + (missed.length ? ' · MISSED ' + missed.length : ''));
  missed.forEach((id) => {
    const k = seeds[id], f = R.first[id].file, sh = R.files[f].ids.map((x) => R.known[x].sheets).reduce((a, b) => a.concat(b), []).sort();
    console.log('  MISSED ' + id + ' (' + k.kind + ': «' + k.was + '» → «' + k.to + '») in ' + f + ' → this verifier passed a planted error: give ' + sh[0] + ' … ' + sh[sh.length - 1] + ' to another verifier');
  });
  problems += missed.length + unseen.length;
}

/* --- ما يُصحَّح وما يُكبَّر --- */
const line = (id, x) => id + ' · p' + R.known[id].page + (x.note ? ' · ' + x.note : '');
say('WRONG (correct each from the image, then apply.js):', real.filter((id) => R.last[id] && R.last[id].v === 'wrong').map((id) => line(id, R.last[id])));
const blur = real.filter((id) => R.last[id] && R.last[id].v === 'unclear');
say('UNCLEAR (zoom on them, then another verifier writes verdicts-zoom.tsv):', blur.map((id) => line(id, R.last[id])));
if (blur.length) console.log('  node _tools/common/crops.js ' + rest[0] + ' <work dir> ' + R.D + ' --zoom <book.pdf> ' + blur.join(' '));
say('OK WITH A NOTE (a mark left undecided, not chased):', real.filter((id) => R.last[id] && R.last[id].v === 'ok' && R.last[id].note).map((id) => line(id, R.last[id])));
fs.writeFileSync(path.join(R.D, 'verdicts.tsv'), '# id\tverdict\tnote\n' + real.filter((id) => R.last[id]).map((id) => id + '\t' + R.last[id].v + '\t' + R.last[id].note).join('\n') + '\n');

/* --- إحالات المحتوى --- */
if (flags.refs) {
  const pool = {};                                         /* مجموعة الأرقام ← ما قُصّ من نصوص فيها هذه الأرقام حول شرطة */
  const feed = (X, sd) => Object.keys(X.known).forEach((id) => {
    if (Object.prototype.hasOwnProperty.call(sd, id)) return;
    C.slashRefs(X.known[id].text).forEach((r) => { const k = r.nums.slice().sort().join(','); (pool[k] = pool[k] || []).push({ id, page: X.known[id].page, raw: r.raw, vis: r.vis.join(','), v: X.last[id] ? X.last[id].v : 'none', note: X.last[id] ? X.last[id].note : '' }); });
  });
  feed(R, seeds);
  (flags.also || []).forEach((d) => feed(readDir(d), {}));
  let n = 0, fixed = 0;
  const out = [];
  flags.refs.forEach((f) => {
    const ch = L.loadChapter(S, f), strs = [];
    const walk = (v, p) => {
      if (typeof v === 'string') { strs.push([p, v]); return; }
      if (Array.isArray(v)) { v.forEach((x, i) => walk(x, p + '[' + i + ']')); return; }
      if (v && typeof v === 'object') Object.keys(v).forEach((k) => { if (k !== 'id' && k !== 'pg' && k !== 'pages') walk(v[k], (typeof v.id === 'string' ? v.id : p) + '.' + k); });
    };
    walk(ch, path.basename(f));
    strs.forEach(([p, s]) => C.slashRefs(s).forEach((r) => {
      n++;
      const c = pool[r.nums.slice().sort().join(',')] || [], vis = r.vis.join(','), okc = c.filter((x) => x.v === 'ok');
      if (okc.some((x) => x.vis === vis)) return;
      const ctx = '«…' + L.toLatin(s).slice(Math.max(0, r.at - 26), r.at + r.raw.length).replace(/\s+/g, ' ') + '»';
      const show = (x) => ' ⇐ ' + x.id + ' p' + x.page + ' «' + x.raw + '» (' + x.v + ')';
      if (!c.length) out.push('NOLIST     ' + p + ' ' + ctx);
      else if (okc.length) out.push('REVERSED   ' + p + ' ' + ctx + show(okc[0]) + ': drawn ' + okc[0].vis.split(',').join(' then ') + ' from the left, the content draws ' + vis.split(',').join(' then '));
      else if (c.some((x) => x.v === 'wrong')) {
        /* صُحّح كما وصف المدقق الصورة: رسمه في المحتوى غير رسم السطر الخاطئ، وهو رسمٌ ذكره المدقق في ملاحظته للأرقام نفسها */
        const key = r.nums.slice().sort().join(','), bad = c.filter((x) => x.v === 'wrong');
        if (bad.some((x) => x.vis !== vis && C.slashRefs(x.note).some((t) => t.nums.slice().sort().join(',') === key && t.vis.join(',') === vis))) { fixed++; return; }
        out.push('LISTWRONG  ' + p + ' ' + ctx + show(bad[0]) + (bad[0].note ? ' :: ' + bad[0].note.slice(0, 160) : ''));
      }
      else out.push('UNVERIFIED ' + p + ' ' + ctx + show(c[0]));
    }));
  });
  console.log('refs in the content: ' + n + (fixed ? ' · corrected as the verifier described the image: ' + fixed : '') + ' · to look at: ' + out.length);
  out.forEach((l) => console.log('  ' + l));
  problems += out.length;
}
process.exit(problems ? 1 : 0);
