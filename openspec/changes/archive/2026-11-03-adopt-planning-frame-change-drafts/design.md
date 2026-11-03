# Design: adopt-planning-frame-change-drafts

## Context

Roadmap A4a adopts the reviewed planning, frame and change drafts into
`openspec-kit2/framework.md` and writes the schema wording that decided
items still lack. The owner confirmed the plan meaning (proposal, Origin).
This design fixes how the adoption is done, who writes which text, and how
delivery proceeds. The words are in `drafts/settled-realization.md` (SR).

## Goals and non-goals

- **Goals:**
  - `framework.md` holds every planning, frame and change draft item,
    verbatim, and checks clean;
  - the decided points have schema wording (SR §3 to §8);
  - the drafts are retired to history, and the tools and records still
    work;
  - Execute makes no judgment.
- **Non-goals:**
  - parser, checker and renderer changes (C1);
  - the review, execute and complete workflows (A1, A4b);
  - routing (A6);
  - the renderer proof (C1).

## Decisions

### D1. Models and sessions

- **Planner and presiding Stage 2:** this change's planner session,
  `claude-bridge/claude-opus-5-5` at medium.
- **Wording sitting:** one work launch on `claude-bridge/claude-fable-5-1`
  at medium, which writes SR §3 to §8 and nothing else. The planner folds
  the result into the plan. This is the only Fable use.
- **Plan Review:** automatic from Initiate. Isolated Stage 1 on
  `claude-bridge/claude-opus-5-5` at high; the planner presides.
- **Change Execute:** `claude-bridge/claude-opus-5-5` at medium, as a
  mechanical application of SR. An unsettled judgment returns to the
  planner; it is not handed to a stronger model.
- **Change Review:** isolated Stage 1 on `claude-bridge/claude-opus-5-5`
  at high, named here as the controlling plan for isolated review. The
  planner presides over Stage 2.
- **Change Complete:** `claude-bridge/claude-opus-5-5` at medium.
- `model-roles.yaml` sets planner, plan-reviewer and worker as above.
- **Second Fable sitting:** only with the owner's yes, and only if the
  sitting or the inventory finds more than about five judgment items
  beyond SR §3 to §8.
- No Windows hosts. Sonnet 5.5 is not used.

### D2. Adoption by verbatim splice, not by serializer

`framework.mjs`'s `serialize(parse())` is model-stable but lossy on
`framework.md` itself: it moves the review fields `Of:` and `Against:`
after `Mutates`, and drops the parenthetical condition text on Records
lines (87 diff lines at base). Adoption therefore splices each draft's
`##` item, from its heading to the next, as raw text into the matching
section of `framework.md`. T (`tools/assemble.mjs`) does this
deterministically, places items as SR §9 lists, and exits without writing
if any draft item is unplaced, duplicated, or would land in a section that
is not empty where SR expects it to be. A dry run at base placed every
item, and `check()` reported 0 problems.

The drafts' section intros are drafting notes (provenance and "Retired
here" pointers) and are not adopted. The one intro statement that holds for
the adopted text, that preamble topics are stated once for every action,
becomes the preamble's opening sentence (SR §9).

Item `Status` values are kept as the drafts give them. `draft` marks
wording the agent wrote for the owner to replace. Ten `framework.md` rules
marked `owner` are replaced by drafts marked `draft`, because the agent
merged kit text into the owner's wording; marking the merged text `owner`
would claim wording the owner did not write. The proposal lists the ten,
the adoption map records each status change, and Human Acceptance 1 asks
the owner to accept the merged wording or name rules to restore.

### D3. Drafts retire to `W/history/adopted-drafts/`

All four draft files and their mapping files move together, so the mapping
files keep tracing the adopted items by id. The 8 pointers in the adopted
text that name a draft or mapping file are rewritten to the new location by
T. Pointers in the workspace's dated records (STATUS, HANDOFF items,
audits, launch prompts, distillations) are history and stay as written;
the workspace README and the new `history/adopted-drafts/README.md` say
where the files went.

Effects verified at base on a scratch copy:

- `check-mapping.mjs` reads `drafts/<workflow>.md` when present and
  `framework.md` otherwise; after the move its counts equal the before
  counts for all three ledgers, normal and strict. Its drafts-only checks
  (strict step and route resolution, tracing to ledger rows, cross-ledger
  citation warnings) do not run after the move, so the drafts-present run
  after every SR edit (task 2.4) is the traceability proof, and the lapse
  is recorded for C1 (HANDOFF item 43 (e));
- the framework server tolerates an empty `drafts/`: `/drafts` serves, and
  `/api/drafts` reports 0 actions.

### D4. The `change › drafts` entry has no Template

Its Template value, `the target document's own form`, names no template
file, so `/api/data` reports a missing template (the only problem after
adoption). The Write rules already say each draft takes its target's form.
SR §2 deletes the Template line; the serializer and `check()` treat it as
optional.

### D5. Who decides what

- **Planner (mechanical):** SR §1, §2, §9 to §11.
- **Fable sitting:** SR §3 to §8, from the confirmed meaning and the
  owner's item 2 wording; its notes are `wording-sitting.md`. For item 2
  the confirmed meaning left one choice to the sitting: how `review.dispose`,
  whose only owner stop is the round limit, handles an owner need raised at
  a step without a `Stop` (routing to an action whose step allows input,
  or a narrow stop in disposition only if routing cannot cover every case).
  The sitting chose routing: every layer the owner decides at has an
  approval stop (`idea.intent`, `idea.propose-sequence`, `change.propose`),
  so the need goes to the earliest one that can ask it, and a need no stop
  can ask is a gap in the action set, not a stop in disposition. Human
  Acceptance 1 asks the owner to confirm it.
- **Parser limits respected:** the two-record Context form and `when:` are
  schema wording; `idea.intent`'s Context field and the Records lines keep
  the forms `framework.mjs` reads until C1 (§11 says so), so `check()`
  stays at 0.
- **Open points go to their owners, not into this change:** the sitting's
  open points (a `review.dispose` sentence, template lines, a second
  two-record contingency, the schema's conditional-records list and status
  line) are recorded as HANDOFF §c item 43 with the roadmap item that takes
  each. None is needed for the adopted text to be correct.
- **The executor returns rather than decides:** an anchor that does not
  match once; a T error; a checker difference not explained by an SR item;
  any wording SR does not give. These go back through Change Update.

### D5a. Corrections after adoption

Change Review can find a gap in the settled wording after the drafts are
retired. Such a correction goes through Change Update into SR §12. It edits
`K/framework.md` and the schema directly and leaves the frozen copies in
`W/history/adopted-drafts/` unchanged, and the history README records the
difference. Automated Evidence 2 and 4 are rerun for the corrected items
only. Evidence that does not depend on the corrected text, including the
traceability run of task 2.4, stays valid. SR §13, the owner's correction
after Change Review round 2, follows the same rule.

### D6. Recorded before-counts (base `f5900359`)

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 0 problems, 0 warnings | 0 problems, 0 warnings |
| frame | 0 problems, 36 warnings | 1 problem (R475b `*`), 36 warnings |
| change | 0 problems, 19 warnings | 23 problems, 19 warnings |

The strict problems belong to rows that the execute workflow will settle
(A1b). `framework.md`'s `check()` reports 0 problems; `check-server`
reports 0; its `/api/data` line reports 0 problems and its `/api/drafts`
line 6 actions and 1 problem (D4's Template value).

### D7. Order of work

The SR edits to the drafts (§2 to §8) come before assembly, so the adopted
text is the corrected text and one assembly suffices. The schema edits
(§3 to §8) and the distillation renames (§1) are independent of assembly.
The move (§10) comes after assembly and the checks of the assembled text.

## Risks and trade-offs

- **The splice depends on draft layout.** A `##` line inside an item's
  body would split it. T's placement check catches a lost or duplicated
  item, and Automated Evidence 2 compares every item's text.
- **New declarations may raise checker findings.** SR §5 adds Write rules
  paragraphs, not items, and the sitting's scratch run showed no changed
  count. `check()` and the mapping checkers run after assembly anyway; a
  changed count is named and explained.
- **Fable's wording may be wrong in substance.** Plan Review at Opus high
  reads it before execution, and Human Acceptance 1 reads it as landed.
- **Records name items the sitting settled.** SR §11's STATUS and HANDOFF
  text was revised to match §3 to §8 before the plan checkpoint.

## Effect envelope

Local delivery only, on this VPS in this worktree:

- editing the listed files and moving the drafts with `git mv`;
- running T, the read-only Node checkers and a local framework server on a
  loopback port (seconds each);
- `openspec validate`;
- git.

No remote hosts, no installs, and no publication beyond the `balanced`
policy's checkpoints. The public framework site changes only when `main`
does, at Complete.

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `K/framework.md` | Adopted rules, facts, commands, profiles, preamble, actions, Information | SR §9 (via the drafts, after SR §2 to §8) |
| DP-2 | `K/schema/action-schema.md` | Route `Command` invariant, `when:`, stops and the §6b exception, two-record Context form, route write removing a replaced record, draft wording adopted, §11 | SR §3, §4.1, §6, §8.1 |
| DP-3 | `W/drafts/*.md` before assembly | Template line; `blocked-route`, `findings-route`, `open-items`, `recovery.bounded`; `change-ledger` and `research` Write rules; `idea.intent` Notes; single change route and Notes; four mapping-file lines | SR §2, §4.2 to §4.5, §5, §7, §8.2, §8.3, §10.1 |
| DP-4 | `W/conversion/{planning,frame}/distillation.md` | Retired names | SR §1 |
| DP-5 | `W/history/adopted-drafts/README.md`, `W/README.md`, `K/README.md`, `K/docs/infrastructure-requirements.md` | Where the drafts went; `/drafts` view; three preamble-topic pointers | SR §10 |
| DP-6 | `W/HANDOFF.md`, `W/STATUS.md` | §a, §b, §c marks, item 43; A4a section | SR §11 |
| DP-7 | this change's `evidence.md` | Automated Evidence 1 to 5, Human Acceptance 1 and 2 | proposal, Evidence and Acceptance Plan |
