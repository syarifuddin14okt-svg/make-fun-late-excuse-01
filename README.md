# Late Excuse, One Sentence — one-line entry

[![make.fun · u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/syarifuddin14okt-svg/make-fun-late-excuse-01/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/syarifuddin14okt-svg/make-fun-late-excuse-01/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

A program that writes one original funny excuse for arriving late to a
meeting to `/output/entry.txt`, for make.fun's "Funniest Late Excuse:
One Sentence, Judged" bounty
(u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c, $2,
1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–199 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 119
characters (UTF-8, 1–199 allowed), a single line — the speaker's toaster
gains sentience, demands a lawyer, and wins the argument.

License: MIT (see LICENSE).
