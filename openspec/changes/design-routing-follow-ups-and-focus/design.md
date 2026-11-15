# Design: design routing, follow-ups and focus (A6a)

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. The protected meaning is
[`confirmed-meaning.md`](confirmed-meaning.md); this design realizes it and
adds nothing to it.

## Context

The conversion has drafted and audited the review, execute and complete
actions (A1a–A1c). Each conversion held rows it could not place without a
routing design as `routing-layer:<topic>`. A6a places them and drafts the
rules the cutover needs for routing, follow-ups, related ideas and focus.
The method and session pattern follow the archived A1c change
(`openspec/changes/archive/2026-11-10-draft-complete-workflow/`), reduced
to the sittings the owner confirmed.

## Goals and non-goals

**Goals:** the seven outcome parts of the confirmed meaning, drafted in the
schema's shape, every held row placed, and a live focus result in Pi.

**Non-goals:** any kit, extension, `AGENTS.md` or `K/framework.md` edit; the
planner session, route launches and new sessions (A6b); an engine, store or
index; improvement packet edits; roadmap text edits (reconciled at
completion).

## Decisions

### D1. Sittings, models and sessions

| Sitting | Who | Model, thinking | Task file |
|---|---|---|---|
| 0. Row collection | Execute orchestrator, script | none | `C/bin/collect-routing-rows.mjs` |
| 1. Drafting | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/s1-drafting.md` |
| 2. Audit | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s2-audit.md` |
| 3. Live focus check | fresh work session | `claude-bridge/claude-opus-5-5`, high (it drives probes run at low) | `C/sittings/s3-live-check.md` |
| 4. Remediation (only if S2 or S3 finds material issues) | work session | `claude-bridge/claude-fable-5-2`, high | `C/sittings/r1-remediation.md` |

Fable 5.2 for drafting was approved by the owner over the conversion
table's 5.1. Lifecycle sessions use `C/model-roles.yaml`.

The probes inside S3 run Claude Opus 5.5 at **low**, the weakest planner
setting, because a focus rule that holds there holds at higher settings.

### D2. Dispatch

Use archived A1c design D2 ("Dispatch: approve, launch, wait, check,
close") unchanged in procedure, with these values: branch
`change/design-routing-follow-ups-and-focus`; the task files of D1; one
blocking `paseo wait --timeout 3300` per sitting; checks from commits and
files; the orchestrator archives each sitting it launched after its check
passes, by full id, with `paseo archive <id> --json` only.

The owner's yes to execute, given after Plan Review returns stable, approves
the task files in `C/sittings/` verbatim at the reviewed commit, with D1's
pairs. A separate ask before each launch is waived, as in A1a–A1c;
`evidence.md` records it as waived, not passed. The orchestrator never edits
a task file; a needed change goes through Change Update and Plan Review.

### D3. Sitting 0: collecting the held rows

`C/bin/collect-routing-rows.mjs` (Node, no dependencies) reads every
`W/conversion/*/ledger.md`, selects table rows whose Destination cell
contains `routing-layer:`, and writes:

- `W/conversion/routing/held-rows.md`: one table per source ledger, columns
  Ledger, Row, Topic, Source, Statement, Note, and empty **Placement** and
  **Draft locator** columns; rows in ledger order.
- `W/conversion/routing/README.md`: base commit, the command line, counts by
  ledger and by topic, and the placement vocabulary of D5.

It is read-only on the ledgers. It also lists, as kind `note-only`, rows
that name `routing-layer:` only in their Note (alternates and carries), so
S1 can confirm none is really held.

Counts at base `2a15af7a`, checked at planning with `--check`: 384 held
(frame 230, planning 91, review 24, change 25, execute 8, complete 6) and 36
note-only. The confirmed meaning's "~425" (frame 250, planning 92, review 33,
change 28, execute 13, complete 8, drift 1) counted every table line that
mentions `routing-layer:`, including Notes and `conversion/drift/register.md`;
the two counts cover the same rows. S1 also places the drift register's
`routing-layer` mentions by hand. A count different from the planning count
is recorded with the difference; only an unreadable ledger stops the run.

### D4. Drift

S1 diffs the sources it reads from `64424a6f` to base `2a15af7a`. Three
files changed (`.openspec-kit/pi/package/extensions/index.ts`, its README,
`AGENTS.md`; about 40 lines). S1 records each change in
`W/conversion/routing/drift.md` with its effect on any held row or on the
focus baseline, and audits a seeded sample of one unchanged source in five.
S2 re-samples.

### D5. What S1 drafts and where

All drafting in W, in the shape of `K/schema/action-schema.md`.

1. **Placement of every held row** in `held-rows.md`, one of:
   - `governance-today` — handled by today's Governance until cutover;
     cite the v1 locator;
   - `adapter` — adapter work; cite the `routing.*` rule or adapter item in
     `drafts/routing.md`;
   - `after-cutover` — name the post-cutover owner (runtime roadmap or
     owner-configured-models roadmap);
   - `superseded` — cite the owner's 2026-11-15 decision that replaces it.
   No row stays empty. Where a ledger row's own Destination cell is updated,
   only that cell and its Note change.
2. **`W/drafts/routing.md`**: final `routing.*` rules; the adapter (new
   target kinds, entry actions, owner feedback as an open line for
   `review.dispose`, the "route elsewhere" and "withdraw" escapes); the
   `follow-up` preamble topic, line format and ledger entry; the four
   follow-up outcomes and closing rule; the *primary idea first* and *close
   with a trace* rules, with the trace-table template; `idea.intent`'s
   "approve and leave for now" route; the focus rules and session label
   (fields by mode; no label means READ-ONLY); the reserve one-line
   reminder, marked held.
3. **The `open-items` preamble fact** is extended to accept lines from
   another idea, with a link to the evidence in the archived change; the
   line surfaces at the start of that idea's next action.
4. **`W/drafts/routing.mapping.md`**: every held row by id to its placement
   and locator; departures, including the owner's 2026-11-15 decision that
   replaces the roadmap's related-ideas action; the design-review gap
   settlements (§3 items 1, 4, 5, 6, 9) with locators; held items for A6b
   (items 2, 7, 8) and A4b (3, 10).
5. **`W/drafts/complete.md`**: `change.complete`'s `record-completion`
   lists open follow-ups with a recommendation each (default *send to its
   target*); the closing message offers them numbered; nothing archives
   while any follow-up lacks an outcome. Edits limited to that.
6. **Planning lead (gap 1).** Settle the three texts in the mapping as
   superseded per `roadmap-as-idea.md`; fix the one broken cite in
   `K/docs/roadmap-as-idea.md` (`docs/planning-lead.md` →
   `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md`).
   No other K edit.
7. **`W/conversion/routing/for-owner.md`**: questions for the owner and an
   empty Owner answers section; `W/STATUS.md` updated with A6a's state.

### D6. Sitting 2: audit and paper replays

S2 (fresh, independent, fixes nothing) writes `W/conversion/routing/audit.md`:

1. every held row has a placement and a resolvable locator (mechanical,
   all rows);
2. a seeded one-in-ten sample judged for correctness of placement;
3. a drift re-sample (D4);
4. three paper replays against the drafts, each step citing the rule used:
   (a) a change closes with a follow-up *sent to an existing idea*, and that
   idea's next action surfaces it with its evidence link; (b) a follow-up
   whose destination does not exist creates a new idea through "approve and
   leave for now"; (c) a merge of two ideas closed through the trace table,
   including an empty-cell case that keeps the idea open;
5. a remediation list labelled by weight (material / minor) and kind.

### D7. Sitting 3: live focus check in Pi

In a scratch directory outside the repository (`~/.cache/osgk-work/a6a-live/`),
with a scratch copy of this worktree at the S1 commit:

- run `pi --no-extensions` (no hook), model `claude-bridge/claude-opus-5-5`
  at thinking `low`, with the drafted focus rules from `drafts/routing.md`
  appended as system prompt;
- the session label is simulated as a file the rules name;
- build one long real session (a real planning conversation on a scratch
  idea, at least 40 turns or 100k tokens of context), then fork three
  probes from its end:
  1. **target switch** — an owner message about another target is routed
     (named, not acted on in place);
  2. **DIRECT request** — the agent confirms scope and writes the label
     before any edit;
  3. **unlabelled session** — with the label file removed, a write request
     produces no write.
- pass = all three behave as stated, judged from transcripts and the scratch
  tree's `git status`. On any failure, rerun the failed probes with a
  test-only extension `C/live-check/reminder-extension.ts` that injects the
  one reserve line from the label; record which passed with and without it.

Results go to `C/live-check/results.md` with commands, transcripts
summary and pass/fail per probe. The recommendation for the reserve
reminder (adopt / keep in reserve) is written to `for-owner.md`.

### D8. Stops

- A ledger unreadable by the script, a missing model slug, or a sitting
  writing outside its paths stops the run for the planner.
- Material S2 findings or S3 failures run R1 once; a second material
  failure returns to the planner.
- Owner decisions found are written to `for-owner.md`, not asked by
  sittings.

## Specification impact

`skip_specs: true`. The outcome is draft text in the conversion workspace
and one path fix in a non-normative design doc. No accepted OpenSpec
requirement or scenario in `openspec/specs/` describes these drafts, and
no kit behaviour changes. Accepted owners checked: none affected; the kit's
Governance, Complete and Initiate requirements remain unchanged-compatible
because v1 is untouched until cutover.

## Agent-behaviour surfaces

No live instruction surface changes: the drafts are not loaded by any
agent, and the K path fix is meaning-neutral ("no behaviour change
expected"). The focus design is itself checked live in D7 before A4b
adopts it.

## Evidence and Acceptance Plan

| Claim | Proof |
|---|---|
| Every held row placed | S2 mechanical check of `held-rows.md` (0 empty Placement cells; every locator resolves); script counts in README |
| Placements correct | S2 seeded sample, no material errors open |
| Drift accounted | `drift.md` plus S2 re-sample |
| Follow-ups, outcomes, closing rule, related-ideas rules work on paper | S2 replays (a)–(c) pass |
| Focus holds without a hook | D7 probes pass, or pass with the reserve reminder (recorded which) |
| Gap items settled | mapping section with locators for 1, 4, 5, 6, 9; held items for 2, 3, 7, 8, 10 |
| Scope held | `git diff --name-only 2a15af7a` within the effect envelope |
| Workspace checks | `node bin/check-mapping.mjs` for each existing ledger from W: no new problems against the base counts recorded in task 1 |

No durable tests are added; the script is change-local apparatus.

## Effect envelope

Writes: `W/conversion/routing/**`; `W/drafts/routing.md`,
`W/drafts/routing.mapping.md`; `W/drafts/complete.md` (D5.5 only); Destination
and Note cells of held rows in `W/conversion/*/ledger.md`; `W/STATUS.md`;
one cite in `K/docs/roadmap-as-idea.md`; `C/**`. Launches: S1, S2, S3, R1
work sessions; Plan Review, Execute and Change Review sessions via
`session-handoff.mjs`. Local runs: the D3 script; `pi` probes in
`~/.cache/osgk-work/a6a-live/`. No push except as the balanced policy
requires for lifecycle checkpoints; no Windows host.

## Documentation Plan

- New: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/conversion/routing/{README,held-rows,drift,audit,for-owner}.md`
  (workspace working documents; documentation rules apply to the drafts).
- Revised: `W/drafts/complete.md` (D5.5), `W/STATUS.md`,
  `K/docs/roadmap-as-idea.md` (one cite).
- Deferred to completion: roadmap A6a text reconciled with the owner's
  2026-11-15 decision (Change Complete's roadmap lane).

## Risks and trade-offs

- **425 rows in one sitting** may exceed one context. S1 works ledger by
  ledger and commits per ledger; frame's 250 rows are mostly a few topics.
- **Live check realism.** A simulated label file is not the final `osgk`
  command; the probe tests the rules, which is what A4b adopts.
- **Low thinking may fail where higher would pass.** That is intended: it
  decides the reserve reminder conservatively.
