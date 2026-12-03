# Notes for the c15 builders (batch 18)

Read after BRIEF.md and IMAGES.md. Where these notes differ from BRIEF.md, these notes win.

Chapter: id "c15", title «مفهوم القانون الدولي وتطوره», name «مقدمة الكتاب، ومفهوم القانون الدولي العام وتمييزه عن غيره، وتطوره التاريخي», chapter pages 7–38.
These are the first pages of the book (the first midterm's material, now part of the final). The student wants them built from scratch and mostly multiple choice.

## Part files (instead of BRIEF's output path)
- One file per lesson: `/home/claude/build/work/c15/<part>.js`. The parts are merged later in order, so never put two lessons in one file.
- Each file pushes exactly one chapter object: id "c15", the title and name above, `pages` = that lesson's pages, `lessons` = that one lesson, plus that lesson's share of the extras below.
- The seven parts and their titles (keep the ids and titles):
  - c15-a l100 «مقدمة الكتاب» (7–10)
  - c15-b l101 «مفهوم القانون الدولي العام ومسمياته وأنواع قواعده» (11–18)
  - c15-c l102 «تمييزه عن القانون الداخلي والقانون الدولي الخاص» (19–23)
  - c15-d l103 «تمييزه عن الأخلاق والمجاملات الدولية والقانون الطبيعي» (23–27)
  - c15-e l104 «التطور التاريخي: العصور القديمة والوسطى» (27–31)
  - c15-f l105 «التطور التاريخي: المرحلة التقليدية» (31–33)
  - c15-g l106 «التطور التاريخي: المرحلة المعاصرة» (34–38)
- Other builders write the other parts in parallel; never open or touch their files. Page 12 is blank in the book.

## Boundaries (already checked on the images; do not move them)
- l100: the author's introduction («مقدمة»), from the top of p. 7 to the end of p. 10, footnotes included.
- l101: from the chapter heading «الفصل الأول: المدخل لدراسة القانون الدولى العام» at the top of p. 11 (with its opening paragraph), through «المبحث الأول» and «المطلب الأول» (p. 13) and «أولا: مفهوم القانون الدولى العام» (p. 13, ~67%), to the end of p. 18.
- l102: from «ثانيا: التمييز بين القانون الدولى العام وغيره» at the top of p. 19, through «١- القانون الدولى العام والقانون الداخلى» (p. 19) and «٢- القانون الدولى العام والقانون الدولى الخاص» (p. 21, ~29%), to just before «٣- القانون الدولى العام وقواعد الأخلاق والمجاملات الدولية», about 32% down p. 23.
- l103: from that heading (p. 23, ~32%), through «٤- القانون الدولى العام وقواعد القانون الطبيعى» (top of p. 26), to just before the heading «المطلب الثانى», about 26% down p. 27.
- l104: from «المطلب الثانى» (p. 27, ~26%; its opening paragraph introduces the historical development) and «أولا: القانون الدولى العام فى العصور القديمة والوسطى» (p. 27, ~67%), to just before «ثانيا: مرحلة القانون الدولى العام التقليدى», about 30% down p. 31.
- l105: from that heading (p. 31, ~30%) to the end of p. 33.
- l106: from «ثالثا: مرحلة القانون الدولى العام المعاصر» at the top of p. 34 to just before «المطلب الثالث», about 20% down p. 38. The branches of international law (p. 38 on) are another chapter.
- On a shared page cover only your side of the boundary. Footnotes go with the text their marks are in.

## Chapter extras: quotas (the merge concatenates the parts)
- `map`: root `t` exactly «مفهوم القانون الدولي وتطوره». In each file one child only: the lesson's node (head ≤ 6 words, `pg`, children as needed).
- `night`: exactly 2 points per lesson.
- `tables`: at most one table, and only in c15-b (l101), c15-c (l102), c15-d (l103) and c15-g (l106), and only where the book's content on your own pages really compares two or more things (for instance the traditional and the contemporary definition; public international law and domestic or private international law; morals, courtesies and natural law; the traditional and the contemporary stage). c15-a, c15-e and c15-f have `tables: []`.
- `defs`: every real definition on your pages, `fam` from this list: «مفهوم القانون الدولي العام» (its definitions, names and kinds of rules), «ما يتميز عنه القانون الدولي العام» (domestic law, private international law, international morals and courtesies, natural law), «التطور التاريخي للقانون الدولي العام». Only if none fits, make a short new family name and report it.

## Compilations and leaks
None of the questions in essay-questions.txt or leaks.txt falls on pp. 7–38 (checked; the item «يميز العرف عن الأخلاق…» belongs to the custom chapter, already built). Skip those files.

## Colleague's summary
`/home/claude/book/tj/summary-colleague.txt`. Lines per lesson: l100 not covered; l101 lines 1–25; l102 26–54; l103 55–69; l104 70–80; l105 74–93; l106 94–101.
An earlier comparison (October, first midterm) found these differences. Confirm each on your own pages before you build a trap on it (BRIEF 19); report any you could not confirm:
- the ICJ's opinion recognising the international personality of organisations: 1949 in the book, 1948 in the summary;
- after Westphalia the Germanic empire broke into 355 states in the book, 350 in the summary;
- the first modern state: England at the beginning of the twelfth century, then others in the sixteenth and seventeenth (the summary: the beginning of the sixteenth century);
- international courtesies arise from relations of friendship («الصداقة»); the summary says «المسامحة»;
- «الشريعة الدولية لحقوق الإنسان» (the Charter, the 1948 Declaration and the two 1966 Covenants); the summary says «الشرعية الدولية لحقوق الإنسان عام 1948م».
The summary also lacks the distinction from natural law, the ancient and medieval ages, and the features of the contemporary stage.

## Question mix (BRIEF 13–17, as the student set it for this material)
- Mostly multiple choice. Choices about 70% of the objective questions or more: `mcq` about half of all of them, `fill` about a fifth. Every date, year, number or article number gets a choice question with nearby values; dates matter in these lessons.
- The rest true/false: mostly plain (`plain: 1`), and «علّل» only where a justification is really needed (0–2 per lesson).
- Essays only as the lesson's important topics need (usually 1–2). No applied cases (حالات تطبيقية).
- If you cannot make the options of a question equally plausible, make it a plain true/false.

## Lessons from the reviews of earlier batches (avoid all of these)
1. Multiple choice or fill-in solvable by elimination was the most common finding. No option may be dismissed without knowing the lesson: by length, precision, being the only one in the book's wording, sharing a word or root with the question, not fitting the grammar of the stem, being impossible given the stem, being far from the other numbers, being the only one with a different form, being off-topic, or being self-contradictory.
2. Patterns Gemini caught: the correct option is the one the others converge on (it shares a part with each of them); the correct option is the only one lacking an element repeated in all the wrong ones; a wrong option contradicted by the wording of the question; a question answerable by common sense; an option naming another element or condition that is dismissed at once.
3. Patterns the reviewers keep finding: number options clustering around the correct one (two derived from it); a reversed pair standing alone among number options; an extreme option with «وحده» or «دون غيرها»; a wrong option that is only a case of the correct one; an option outside the scope of the stem; a statement that does not name the holder of an opinion.
4. One question must never give away or contradict the answer of another question in the same lesson (they are shown together in the exit recall). Check every option against your other questions.
5. Options: no identical tail shared by all, no twin options, no option that denies what the stem presupposes, and the correct option must not be the only one that rules out the others.
6. Keep the exact scope of every rule (states and organisations versus states only; a rule versus its exception; one era versus another). Don't narrow or widen it.
7. Copy exact formulas with their qualifiers: conditions, periods, ordinals, years, centuries, article numbers, treaty and conference names with their dates, and names of courts. Keep hedges and limits exactly: «عادةً»، «كقاعدة عامة»، «غالبًا»، «فى الأصل».
8. When the book counts or enumerates, the count on the site equals the book's count and gets a count card; examples stay examples («على سبيل المثال»), and an example is never presented as the criterion or vice versa.
9. Rule cards: the site prints «القاعدة» and «الاستثناء» itself, so `rule` and `exc` never start with those words; a rule card only for a real rule with a real exception.
10. Attribution: the author's view («ونرى»، «ونحن لا نساير»), «جانب من الفقه», a named scholar or school, a court's holding: name the holder everywhere; never present a rejected opinion as the author's, and never attribute to a whole trend what one group of it says.
11. A true statement's justification states the rule and every exception or special regime the book attaches to it.
12. Summary completeness: every examinable paragraph goes in.
13. Article numbers with a paragraph are written as displayed (e.g. «المادة 1/38»): the number printed next to the word «المادة» is the article number. Read small digits in a band (`view.py N TOP BOTTOM`) next to a number you know on the same page, such as the footnote mark; a small band once misread «٢٩» as «٣٩».
14. A misprint stays as printed, with the correction after it in square brackets only when the book itself shows the right form («بفرض [بغرض]»); a grammatical slip inside verbatim text is corrected in brackets («مرغوبا [مرغوب]»). If the correction needs knowledge from outside the book, leave it as printed with no brackets.
15. Error types: only the six of BRIEF rule 16; pick the closest one.
16. Never test the same fact twice in one lesson.

## The «To check on the images» lines go in a file
For each part write `/home/claude/build/work/c15/<part>.check.txt` with the «To check on the images» lines of IMAGES.md (one per number, date, article number, foreign word, or name with a year that you used anywhere outside `q`, `def`, `defs` and `list`), each in the form `page | the item with 3–5 words around it, as printed`. Nothing else in that file. Your report then gives only their count.

## Checks (per part, with that lesson's number)
```
node /home/claude/term3/_tools/law135/validate.js /home/claude/build/work/c15/<part>.js --range N-N
node /home/claude/term3/_tools/common/validate.js /home/claude/term3/_tools/law135/images.json /home/claude/build/work/c15/<part>.js --pages /home/claude/work/law135 --range N-N
```
Fix every ERROR and look at every WARNING as IMAGES.md says. Rerun until clean.

## Files
Write only your part files, their `.check.txt` and, if you need them, temporary files under `/home/claude/build/work/c15/<part>-tmp/`. Do not edit anything under /home/claude/term3, do not run git, do not delete anything.

## Final report (English, short)
Per lesson: id, title, pages, minutes, counts (cards / objective: plain tf, «علّل» tf, mcq, fill / essays / steps), tables, night, defs (with their families), and the number of lines in its .check.txt. Then: every difference between the colleague's summary and the book (what it says, what the book says, page); every word you could not read with certainty (page and 3–5 words around it); anything ambiguous in the book. Do not paste the content itself.
