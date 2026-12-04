# Notes for the c16 builders (batches 20 and 21)

Read after BRIEF.md and IMAGES.md. Where these notes differ from BRIEF.md, these notes win.

Chapter: id "c16", title «فروع القانون الدولي العام», name «أهم فروع القانون الدولي العام», chapter pages 38–81.
These pages belong to the first midterm's material, now part of the final. The student wants them built from scratch and mostly multiple choice. Dates and numbers matter here: the branches are full of conventions, conferences, years and articles.

## Part files (instead of BRIEF's output path)
- One file per lesson: `/home/claude/build/work/c16/<part>.js`. The parts are merged later in order, so never put two lessons in one file.
- Each file pushes exactly one chapter object: id "c16", the title and name above, `pages` = that lesson's pages, `lessons` = that one lesson, plus that lesson's share of the extras below.
- The eight parts and their titles (keep the ids and titles):
  - c16-a l107 «قانون المنظمات الدولية» (38–43)
  - c16-b l108 «القانون الدولي لحقوق الإنسان» (43–48)
  - c16-c l109 «القانون الدولي الإنساني» (49–54)
  - c16-d l110 «القانون الدولي الجنائي» (54–58)
  - c16-e l111 «القانون الدولي الاقتصادي» (59–65)
  - c16-f l112 «القانون الدولي للتنمية» (65–70)
  - c16-g l113 «القانون الدولي للبيئة» (71–77)
  - c16-h l114 «القانون الدولي للبحار» (78–81)
- Other builders write the other parts in parallel; never open or touch their files. Page 82 is blank.

## Boundaries (already checked on the images; do not move them)
- l107: from the heading «المطلب الثالث» about 20% down p. 38 (its opening on the branches of the law runs to p. 40) and «أولا: قانون المنظمات الدولية» (p. 40, ~21%), to just before «ثانيا: القانون الدولى لحقوق الإنسان», about 34% down p. 43. The top of p. 38, above «المطلب الثالث», is another chapter.
- l108: from that heading (p. 43, ~34%) to the end of p. 48.
- l109: from «ثالثا: القانون الدولى الإنسانى» at the top of p. 49 to just before «رابعا: القانون الدولى الجنائى», about 49% down p. 54.
- l110: from that heading (p. 54, ~49%) to the end of p. 58.
- l111: from «خامسا: القانون الدولى الاقتصادى» at the top of p. 59 to just before «سادسا: القانون الدولى للتنمية», about 32% down p. 65.
- l112: from that heading (p. 65, ~32%) to the end of p. 70.
- l113: from «سابعا: القانون الدولى للبيئة» at the top of p. 71 to the end of p. 77.
- l114: from «ثامنا: القانون الدولى للبحار» at the top of p. 78 to the end of p. 81.
- On a shared page cover only your side of the boundary. Footnotes go with the text their marks are in; a footnote that runs on to the next page goes with its mark, even onto a page that is otherwise another lesson's (you may open that page for the footnote only).

## Chapter extras: quotas (the merge concatenates the parts)
- `map`: root `t` exactly «فروع القانون الدولي العام». In each file one child only: the lesson's node (head ≤ 6 words, `pg`, children as needed).
- `night`: exactly 2 points per lesson.
- `tables`: at most one table, and only in c16-c (l109), c16-e (l111), c16-f (l112) and c16-h (l114), and only where the book's content on your own pages really compares two or more things (for instance Hague law and Geneva law, or humanitarian and human-rights law; the narrow and the wide concept of economic law; development law and classic economic law; the maritime zones). The other parts have `tables: []`.
- `defs`: every real definition on your pages, `fam` from this list (all already exist on the site except the first): «فروع القانون الدولي العام» (the definition of each branch and its core notions), «المنظمات الدولية» (the international organisation and its law), «قانون البحار» (the sea, the maritime zones and their regimes), «الشخصية القانونية». Only if none fits, make a short new family name and report it.

## Compilations and leaks
None of the questions in essay-questions.txt or leaks.txt falls on pp. 38–81 (checked). Skip those files.

## Colleague's summary
`/home/claude/book/tj/summary-colleague.txt`. Lines per lesson: l107 101–114; l108 115–138; l109 139–156; l110 157–170; l111 171–187; l112 188–201; l113 202–211; l114 212–227.
An earlier comparison (October) found these; confirm each on your own pages before you build a trap on it (BRIEF 19), and report any you could not confirm:
- the book prints «الشرعة الدولية لحقوق الإنسان» (the Charter, the 1948 Declaration and the two 1966 Covenants); the summary says «الشرعية الدولية» (l108, if it appears on your pages);
- the summary mixes the narrow concept of humanitarian law with the author's own definition (l109);
- the summary leaves out most dates: the Declaration and the Covenants, Bretton Woods and the GATT path, the development milestones, the environment series from 1968, the stages of codifying the law of the sea.

## Question mix (BRIEF 13–17, as the student set it for this material)
- Mostly multiple choice. Choices about 70% of the objective questions or more: `mcq` about half of all of them, `fill` about a fifth. Every date, year, number or article number gets a choice question with nearby values.
- The rest true/false: mostly plain (`plain: 1`), and «علّل» only where a justification is really needed (0–2 per lesson).
- Essays only as the lesson's important topics need (usually 1–2). No applied cases (حالات تطبيقية).
- If you cannot make the options of a question equally plausible, make it a plain true/false.

## Lessons from the reviews of earlier batches (avoid all of these)
1. Multiple choice or fill-in solvable by elimination was the most common finding. No option may be dismissed without knowing the lesson: by length, precision, being the only one in the book's wording, sharing a word or root with the question, not fitting the grammar of the stem, being impossible given the stem, being far from the other numbers, being the only one with a different form, being off-topic, or being self-contradictory.
2. What Gemini caught in the last two batches, all by the option's own wording against the stem: a court offered as a «legislative» authority; a domestic constitution offered as the source of all international rules; an option about states when the stem asks about individuals' relations, or about an organisation's staff when it asks about relations inside a state; a date pair that breaks «على الترتيب»; an anachronistic treaty (the UN Charter for an 1856 event); approximation words («تقريبًا»، «قليلًا») in the wrong options only; a wrong option that contradicts the growth, the aim or the school named in the stem.
3. In a negative question («ليس من…»), the correct option must be of the same kind as the listed items (another plausible measure, body or right the book does not list), never something obviously of another kind.
4. Patterns the reviewers keep finding: number options clustering around the correct one; a reversed pair standing alone among number options; an extreme option with «وحده» or «دون غيرها»; a wrong option that is only a case of the correct one; the correct option being the one the others converge on; a statement that does not name the holder of an opinion.
5. One question must never give away or contradict the answer of another question in the same lesson (they are shown together in the exit recall). Check every option against your other questions.
6. Count cards only for lists the book closes. «فى مقدمتها»، «أهمها»، «مثل»، «على سبيل المثال» open a list: no count, and the summary calls them examples. Never write a number the book does not print as if the book counted («خمس سمات»): if you count yourself, say «يعرض المؤلف منها:».
7. Keep the exact scope of every rule (states and organisations versus states only; a rule versus its exception; one era versus another; conditions joined by «أو» versus «و»).
8. Copy exact formulas with their qualifiers: conditions, periods, ordinals, years, article numbers, treaty and conference names with their places and dates, and names of courts and bodies. Keep hedges and limits exactly: «عادةً»، «كقاعدة عامة»، «غالبًا»، «فى الأصل».
9. Verbatim list items may drop a leading «و» or «ك» only. If an item starts in the book with another joined letter («ب»، «ل»), do not cut it: write that list as a paragraph in your own words instead.
10. Rule cards: the site prints «القاعدة» and «الاستثناء» itself, so `rule` and `exc` never start with those words; a rule card only for a real rule with a real exception.
11. Attribution: the author's view («ونرى»، «ونحن لا نساير»، «وبحق»), «جانب من الفقه», a named scholar, a court or a body: name the holder everywhere; inside a footnote, mark where a quotation actually starts (the opening quotation mark), and never attribute to a whole trend what one group of it says.
12. A true statement's justification states the rule and every exception or special regime the book attaches to it.
13. Article numbers with a paragraph keep the book's display: the number printed next to the word «المادة» is the article number and stays next to «المادة» on the site. Type the paragraph first and the article second: Article 38, paragraph 1 is typed «المادة 1/38»; Article 94, paragraph 2 «المادة 2/94». Read small digits in a band (`view.py N TOP BOTTOM`) next to a number you know on the same page; ٢ (a cup with two spikes) and ٣ (three small teeth) are easy to confuse in small print.
14. A misprint stays as printed, with the correction after it in square brackets only when the book itself shows the right form elsewhere («الملاقات [العلاقات]»); a grammatical slip inside verbatim text is corrected in brackets («يول [يولي]»). If the correction needs knowledge from outside the book, leave it as printed with no brackets.
15. Summary completeness: every examinable paragraph goes in, footnotes with content included.
16. Error types: only the six of BRIEF rule 16; pick the closest one.
17. Never test the same fact twice in one lesson.

## The «To check on the images» lines go in a file
For each part write `/home/claude/build/work/c16/<part>.check.txt` with the «To check on the images» lines of IMAGES.md (one per number, date, article number, foreign word, or name with a year that you used anywhere outside `q`, `def`, `defs` and `list`), each in the form `page | the item with 3–5 words around it, as printed`. Nothing else in that file. Your report then gives only their count.

## Checks (per part, with that lesson's number)
```
node /home/claude/term3/_tools/law135/validate.js /home/claude/build/work/c16/<part>.js --range N-N
node /home/claude/term3/_tools/common/validate.js /home/claude/term3/_tools/law135/images.json /home/claude/build/work/c16/<part>.js --pages /home/claude/work/law135 --range N-N
```
Fix every ERROR and look at every WARNING as IMAGES.md says. Rerun until clean.

## Files
Write only your part files, their `.check.txt` and, if you need them, temporary files under `/home/claude/build/work/c16/<part>-tmp/`. Do not edit anything under /home/claude/term3, do not run git, do not delete anything.

## Final report (English, short)
Per lesson: id, title, pages, minutes, counts (cards / objective: plain tf, «علّل» tf, mcq, fill / essays / steps), tables, night, defs (with their families), and the number of lines in its .check.txt. Then: every difference between the colleague's summary and the book (what it says, what the book says, page); every word you could not read with certainty (page and 3–5 words around it); anything ambiguous in the book. Do not paste the content itself.
