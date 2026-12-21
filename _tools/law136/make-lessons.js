#!/usr/bin/env node
/* يولّد lessons.json لموقع law136 من ملفات الفصول بترتيب config.js.
   ولا يكتب دروس مجموعات outSum التي فيها skip: true (التاريخي وما غاب عن الملخصات)، ويأخذ دقائق الزبدة من data/brief.js إن حمّله index.html.
   الاستعمال: node make-lessons.js <مجلد الموقع> [--check]
   --check: يقارن بالملف الحالي ولا يكتب. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = process.argv[2];
const check = process.argv.includes('--check');
if (!dir) { console.error('usage: node make-lessons.js <site folder> [--check]'); process.exit(2); }

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'config.js'), 'utf8'), ctx);
const cfg = ctx.window.LAW136_CONFIG;
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (const id of cfg.chapters) {
  const f = path.join(dir, 'data', id + '.js');
  if (!fs.existsSync(f)) { console.error('missing ' + f); process.exit(1); }
  if (html.indexOf('src="data/' + id + '.js"') < 0) { console.error('index.html does not load data/' + id + '.js'); process.exit(1); }
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
if (html.indexOf('src="data/brief.js"') >= 0) vm.runInContext(fs.readFileSync(path.join(dir, 'data', 'brief.js'), 'utf8'), ctx);
const min = (ctx.window.LAW136_BRIEF_META || {}).min || {};
const skip = new Set();
Object.values(cfg.outSum || {}).forEach((g) => { if (g && g.skip) g.lessons.forEach((id) => skip.add(id)); });
const byId = {};
ctx.window.LAW136.chapters.forEach((c) => { byId[c.id] = c; });
const seen = new Set();
const rows = [];
cfg.chapters.forEach((cid) => {
  byId[cid].lessons.forEach((l) => {
    if (seen.has(l.id)) { console.error('duplicate lesson id ' + l.id); process.exit(1); }
    seen.add(l.id);
    if (!Number.isInteger(l.minutes) || l.minutes < 1) { console.error('lesson ' + l.id + ' has no valid minutes'); process.exit(1); }
    if (skip.has(l.id)) return;
    const m = min[l.id] > 0 ? min[l.id] : l.minutes;
    rows.push({ id: l.id, title: l.title, minutes: m, pages: l.pages, link: '#l-' + l.id.slice(1) });
  });
});
const out = '{\n  "v": 1,\n  "code": ' + JSON.stringify(cfg.code) + ',\n  "name": ' + JSON.stringify(cfg.name) + ',\n  "lessons": [\n' +
  rows.map((r) => '    { "id": ' + JSON.stringify(r.id) + ', "title": ' + JSON.stringify(r.title) + ', "minutes": ' + r.minutes +
    ', "pages": ' + JSON.stringify(r.pages) + ', "link": ' + JSON.stringify(r.link) + ' }').join(',\n') + '\n  ]\n}\n';
const target = path.join(dir, 'lessons.json');
const cur = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
if (check) { console.log(cur === out ? 'SAME as current lessons.json' : 'DIFFERENT from current lessons.json'); process.exit(0); }
fs.writeFileSync(target, out);
console.log('wrote ' + target + ': ' + rows.length + ' lessons, ' + rows.reduce((s, r) => s + r.minutes, 0) + ' minutes');
