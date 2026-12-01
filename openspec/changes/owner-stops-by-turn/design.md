# Design

## Context

Sequence item 4 of idea `action-framework`, sequence version 8 (`ideas/action-framework/idea.md` entry 8, `ideas` commit 93ce8923f). Item 3 (change `kit-breaking-defect-fixes`) removed owner-word matching from review rounds and isolation and added `ownerTurnsSince` (`.openspec-kit/bin/lib/session-adapter.mjs`), which counts the owner's turns after a time from the session record, reading only message times. It also stated the principle in `owner.authority`: "The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry." This change applies that principle to the owner-word sites that remain (research.md entry 15, sites 4 to 7, 10 to 13, 15 and 17) and makes stops easier to answer.

Specification impact: none

No accepted requirement in `openspec/specs/` states any of these word checks, the bare-approval sentence or the stop wording; the change touches the kit's command contracts and rule text in `framework.md` only. Every accepted behaviour contract is preserved, and every approval point stays.

## Goals / Non-Goals

Goals: the kit decides no owner stop by the text of the owner's words; a plain yes answers every recommendation at its stop; optional items, closing and branch release take no second stop; refusals and corrected calls are unambiguous; drafts left by closed sessions are committed.

Non-Goals: removing any approval point; item 5's session and integration hygiene (workspaces, returns, research workers, holds, evidence files, progress output, the squash and local main fixes); sites 19 and 20 of research entry 15 (item 7); site 16, which research found is not a word match; site 14's form and safety checks, which stay.

## Decisions

### 1. An owner stop is a turn after the kit asked

Each command that needs the owner's yes refuses once with an owner-action refusal that names what it asks, and notes the time of that refusal in the kit's session state. Run again, it passes when `ownerTurnsSince` finds at least one owner turn after that time. The words the agent passes become a record of what the owner said; the kit checks that they are present and one line (site 14's form check), never compares them. Applies to:

- the planner closing itself (`selfCloseCheck` in `bin/session.mjs`, site 4) and closing another session (`doClose`, site 5): the substring and session-name tests go; the idle and who-started-it conditions stay;
- a fresh planner replacing an older one (`settleRoute` in `bin/action.mjs`, `owner-words-needed`, site 6): the name test goes; the refusal names the older session in its question;
- branch release (`ownerNames` in `bin/lib/branch-cleanup.mjs`, site 7): the branch is named by a structured, repeatable `--release <branch>`; the eligibility facts stay;
- a session start's approval (`launchDecision` in `bin/lib/session-ops.mjs`, site 13): an owner turn after the plan passed review, or `--covered-by` a recorded approval;
- acceptance (`grantWords` and the `grant-mismatch` comparison in `bin/lib/complete-route.mjs`; `checkWaiver` in `bin/lib/complete-steps.mjs`, site 11): the grant and the waiver are read from the acceptance entry's fields, with the owner's words kept there as a record; `--approval` on that route goes.

When the session record cannot be read, the command says so and asks the owner once more, as item 3's round count does: one extra stop, never a missed one.

Rejected: keeping the 12-character substring test with a short-message exception (still decides by words, and refuses "close it"); trusting any `--owner-words` string with no turn check (lets an agent proceed with no owner turn at all).

### 2. A plain approval accepts every recommendation at its stop

`planning.protected-meaning` (framework.md, the sentence "A bare approval ('yes') answers only the main question; ask any other again, alone, or drop it.") is replaced: an approval at a stop accepts every recommendation presented there, unless the owner excludes one; a point presented without a recommendation is asked again, alone, or dropped. Optional items and follow-up destinations are presented as recommendations, so they need no second stop. `## Owner answers` lines may carry the approval's words; the equality test in `ownerAnswersProblem` (`bin/lib/route.mjs`, site 10) goes, and the one-line-per-question structure stays. Takes follow-ups [approve-covers-all-recommendations](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-approve-covers-all-recommendations.md) and [close-on-plain-yes](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-close-on-plain-yes.md).

Rejected: only deleting the sentence (the Owner answers check would still refuse the same words twice).

### 3. Other text checks on the owner's words

- Follow-up cleanup order (`bin/lib/complete-route.mjs`, the "take up/next" regex, site 12): by status, then date.
- Measurement (`approvalWords` in `bin/lib/measure.mjs`, site 15): approval stops are counted from owner turns followed by an entry whose `authority` is not none, not from distinct quoted strings.
- Trace table (`bin/lib/trace-table.mjs`, site 17): a dropped row is `dropped` with the owner's words, checked as present; the fixed text "dropped, owner approved" goes.

### 4. Where the owner's words go: one owner

`owner.authority` gains the paragraph "In the record", from research.md entry 18: the owner's words go in the `authority` line of the entry that rests on them, as said, or `none needed`; the one test for reusing an earlier owner message moves there; and the format `measure` reads is named. `record-header`, `sessions.owner-questions` and `routing.entry-action` keep their own points and cite it instead of restating it. No new rule.

### 5. Easier stops

- The completion stop's acceptance report puts the proof first (what was checked and its result), then status and optional items.
- `owner.clear-communication` says to name an item first, with any code in brackets after; the cards that present items follow it. Takes follow-up [name-first-not-codes](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-11-30-name-first-not-codes.md).
- `session start` repeats its result on its last line ("result: refused, session not started"). Takes follow-up [launch-refusal-hidden-at-top](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-11-30-launch-refusal-hidden-at-top.md).
- The suggested corrected call is built by the same validation the command runs, so `--approval` replaces `--covered-by`. Takes follow-up [corrected-call-refused](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-11-30-corrected-call-refused.md).

### 6. Drafts left by closed sessions

A route commits, with its own drafts, every follow-up draft for its target whose writing session is closed or no longer known to the harness (`bin/action.mjs`, the "other drafts, left where they are" list). A draft of an open session is still left and named. This settles the drafts the routes of this idea have left (12 in the primary checkout and one in the merged worktree `kit-breaking-defect-fixes`).

## Files and state it may change

`.openspec-kit/bin/session.mjs`, `bin/action.mjs`, `bin/lib/session-ops.mjs`, `bin/lib/session-adapter.mjs` (the word helpers `quoting`, `quotes`, `namesSession` go when no caller is left), `bin/lib/branch-cleanup.mjs`, `bin/lib/complete-route.mjs`, `bin/lib/complete-steps.mjs`, `bin/lib/route.mjs`, `bin/lib/measure.mjs`, `bin/lib/trace-table.mjs`, `bin/lib/cleanup-list.mjs`, the matching `bin/check-*.mjs` cases; `.openspec-kit/framework.md` and the files the kit renders from it (`AGENTS.md` rule block, cards, `.openspec-kit/trace/`); the templates that carry owner words; `docs/` where a command's options are described; this change folder. Kit session state: the time of an owner-action refusal.

## Documentation

`framework.md` command contracts for `session close`, `session start`, `branch-cleanup`, `change.complete` and `measure`, and the rules `owner.authority`, `planning.protected-meaning` and `owner.clear-communication`, updated in place; rendered copies regenerated.

## Execution direction

Model roles: the kit's defaults (`.openspec-kit/config/model-roles.yaml`: planning Opus 5.5 low, plan review Opus 5.5 medium, delivery review Opus 5.5 low, execution and workers Sonnet 5.5 medium), with no change-level layer. The owner asked, at this change's meaning stop: "can we use the defaults for this one?"; their confirmation is asked before the first review starts, and change.write adds a layer only if they choose otherwise. Test runs follow the test-run budget of `docs/testing.md`: targeted checks only. No live model tests.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- Read-only access to this host's session records: times and counts of owner turns only, no content kept.
- Committing, through the routes, follow-up drafts left by closed sessions in this repository's primary checkout and in the worktree `.osgk-worktrees/kit-breaking-defect-fixes`.
- No network use, no live model runs, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, after the owner's yes there.

## Risks / Trade-offs

- A turn check accepts any owner turn, including one that says no. The agent reads the words and records them; the kit cannot tell yes from no, by the owner's rule.
- Shares `session.mjs`, `bin/lib/route.mjs` and `framework.md` with active change `kit-upgrade-and-release-bundle`; whichever change lands second brings main in first.
- Committing another session's draft could commit a half-written note; only drafts of closed sessions are taken, and each is named in the route's output.

## Owner answers

approval: answered: "1. yes 2. yes 3. yes ."

## Self-check

Checked against the list in `what-solution`: (a) justified by research.md entries 15 and 18 and the five follow-ups; (b) baselines: one change for all of version 7's item 4, and only removing the bare-approval sentence, both rejected in sequence version 8; nothing taken from item 5; (c) overlap with `kit-upgrade-and-release-bundle` stated; site 16 and sites 19 and 20 placed elsewhere; (d) intent done items 3 and 5 served (fewer avoidable stops, every approval point kept); done item 4 in part (names first), the rest in item 5; (e) each check case tied to one site or follow-up; (f) one change; (g) envelope names the session-record read and the draft commits; (h) plain language. Uncertain: whether every site has a refusal time to measure from; a site without one asks the owner once more. Differs from the approval: file names, the "result:" wording and the trace-row form are detail not spoken at the stop; the model roles await the owner's answer, as Execution direction says; no change of meaning.
