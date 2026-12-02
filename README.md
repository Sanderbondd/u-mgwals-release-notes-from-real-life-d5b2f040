[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Sanderbondd/u-mgwals-release-notes-from-real-life-d5b2f040/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/Sanderbondd/u-mgwals-release-notes-from-real-life-d5b2f040/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)

# Release Notes From Real Life

Entry for the make.fun bounty
[Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040).

## The line

> v1.0.3 — Bedtime: fixed the bug where closing the app at 23:00 reopened it at 23:01. Fix reverted by user at 23:02.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset). The
line is 115 characters of UTF-8 text — inside the 1–160 character gate.

## Why this line

The bedtime doomscroll, written as a real release note: a version number,
a bug fix, and a regression in the same breath. The app closes at 23:00,
reopens at 23:01, and the fix itself is reverted by the user one minute
later — the joke is that the user is the bug, and the punch lands last,
in the flat voice of a changelog.
