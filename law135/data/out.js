/* القانون الدولي (law135): إخفاء الأجزاء المستبعدة من الاختبار النهائي. لا يمسح شيئاً من ملفات الفصول ولا من التقدم.
   المصدر: «ثانياً: الأجزاء المستبعدة»، أرسلها الطالب في 5 ديسمبر 2026 عن أحد الدكاترة، وفيها: «تم الاتفاق على استبعاد
   الأجزاء الآتية، مع ترك الحرية لكل عضو هيئة تدريس في تحديد ما يطرحه منها في المحاضرات، وما يضمنه منها في الاختبارات الفصلية».
   - يُحمَّل بعد data/exp.js وقبل app.js، فيُخرج المستبعد من window.LAW135 ومن التعريفات والوسمين قبل أن يبني app.js الموقع.
     فيغيب عن كل مكان: الملخصات والبطاقات والبنك ودفتر الأخطاء و«ما حاولت أعلّل» وتسميع الخروج والمستوى والمراجعة
     وليلة الاختبار والتعريفات وسؤال الخانة والخرائط و«المهم» و«المتوقع». والتقدم المحفوظ لمعرّفاته يبقى كما هو لا يُمسّ.
   - الإرجاع: كل جزء في parts مستقل، فحذفه يعيد ما فيه بتقدمه. وحذف سطر هذا الملف من index.html يعيد الكتاب كله.
     وبعد أي تغيير هنا: node _tools/law135/make-lessons.js law135 ليتبعه الجدول، وتُعاد عبارة النطاق في config.js،
     ويُراجَع الطريق المحفوظ في الجدول (_schedule/exams.json)، لأن الصفحات التي لا درس لها فيه تظهر «لم يُنشر بعد».
     والموقع كاملاً قبل الإخفاء في سجل المستودع عند الرفع 1cb3800.
   - المطابقة: الدروس والجداول والتعريفات والبطاقات والأسئلة بمعرّفاتها؛ وأسطر الليلة بصفحاتها pg؛ وكتل ملخص الدرس الجزئي
     بنص أولها (from حتى ما قبل until، أو حتى آخر الملخص)؛ وعُقد الخريطة بعنوانها t؛ وصف الجدول بخانته الأولى.
     وما لم يُطابَق لا يُخفى، ويُكتب له تنبيه في وحدة التحكم.
   - pg في الجزء: وسم صفحات جديد لبند باقٍ كان وسمه يذكر صفحات مستبعدة، عرضاً فقط (بنود بمعرّفاتها، وجداول، وكتل ملخص
     بنص أولها، وعُقد خريطة بعنوانها، ولها عنوان جديد إن كان كائناً فيه t).
   - تنبيه للإرجاع: علامات «المهم» على أسطر الليلة محفوظة في التقدم برقم السطر (مثل c9:1)، وإخفاء أسطر قبلها يغيّر أرقامها
     في c9 وc16 وc17. فما يُعلَّم منها أثناء الإخفاء يقع بعد الإرجاع على سطر آخر (ولم يكن منها شيء في 5 ديسمبر).
   - إخفاء كتل من الملخص أو أسطر من الليلة يغيّر مواضع ما بعدها، فتُعدَّل هنا إشارات data/imp.js وdata/exp.js إليها.
     ولا يُخفى من صفوف جدول إلا آخرها، لأن معرّف خانة «سؤال الخانة» برقم صفها. والدرس الواحد لا يكون إلا في جزء واحد. */
(function () {
  'use strict';
  var OUT = {
    date: '2026-12-05',
    parts: [
      { pages: 'من بداية الكتاب إلى نهاية ص 37',
        note: 'ومعها آخر «المرحلة المعاصرة» في أول ص 38، لأنه تكملة موضوعها',
        lessons: ['l100', 'l101', 'l102', 'l103', 'l104', 'l105', 'l106'] },

      { pages: 'من منتصف ص 65 إلى نهاية ص 70 (القانون الدولي للتنمية)',
        lessons: ['l112'],
        tables: ['c16t3'],
        night: { c16: ['65–66', '67–70'] },
        map: { c16: ['القانون الدولي للتنمية'] } },

      { pages: 'من ص 91 إلى منتصف ص 96 (يبقى رأي المؤلف)',
        les: { l116: { title: 'رأي المؤلف في أساس القوة الإلزامية', pages: '96–97', minutes: 11,
          summary: { from: 'ما دام القانون الدولي العام ذا طابع ملزم', until: '3- رأينا' },
          ids: ['l116k1', 'l116k2', 'l116k3', 'l116k4', 'l116k5', 'l116k6', 'l116k7', 'l116k8', 'l116k9', 'l116k10', 'l116k11',
            'l116o1', 'l116o2', 'l116o3', 'l116o4', 'l116o5', 'l116o6', 'l116o7', 'l116o8', 'l116o9', 'l116o10', 'l116o11', 'l116o12',
            'l116e1', 'l116e2', 'l116s1'] } },
        defs: ['d262', 'd263', 'd264', 'd265', 'd266', 'd267', 'd268'],
        tables: ['c17t2', 'c17t3'],
        night: { c17: ['91–93', '92–93', '94', '95–96'] },
        map: { c17: ['المدرسة الإرادية: إرادة الدول', 'المدرسة الموضوعية: عوامل تعلو الإرادة'] },
        pg: { items: { l116o13: '96–97', l116o15: '97', l116o16: '97' },
              summary: { l116: [['المساهمة في تكوين الركن المادي للعرف الدولي', '97']] },
              map: { c17: { 'أساس القوة الإلزامية ورأي المؤلف': { t: 'رأي المؤلف في أساس القوة الإلزامية', pg: '96–97' } } } } },

      { pages: 'من منتصف ص 109 إلى نهاية ص 125',
        lessons: ['l3', 'l4', 'l5'],
        tables: ['c1t3', 'c1t4'],
        rows: { c1t1: ['موقف الدول في تطبيق المعاهدات'] },
        night: { c1: ['110', '111–112', '113', '113–114', '114', '116–122', '123–125'] },
        map: { c1: ['العمل الدولي', 'مصر', 'المملكة العربية السعودية'] },
        pg: { tables: { c1t1: '99–109' } },
        ch: { c1: { pages: '98–109' } } },

      { pages: 'من ص 252 إلى منتصف ص 256 (مناهج تفسير المعاهدات، ومعها ما أملاه الدكتور فيها)',
        les: { l28: { title: 'تفسير المعاهدات: تعريفه والاختصاص به', pages: '249–251', minutes: 16,
          summary: { from: '2) مناهج تفسير المعاهدات' },
          ids: ['l28k6', 'l28k7', 'l28k8', 'l28k9', 'l28k10', 'l28k11', 'l28k12',
            'l28o5', 'l28o6', 'l28o7', 'l28o8', 'l28o9', 'l28o10', 'l28o11', 'l28o12', 'l28o13', 'l28o15',
            'l28e2', 'l28e3', 'l28e4', 'l28s1'] } },
        defs: ['d85', 'd86', 'd87', 'd88'],
        tables: ['c5t4'],
        night: { c5: ['252–256'] },
        map: { c5: ['المناهج الثلاثة'] },
        pg: { map: { c5: { 'تفسير المعاهدات': '249–251' } } },
        ch: { c5: { pages: '223–251' } } },

      { pages: 'من ص 322 إلى منتصف ص 343',
        lessons: ['l49', 'l50', 'l51', 'l52'],
        tables: ['c8t3', 'c8t4', 'c9t1', 'c9t2'],
        night: { c8: ['322–323', '323–324', '324–325', '326–328', '329'],
                 c9: ['330', '331', '331–332', '332–335', '336', '337–338', '338', '339، 341', '340', '341–342'] },
        map: { c8: ['أحكام المحاكم والفقه', 'مبادئ العدل والإنصاف'],
               c9: ['قرارات المنظمات: مدى اعتبارها مصدرًا', 'شروط القرارات ومجالات إسهامها'] },
        pg: { items: { l53o1: '343، 347' } },
        ch: { c8: { title: 'المبادئ العامة للقانون', name: 'المبادئ العامة للقانون', pages: '312–321' },
              c9: { title: 'التصرف بالإرادة المنفردة', name: 'التصرف بالإرادة المنفردة', pages: '343–353' } } },

      { pages: 'من ص 381 إلى نهاية ص 403 (العلاقات الدبلوماسية والقنصلية)',
        lessons: ['l59', 'l60', 'l61', 'l62'] },

      { pages: 'من ص 405 إلى نهاية ص 484 (المسئولية الدولية، ولم تعد من مفردات المقرر)',
        lessons: ['l63', 'l64', 'l65', 'l66', 'l67', 'l68', 'l69', 'l70', 'l71', 'l72', 'l73', 'l74', 'l75'] }
    ]
  };
  window.LAW135_OUT = OUT;

  var L = window.LAW135;
  if (!L || !Array.isArray(L.chapters)) return;
  function arr(x) { return Array.isArray(x) ? x : []; }
  function warn(m) { try { console.warn('law135 out.js: ' + m); } catch (e) {} }
  function txt(b) { return String(b && (b.x != null ? b.x : b.lead) || ''); }
  var CH = {}, LES = {};
  L.chapters.forEach(function (c) { if (c && c.id) { CH[c.id] = c; arr(c.lessons).forEach(function (l) { if (l && l.id) LES[l.id] = l; }); } });

  var hideL = {}, hideT = {}, hideD = {}, nightPg = {}, sumMap = {}, nightMap = {};
  OUT.parts.forEach(function (p) {
    arr(p.lessons).forEach(function (id) { if (LES[id]) hideL[id] = 1; else warn('lesson ' + id + ' not found'); });
    arr(p.tables).forEach(function (id) { hideT[id] = 1; });
    arr(p.defs).forEach(function (id) { hideD[id] = 1; });
    Object.keys(p.night || {}).forEach(function (cid) { arr(p.night[cid]).forEach(function (pg) { (nightPg[cid] = nightPg[cid] || {})[pg] = 1; }); });
  });

  /* 1) الدروس الجزئية: عنوانها وصفحاتها ودقائقها، وما خرج من بطاقاتها وأسئلتها ومقاليها وخطواتها وكتل ملخصها */
  OUT.parts.forEach(function (p) {
    Object.keys(p.les || {}).forEach(function (lid) {
      var o = p.les[lid], l = LES[lid];
      if (!l) { warn('lesson ' + lid + ' not found'); return; }
      if (o.title) l.title = o.title;
      if (o.pages) l.pages = o.pages;
      if (o.minutes) l.minutes = o.minutes;
      var ids = {}, seen = {};
      arr(o.ids).forEach(function (id) { ids[id] = 1; });
      ['cards', 'objective', 'essay', 'steps'].forEach(function (k) {
        if (Array.isArray(l[k])) l[k] = l[k].filter(function (x) { if (x && ids[x.id]) { seen[x.id] = 1; return false; } return true; });
      });
      Object.keys(ids).forEach(function (id) { if (!seen[id]) warn(lid + ': item ' + id + ' not found'); });
      if (o.summary && Array.isArray(l.summary)) {
        var S = l.summary, a = -1, b = S.length;
        S.forEach(function (x, i) { if (a < 0 && txt(x).indexOf(o.summary.from) === 0) a = i; });
        if (o.summary.until) { b = -1; S.forEach(function (x, i) { if (b < 0 && i > a && txt(x).indexOf(o.summary.until) === 0) b = i; }); }
        if (a < 0 || b < 0) { warn(lid + ': summary anchors not found, summary left whole'); return; }
        var map = [], keep = [];
        S.forEach(function (x, i) { if (i >= a && i < b) map[i] = -1; else { map[i] = keep.length; keep.push(x); } });
        l.summary = keep; sumMap[lid] = map;
      }
    });
  });

  /* 2) الفصول: أسطر الليلة، والجداول وصفوفها، وعُقد الخريطة، والدروس المخفية، وما تغيّر من عنوان الفصل وصفحاته */
  Object.keys(nightPg).forEach(function (cid) {
    var c = CH[cid]; if (!c || !Array.isArray(c.night)) { warn('chapter ' + cid + ' has no night list'); return; }
    var found = {}, map = [], keep = [];
    c.night.forEach(function (x, i) {
      var pg = String(x && x.pg || '');
      if (nightPg[cid][pg]) { map[i] = -1; found[pg] = (found[pg] || 0) + 1; } else { map[i] = keep.length; keep.push(x); }
    });
    Object.keys(nightPg[cid]).forEach(function (pg) { if (found[pg] !== 1) warn('night ' + cid + ' ' + pg + ': matched ' + (found[pg] || 0)); });
    c.night = keep; nightMap[cid] = map;
  });
  OUT.parts.forEach(function (p) {
    Object.keys(p.rows || {}).forEach(function (tid) {
      arr(p.rows[tid]).forEach(function (first) {
        var t = null;
        L.chapters.forEach(function (c) { arr(c.tables).forEach(function (x) { if (x && x.id === tid) t = x; }); });
        if (!t || !Array.isArray(t.rows)) { warn('table ' + tid + ' not found'); return; }
        var last = t.rows.length - 1;
        if (last < 0 || String(arr(t.rows[last])[0]) !== first) { warn('table ' + tid + ': «' + first + '» is not its last row, kept'); return; }
        t.rows = t.rows.slice(0, last);
      });
    });
    Object.keys(p.map || {}).forEach(function (cid) {
      var c = CH[cid]; if (!c || !c.map) { warn('map of ' + cid + ' not found'); return; }
      arr(p.map[cid]).forEach(function (title) {
        var n = 0;
        (function count(x) { arr(x && x.c).forEach(function (y) { if (y && y.t === title) n++; count(y); }); })(c.map);
        if (n !== 1) { warn('map ' + cid + ' «' + title + '»: matched ' + n + ', kept'); return; }
        (function prune(x) { if (!x || !Array.isArray(x.c)) return; x.c = x.c.filter(function (y) { return !(y && y.t === title); }); x.c.forEach(prune); })(c.map);
      });
    });
    Object.keys(p.ch || {}).forEach(function (cid) {
      var c = CH[cid], o = p.ch[cid]; if (!c) return;
      if (o.title) { c.title = o.title; if (c.map && typeof c.map === 'object') c.map.t = o.title; }
      if (o.name) c.name = o.name;
      if (o.pages) c.pages = o.pages;
    });
  });
  L.chapters.forEach(function (c) {
    if (Array.isArray(c.tables)) c.tables = c.tables.filter(function (t) { return !(t && hideT[t.id]); });
    if (Array.isArray(c.lessons)) c.lessons = c.lessons.filter(function (l) { return !(l && hideL[l.id]); });
  });
  L.chapters = L.chapters.filter(function (c) { return c && arr(c.lessons).length > 0; });

  /* 2ب) وسوم الصفحات الظاهرة التي تشير إلى صفحات مستبعدة، في بنود باقية: تُعرض بصفحات ما بقي منها وحده (عرض فقط) */
  var ITEM = {}, TABLE = {};
  L.chapters.forEach(function (c) {
    arr(c.tables).forEach(function (t) { if (t && t.id) TABLE[t.id] = t; });
    arr(c.lessons).forEach(function (l) { ['cards', 'objective', 'essay', 'steps'].forEach(function (k) { arr(l[k]).forEach(function (x) { if (x && x.id) ITEM[x.id] = x; }); }); });
  });
  OUT.parts.forEach(function (p) {
    var g = p.pg || {};
    Object.keys(g.items || {}).forEach(function (id) { if (ITEM[id]) ITEM[id].pg = g.items[id]; else warn('pg: item ' + id + ' not found'); });
    Object.keys(g.tables || {}).forEach(function (id) { if (TABLE[id]) TABLE[id].pg = g.tables[id]; else warn('pg: table ' + id + ' not found'); });
    Object.keys(g.summary || {}).forEach(function (lid) {
      var l = LES[lid]; if (!l || hideL[lid]) { warn('pg: lesson ' + lid + ' not found'); return; }
      arr(g.summary[lid]).forEach(function (pair) {
        var b = arr(l.summary).filter(function (x) { return txt(x).indexOf(pair[0]) === 0; });
        if (b.length !== 1) { warn('pg: ' + lid + ' block «' + pair[0] + '» matched ' + b.length); return; }
        b[0].pg = pair[1];
      });
    });
    Object.keys(g.map || {}).forEach(function (cid) {
      var c = CH[cid]; if (!c || !c.map) return;
      Object.keys(g.map[cid]).forEach(function (title) {
        var v = g.map[cid][title], hit = [];
        (function find(x) { arr(x && x.c).forEach(function (y) { if (y && y.t === title) hit.push(y); find(y); }); })(c.map);
        if (hit.length !== 1) { warn('pg: map ' + cid + ' «' + title + '» matched ' + hit.length); return; }
        if (typeof v === 'string') hit[0].pg = v; else { if (v.pg) hit[0].pg = v.pg; if (v.t) hit[0].t = v.t; }
      });
    });
  });

  /* 3) التعريفات، وإشارات «المهم» و«المتوقع» إلى كتل الملخص وأسطر الليلة بمواضعها الجديدة */
  var D = window.LAW135_DEFS;
  if (D && Array.isArray(D.items)) {
    D.items = D.items.filter(function (d) { return d && !hideD[d.id] && !hideL[d.les]; });
    var left = {}; D.items.forEach(function (d) { left[d.id] = 1; });
    if (Array.isArray(D.fams)) D.fams = D.fams.map(function (f) { if (f && Array.isArray(f.members)) f.members = f.members.filter(function (id) { return left[id]; }); return f; })
      .filter(function (f) { return f && arr(f.members).length > 1; });
  }
  [window.LAW135_IMP, window.LAW135_EXP].forEach(function (X) {
    if (!X || !Array.isArray(X.groups)) return;
    X.groups.forEach(function (g) {
      if (!g) return;
      if (Array.isArray(g.les)) g.les = g.les.filter(function (id) { return !hideL[id]; });
      if (Array.isArray(g.t)) g.t = g.t.filter(function (id) { return !hideT[id]; });
      if (g.s && typeof g.s === 'object') Object.keys(g.s).forEach(function (lid) {
        if (hideL[lid]) { delete g.s[lid]; return; }
        var m = sumMap[lid]; if (!m) return;
        g.s[lid] = arr(g.s[lid]).map(function (i) { return m[i]; }).filter(function (i) { return typeof i === 'number' && i >= 0; });
      });
      if (Array.isArray(g.n)) g.n = g.n.map(function (k) {
        var q = String(k).split(':'), m = nightMap[q[0]];
        if (!m) return k;
        var j = m[+q[1]]; return typeof j === 'number' && j >= 0 ? q[0] + ':' + j : null;
      }).filter(Boolean);
    });
  });
})();
