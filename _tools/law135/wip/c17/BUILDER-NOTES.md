# Notes for the c17 builders (batch 19)

Read after BRIEF.md and IMAGES.md. Where these notes differ from BRIEF.md, these notes win.

Chapter: id "c17", title «القوة الإلزامية», name «القوة الإلزامية لقواعد القانون الدولي العام», chapter pages 83–97.
These pages belong to the first midterm's material, now part of the final. The student wants them built from scratch and mostly multiple choice.

## Part files (instead of BRIEF's output path)
- One file per lesson: `/home/claude/build/work/c17/<part>.js`. The parts are merged later in order, so never put two lessons in one file.
- Each file pushes exactly one chapter object: id "c17", the title and name above, `pages` = that lesson's pages, `lessons` = that one lesson, plus that lesson's share of the extras below.
- The two parts and their titles (keep the ids and titles):
  - c17-a l115 «الاتجاه المنكر للقوة الإلزامية وتفنيده» (83–90)
  - c17-b l116 «أساس القوة الإلزامية ورأي المؤلف» (91–97)
- The other builder writes the other part in parallel; never open or touch their file. Page 82 is blank in the book.

## Boundaries (already checked on the images; do not move them)
- l115: from «المبحث الثانى» at the top of p. 83 (with its opening paragraph, which announces the binding force and the relation with domestic law), through «المطلب الأول» (top of p. 84), «أولا: الاتجاه المنكر للصفة الإلزامية لقواعد القانون الدولى العام» (p. 84, ~35%), its refutation with «أ- احتواء المجتمع الدولى على السلطات الثلاث» (top of p. 86) and «ب- احتواء القانون الدولى العام على العديد من الجزاءات» (top of p. 88), to the end of p. 90. The relation with domestic law («المطلب الثانى», p. 98 on) is another chapter: the opening paragraph of p. 83 only announces it.
- l116: from «ثانيا: أساس القوة الإلزامية لقواعد القانون الدولى العام» at the top of p. 91, through the voluntarist school and its theories, the objectivist school («أ- مذهب تدرج القواعد القانونية», top of p. 94, then the social-fact school) and the author's view, to the end of p. 97.
- Footnotes go with the text their marks are in.

## Chapter extras: quotas (the merge concatenates the parts)
- `map`: root `t` exactly «القوة الإلزامية». In each file one child only: the lesson's node (head ≤ 6 words, `pg`, children as needed).
- `night`: exactly 5 points per lesson.
- `tables`: c17-a at most one table; c17-b one or two. Only where the book's content on your own pages really compares two or more things (for instance the voluntarist and the objectivist school, or the theories inside each).
- `defs`: every real definition on your pages, `fam` from this list: «القوة الإلزامية للقانون الدولي العام» (the denying trend, its refutation, sanctions), «أساس القوة الإلزامية» (the schools and theories, the author's view). Only if none fits, make a short new family name and report it.

## Compilations and leaks
None of the questions in essay-questions.txt or leaks.txt falls on pp. 83–97 (checked). Skip those files.

## Colleague's summary
`/home/claude/book/tj/summary-colleague.txt`. Lines: l115 226–257; l116 258–301.
An earlier comparison (October, first midterm) found these differences. Confirm each on your own pages before you build a trap on it (BRIEF 19); report any you could not confirm:
- the Security Council's role in carrying out the ICJ's judgments (Article 94/2): in the book it can enforce them when they are not carried out voluntarily; the summary speaks of the states' consent and acceptance;
- the author's view on the basis of the binding force has two bases in the book, a philosophical one (law as a social necessity) and a legal one (the will of the persons of international law, joint or individual, express or implied); the summary's version is incomplete.

## Question mix (BRIEF 13–17, as the student set it for this material)
- Mostly multiple choice. Choices about 70% of the objective questions or more: `mcq` about half of all of them, `fill` about a fifth. Every date, year, number or article number gets a choice question with nearby values.
- The rest true/false: mostly plain (`plain: 1`), and «علّل» only where a justification is really needed (0–2 per lesson).
- Essays as the lesson's important topics need (usually 1–3; the basis of the binding force and the author's view are classic essay topics). No applied cases (حالات تطبيقية).
- If you cannot make the options of a question equally plausible, make it a plain true/false.

## Lessons from the reviews of earlier batches (avoid all of these)
1. Multiple choice or fill-in solvable by elimination was the most common finding. No option may be dismissed without knowing the lesson: by length, precision, being the only one in the book's wording, sharing a word or root with the question, not fitting the grammar of the stem, being impossible given the stem, being far from the other numbers, being the only one with a different form, being off-topic, or being self-contradictory.
2. Patterns Gemini caught: the correct option is the one the others converge on (it shares a part with each of them); the correct option is the only one lacking an element repeated in all the wrong ones; a wrong option contradicted by the wording of the question; a question answerable by common sense; an option naming another element or condition that is dismissed at once.
3. Patterns the reviewers keep finding: number options clustering around the correct one (two derived from it); a reversed pair standing alone among number options; an extreme option with «وحده» or «دون غيرها»; a wrong option that is only a case of the correct one; an option outside the scope of the stem; a statement that does not name the holder of an opinion.
4. One question must never give away or contradict the answer of another question in the same lesson (they are shown together in the exit recall). Check every option against your other questions.
5. Options: no identical tail shared by all, no twin options, no option that denies what the stem presupposes, and the correct option must not be the only one that rules out the others.
6. Keep the exact scope of every rule and every view. Don't narrow or widen it.
7. Copy exact formulas with their qualifiers: conditions, ordinals, years, article numbers, names of scholars, schools and courts. Keep hedges and limits exactly: «عادةً»، «كقاعدة عامة»، «غالبًا»، «فى الأصل».
8. When the book counts or enumerates, the count on the site equals the book's count and gets a count card; examples stay examples («على سبيل المثال»), and an example is never presented as the criterion or vice versa.
9. Rule cards: the site prints «القاعدة» and «الاستثناء» itself, so `rule` and `exc` never start with those words; a rule card only for a real rule with a real exception.
10. Attribution: the author's view («ونرى»، «ونحن لا نساير»), «جانب من الفقه», a named scholar or school, the criticism the book makes of each theory: name the holder everywhere; never present a rejected opinion as the author's, and never attribute to a whole school what one theory or group of it says.
11. A true statement's justification states the rule and every exception or special regime the book attaches to it.
12. Summary completeness: every examinable paragraph goes in.
13. Article numbers with a paragraph keep the book's display: the number printed next to the word «المادة» is the article number, and it must stay next to «المادة» on the site. Type the paragraph first and the article second, as the earlier chapters do: Article 38, paragraph 1 is typed «المادة 1/38», and Article 94, paragraph 2 «المادة 2/94» (in a right-to-left line both then show the article number next to «المادة», as printed). Read small digits in a band (`view.py N TOP BOTTOM`) next to a number you know on the same page, such as the footnote mark; a small band once misread «٢٩» as «٣٩».
14. A misprint stays as printed, with the correction after it in square brackets only when the book itself shows the right form («بفرض [بغرض]»); a grammatical slip inside verbatim text is corrected in brackets («مرغوبا [مرغوب]»). If the correction needs knowledge from outside the book, leave it as printed with no brackets.
15. Error types: only the six of BRIEF rule 16; pick the closest one.
16. Never test the same fact twice in one lesson.

## The «To check on the images» lines go in a file
For each part write `/home/claude/build/work/c17/<part>.check.txt` with the «To check on the images» lines of IMAGES.md (one per number, date, article number, foreign word, or name with a year that you used anywhere outside `q`, `def`, `defs` and `list`), each in the form `page | the item with 3–5 words around it, as printed`. Nothing else in that file. Your report then gives only their count.

## Checks (per part, with that lesson's number)
```
node /home/claude/term3/_tools/law135/validate.js /home/claude/build/work/c17/<part>.js --range N-N
node /home/claude/term3/_tools/common/validate.js /home/claude/term3/_tools/law135/images.json /home/claude/build/work/c17/<part>.js --pages /home/claude/work/law135 --range N-N
```
Fix every ERROR and look at every WARNING as IMAGES.md says. Rerun until clean.

## Files
Write only your part file, its `.check.txt` and, if you need them, temporary files under `/home/claude/build/work/c17/<part>-tmp/`. Do not edit anything under /home/claude/term3, do not run git, do not delete anything.

## Final report (English, short)
Per lesson: id, title, pages, minutes, counts (cards / objective: plain tf, «علّل» tf, mcq, fill / essays / steps), tables, night, defs (with their families), and the number of lines in its .check.txt. Then: every difference between the colleague's summary and the book (what it says, what the book says, page); every word you could not read with certainty (page and 3–5 words around it); anything ambiguous in the book. Do not paste the content itself.
