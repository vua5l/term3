# قصّ سطور من صورة صفحة حول كلمة تدلّ عليها القراءة الآلية، لمدقق مستقل (لا يحمل الصفحة كاملة).
# الاستعمال: python3 -I linecrop.py <صورة الصفحة> <قراءتها tsv> <تعبير الكلمة> <سطور قبلها> <سطور بعدها> <الإخراج.png> [<رقم التطابق>]
import sys, re, csv
from PIL import Image
png, tsv, pat, before, after, out = sys.argv[1:7]
nth = int(sys.argv[7]) if len(sys.argv) > 7 else 1
before, after = int(before), int(after)
rows = []
with open(tsv, encoding='utf-8') as f:
    for r in csv.reader(f, delimiter='\t', quoting=csv.QUOTE_NONE):
        if len(r) < 12 or r[0] == 'level':
            continue
        try:
            rows.append(dict(level=int(r[0]), block=int(r[2]), par=int(r[3]), line=int(r[4]), left=int(r[6]), top=int(r[7]), w=int(r[8]), h=int(r[9]), text=r[11]))
        except ValueError:
            pass
words = [r for r in rows if r['level'] == 5 and r['text'].strip()]
lines = {}
for w in words:
    k = (w['block'], w['par'], w['line'])
    a = lines.setdefault(k, [10**9, 0])
    a[0] = min(a[0], w['top']); a[1] = max(a[1], w['top'] + w['h'])
order = sorted(lines.items(), key=lambda kv: kv[1][0])
hits = [w for w in words if re.search(pat, w['text'])]
if len(hits) < nth:
    sys.exit('no match for ' + pat)
w = hits[nth - 1]
k = (w['block'], w['par'], w['line'])
i = [kk for kk, _ in order].index(k)
lo = order[max(0, i - before)][1][0]
hi = order[min(len(order) - 1, i + after)][1][1]
img = Image.open(png)
pad = 14
box = (0, max(0, lo - pad), img.width, min(img.height, hi + pad))
img.crop(box).save(out)
print(out, box)
