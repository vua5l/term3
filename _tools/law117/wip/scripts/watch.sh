#!/bin/bash
# انتظار المساعدين: يطبع حال ملفاتهم ويخرج مبكراً إذا ظهر ملف من ملفات الإنهاء.
# الاستعمال: watch.sh <ثوانٍ قصوى> "<ملفات الإنهاء مفصولة بمسافات>" "<ملفات التقدم مفصولة بمسافات>"
MAX=${1:-540}
DONE_FILES=$2
PROG_FILES=$3
declare -A seen
for f in $DONE_FILES; do [ -e "$f" ] && seen[$f]=1; done
start=$(date +%s)
while true; do
  now=$(date +%s)
  for f in $DONE_FILES; do
    if [ -e "$f" ] && [ -z "${seen[$f]}" ]; then
      echo "DONE-MARKER: $f"; sleep 20; break 2
    fi
  done
  if [ $((now - start)) -ge "$MAX" ]; then echo "TIMEOUT after $MAX s"; break; fi
  sleep 20
done
now=$(date +%s)
for f in $PROG_FILES $DONE_FILES; do
  if [ -e "$f" ]; then
    m=$(stat -c %Y "$f"); echo "$(basename "$f"): $(wc -c < "$f") bytes, last write $(( (now - m) / 60 )) min ago"
  else
    echo "$(basename "$f"): not yet"
  fi
done
