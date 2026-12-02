# Working notes — candidate lines

Judged against the brief, in the judge's own order: (1) reads as a real
one-line changelog/release note about an everyday habit or minor life bug;
(2) lands a real joke or twist on the first pass; (3) names a concrete
moment, object, sound or number from the habit itself; (4) fewest words,
funniest phrase last, never explains the joke; (5) flat, factual,
unflattering release-note voice, no uplift. The brief's examples (the
3 a.m. wake-up, the chair that became a wardrobe, the gym membership at
version 0.0.1) were avoided.

## Candidates

1. **Bedtime doomscroll** (115 chars) — CHOSEN
   "v1.0.3 — Bedtime: fixed the bug where closing the app at 23:00
   reopened it at 23:01. Fix reverted by user at 23:02."
   A real release note with a version number, a bug fix and a regression
   in one breath. Three concrete times (23:00 / 23:01 / 23:02) pin the
   joke to this habit alone; the twist — the user reverts their own fix
   one minute later — lands last, flat, with no explanation.

2. **Snooze ritual** (128 chars)
   "v4.2.0 — Alarm: snooze limit raised from 3 to 9, after telemetry
   confirmed the first eight were never a decision, only a ritual."
   Concrete numbers and a good close ("never a decision, only a ritual"),
   but the punch is a wry observation rather than a reversal, and it
   spends more words to get there.

3. **Password loop** (121 chars)
   "v2.0.1 — Password: changed again, forgotten again. Previous password
   remembered instantly the moment the new one was set."
   Universally true and flat-voiced, but it names no concrete number or
   moment from the habit — the joke could fit any forgotten credential.

4. **Inbox Zero** (107 chars)
   "v3.0.0 — Inbox Zero: 4,096 unread emails marked as read. No emails
   were harmed. The problem was not solved."
   Strong concrete number and a flat close, but the joke is a one-note
   shrug ("mark all read") rather than a twist that only this habit
   produces.

5. **Leftovers beta** (137 chars)
   "v0.9.2 — Leftovers: container labelled 'eat by Friday' enters its
   third week of extended beta. Contents unidentifiable; status unchanged."
   Good changelog vocabulary ("extended beta") and a specific object, but
   the second sentence explains the first instead of landing a punch.

6. **Houseplant complaint** (112 chars)
   "v1.0.4 — Houseplant: watering schedule moved from 'weekly' to 'when
   the leaves file a complaint'. Still pending."
   Cute, but the joke is a single pun on the schedule, and "still pending"
   is a weaker close than a reversal.

7. **Water bottle** (117 chars)
   "v1.2.0 — Hydration: the bottle bought to drink more water now holds
   the same water since Tuesday. No action required."
   Concrete object and a flat close, but the observation is static — no
   twist, no reversal, nothing happens in the line.

## Decision

Candidate 1 wins: the only line with a real twist (the fix reverted by
the user), the most concrete numbers (three timestamps), the shortest
path to its punch, and the flattest release-note voice. 115 characters,
inside the gate.
