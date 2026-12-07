/* مساعد: يبدّل إحالات مراجع في كل نصوص درس، بحدود الأرقام، ويتحقق أن كل إحالة وُجدت. */
'use strict';
module.exports = (lesson, map) => {
  const seen = {};
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  const re = new RegExp('(?<!\\d)(' + keys.map(esc).join('|') + ')(?!\\d)', 'g');
  const fx = (s) => s.replace(re, (m) => { seen[m] = (seen[m] || 0) + 1; return map[m]; });
  const walk = (v) => {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = fx(v[i]); else walk(v[i]); } return; }
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (typeof v[k] === 'string') v[k] = fx(v[k]); else walk(v[k]); }
  };
  walk(lesson);
  const miss = keys.filter((k) => !seen[k]);
  if (miss.length) throw new Error('not found: ' + miss.join(' '));
  return seen;
};
