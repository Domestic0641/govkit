# Plan Review: runtime-renderer-parser-checker

## Round 1 (automatic entry from Change Initiate)

### Preflight

- **Entry provenance:** `automatic`. The first complete plan from Change
  Initiate, at checkpoint `1edda82b`.
- **Placement:** branch `change/runtime-renderer-parser-checker`; worktree
  `~/.paseo/worktrees/2zzjpg1o/runtime-renderer-parser-checker` (Paseo
  workspace `wks_11d1742a1d04fe10`); trusted base `382ef2e1` (equal to
  `origin/main`); clean. This session is marked as the change's planner.
- **Review baseline:** none; first review of the plan.
- **Complete-plan readiness: `ready`.** `isPlanningComplete: true`;
  proposal, design and tasks done; specs skipped (`skip_specs: true`, no
  delta files). No accepted requirement owner is affected: `openspec-kit2/`
  is outside the release payload, and `line-ending-tolerance` governs the
  kit's own readers, not this parser (design D10). One Evidence and
  Acceptance Plan in `proposal.md` (Automated Evidence 1–13, Human
  Acceptance 1, sequential). One Documentation Plan in `design.md`. Task
  ledger: 32 tasks in six groups, each with its proof, and a Workflow
  follow-up section. `openspec validate --strict` passes; staged whitespace
  clean against the merge base.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  runtime-renderer-parser-checker --target-ref origin/main --json` →
  `passed`; no paths, no findings, no preserved evidence.
- **Round count:** 1 of the current count.
- **Coverage:** `new`.
- **Rigor: Focused.** Factors:
  - scope: one non-normative folder (`openspec-kit2/`) and three workspace
    tooling files; reversible by revert;
  - risk: 11 agent-read lines in `framework.md` change form, and the
    front end depends on the parser's shape;
  - complexity: moderate (parser forms, six new invariant checks, a
    renderer, one check script);
  - uncertainty: the invariant 4 rule and the card's content;
  - alternatives: compared at planning (byte-exact round trip, a new
    parser, rendering through the front end); none is credible enough to
    need Deep review;
  - no earlier claims invalidated; B1b's accepted card is the comparison
    baseline.
- **Stage 1 mode:** isolated (automatic, `new`, Focused). Role
  `plan-reviewer`, default tier → `claude-bridge/claude-opus-5-5` medium;
  setting `ask-on-escalation`, host layer.

### Stage 1 (isolated)

- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `bbece986` ("Review #1 [eed5d6bf]"). Requested and observed identity:
  `pi-reviewer`, `claude-bridge/claude-opus-5-5`, medium. Dispatch:
  `session-handoff.mjs start --kind plan --coverage new --round 1`.
  Cleanup done; repository post-check `completed`. Limitation: the
  post-check cannot detect pushes or writes outside the worktree.
- **Result:** six findings and a Limitations section; the result validated
  with no format problems. No owner feedback was supplied.
- **Reviewer limitations:** it ran no commands, so every measured claim
  was taken from the plan; it read B1b's cards, `check-mapping.mjs` and the
  front end only in part.

### Stage 2

Each finding was checked locally before its disposition.

| # | Finding (short) | Local check | Disposition |
|---|---|---|---|
| 1 | D4's invariant 4 rule is ambiguous ("last deciding step"), misses records an owner escape leaves unwritten, and its base finding is unprototyped | Prototype `/tmp/c1plan/proto/inv4.mjs`, with today's bracketed conditions taken as `when:`. The literal rule (any producer up to the exit point) misses `change.propose`'s proposal and design, so it cannot detect the removal of their `when:`. A rule faithful to schema §5 (M1) and §6 finds exactly two records without a condition: `change.complete` › completion on `not accepted` (owner decision 2) and `idea.intent`'s `idea › intent` on `route elsewhere` | Accepted, material. Rule restated below. The `idea.intent` line needs an owner decision (below) |
| 2 | Rendering every cited rule in full departs from the schema's `linked` value (schema §2 line 65, §8 line 409) without saying so; the same holds for selective facts (line 66) | 14 rules are `Applies: linked`; `runtime.md` lines 34 and 44 say the card renders rules in full, not as links | Accepted. D5 states the choice and the divergence; the HANDOFF record (AE12) routes the schema §2 and §8 wording and the selective-fact wording to the conversion roadmap (A4b) |
| 3 | How the card finds and shows templates is unspecified for `openspec:` entries and entries with no Template | The four `change` entries are `Template: openspec: <artifact>`; `drafts` has no Template | Accepted. The renderer reads each entry's `Template` field. A `templates/…` path is shown in a closed fence. An `openspec:` value is shown as the field text, with no fence. No Template shows nothing. AE5 asserts all three cases on `change.propose` and `change.write` |
| 4 | Task 2.5 proves no new code: the Isolation check and the `review.worker` caller list already cover invariant 16 | `framework.mjs:292` and `:297` | Accepted. Invariant 16 is recorded as already covered; task 2.5 keeps only its failing example; D4's row is corrected |
| 5 | The Notes inventory does not flag the `plan-readiness` Kind conflict, or the `change.write` Notes sentence C1 makes stale | `framework.md:537` holds both sentences; the Commands catalogue gives `plan-readiness` `Kind: helper` | Accepted. Task 6.3 records the Kind conflict for the follow-up change, and every Notes sentence C1 makes stale. Added from the local check: `idea.intent`'s Notes say "the route commits nothing" for `route elsewhere`, but by invariant 4 that re-route commits the review entry that `review-objective` wrote. The inventory records this too |
| 6 | The mapping checker's warning counts have no baseline, and restoring the draft paths brings back other warnings | Not measured in this round | Accepted. Tasks 5.1 and 5.2 record the warning counts at base, after 5.1 and after 5.2, and explain each rise. AE8's "exactly the `preamble:batching` rows" is measured from the count after 5.1 |

**Restated invariant 4 rule (Finding 1).** For each terminal route
(`next`, `re-route`, `end`):

- The route leaves at its last named step when that step is named with an
  answer and is not a review step. Otherwise it runs the procedure to the
  end (schema §6: "a re-route may leave mid-procedure; its `Decided by`
  says from where").
- A producing step writes on the route when it runs before the route
  leaves. A judge step counts as writing only when no act step later in
  the procedure produces the same record: content a judge step develops in
  conversation is written by the act step after the approval (schema §5,
  M1).
- A record with no writing step on some terminal route must carry `when:`.

At base this rule reports the two records above, and no others.

**Owner decision needed (Finding 1).** `idea.intent`'s Records line
``- `idea` › intent — `develop-objective`, `write-intent` `` has no
condition. On `route elsewhere` the owner routes the idea before
`write-intent` runs, so the intent is not written; schema §5 says the same
("an owner escape at the approval stop … commits nothing for that record").
Options:

- **A (recommended):** add `· when: the intent is approved` as D3's fourth
  edit. Form only, like owner decision 2: it states what the route already
  does. `framework.md` then checks at 0 problems.
- **B:** leave the line as it is. The faithful rule then reports this
  line, so AE3 (`check()` at 0 problems) fails. Narrowing the rule to
  avoid that would also stop it from catching `change.propose`'s records.

**Correction class and route.** Findings 2–6 and the rule restatement in
Finding 1 are within protected meaning. Option A adds one line to D3's
list of agent-read edits, so it needs the owner's choice before Change
Update. Expected coverage of the correction: `bounded` (it replaces neither
the result nor its framing). Route: Change Update in this session → Plan
Review round 2, context-integrated.

**Minimum sufficiency.** Every correction adds precision or a record. None
adds a component, task group or effect. Finding 4 removes planned code.

**Owner decision (Finding 1):** "A". `idea.intent`'s intent line gains
`· when: the intent is approved` as D3's fourth edit. Recorded in the
design as decision 5.

**Status:** not stable. Corrections go to Change Update in this session
(`bounded`), then Plan Review round 2, context-integrated.

## Round 2 (Change Update return from round 1)

### Preflight

- **Entry provenance:** `automatic`; Change Update return at `f97b2727`.
- **Placement:** same branch and worktree; base `382ef2e1` (equal to
  `origin/main`); clean.
- **Review baseline:** `9f82012c` (round 1's record) → `f97b2727`.
- **Changed paths:** `proposal.md`, `design.md`, `tasks.md` and this
  record. Labels implemented: round 1 Findings 1–6 and owner decision 5.
- **Complete-plan readiness: `ready`.** `isPlanningComplete: true`;
  `skip_specs: true` kept (no accepted behaviour changes; no delta files).
  Labels unchanged: Automated Evidence 1–13, Human Acceptance 1. Task
  ledger: 32 tasks, six groups. `openspec validate --strict` passes;
  staged whitespace clean.
- **Practice archive:** `passed`; no paths, no findings.
- **Round count:** 2 of the current count.
- **Coverage:** `bounded`. The correction replaces neither the result nor
  its framing.
- **Rigor:** Verification. Stage 1 is context-integrated.

### Stage 1 (context-integrated)

Each correction was checked against its finding and the source:

- **Finding 1:** D4 states the rule, its limit (an act step's own "skip
  when" stays the author's to state) and the rejected simpler rule. Its
  "Present finding" matches the prototype's output: two records, and every
  other flagged record already has a condition. D3 item 4, decision 5,
  task 1.2 (11 lines), task 2.1 (both failing examples, with the
  base-finding proof on a parsed copy), AE10 and the Risks count (12 lines)
  agree.
- **Finding 2:** D5's paragraph cites `runtime.md` and schema §2 and §8.
  Task 6.2 and the proposal's routed work carry it to A4b.
- **Finding 3:** D5's table, task 3.1, task 3.3 and AE5 agree.
  `change.propose` records proposal and design (`openspec:`), and
  `change.write` records `drafts` (no Template), as the parse shows.
- **Finding 4:** D4's row 16 and task 2.5 cite `framework.mjs:292` and
  `:295–297`, which match the code.
- **Finding 5:** task 6.3 lists the two stale sentences, the
  `plan-readiness` conflict and the "commits nothing" conflict.
- **Finding 6:** D7, tasks 5.1 and 5.2, and AE8 record the warning counts
  at three points and measure the rise from the count after 5.1.
- **Unchanged:** the effect envelope (local Linux only), the Documentation
  Plan, the non-goals and the scope paths. No new finding.

### Stage 2

- **Result: stable** at `f97b2727` plus this record.
- **Acceptance preview:**
  - Automated Evidence 1–13: planned, each with its task and proof in
    `tasks.md`.
  - Human Acceptance 1 (the owner's read of the rendered card): planned
    for Change Review. Not inferred.
- **Execution authority:** the owner's Change Initiate confirmation ("ok
  approve", `initiate-planning-meaning-confirmation`), which also
  authorizes Change Execute once Plan Review returns the plan stable. It
  covers the plan's effect envelope. Execution was not withheld. Owner
  decision 5 ("A") confirmed a correction within that authority.
- **Next:** Change Execute in a fresh session, `worker` role, default tier
  (`claude-bridge/claude-sonnet-5-5`, medium).

## Round 3 (from Change Review round 1)

### Stage 2: possible plan changes P1 and P2

- **Source:** `findings.md`, Change Review round 1. Provenance: `human`.
- **P1, accepted:** a rule that a rendered template names is rendered on the card. Owner: "question a - yes".
- **P2, accepted:** the full-text guardrail from B1b is added to `project.spec-text`'s Definition. Owner: "ok B2". This is the only edit in C1 that changes what `framework.md` says; it was owner-chosen and is recorded as decision 7 (D11).
- **Change Update** applies both, plus the Change Review fixes, as follows:
  - **proposal:** What Changes, Impact, non-goals, AE14 and AE15.
  - **design:** D5 row and paragraph, D11, decisions 6 and 7, and a risk.
  - **tasks:** group 7, tasks 7.1 to 7.5.

### Stage 1, bounded, context-integrated

- Coverage is `bounded`. Rigor is Verification. Stage 1 ran in this session.
- Checked:
  - each new claim has a task and a proof;
  - the D11 sentence is taken from `h6.md` lines 342–343;
  - the scope lines name D11 as the one exception;
  - `openspec validate --strict` passes;
  - the effect envelope is unchanged: local Linux only.
- No new finding.

### Result

- **Result:** stable.
- **Execution authority:** owner "approve", given to the proposed route (Plan Review → Change Update → Plan Review → Change Execute → this Change Review). It covers group 7 only.
- **Follow-up review:** the owner approved an isolated follow-up Change Review with Opus 5.5 high. It covers:
  - group 7;
  - `notes-inventory.md` (AE13);
  - the task 5.1 adopted-draft logic;
  - the 5.3 README sentences.

## Round 4 (from Change Review round 2)

### Stage 2

- **Source:** `findings.md`, Change Review round 2.
- **Finding 1:** resolved by the owner's "ok f1c". D11 is withdrawn, and decision 7 records why: A3's proportional rule replaced B1b's guardrail, citing B1b report §4 and §6. AE15 now checks that the sentence is absent.
- **Findings 3 and 6(c):** the D7 tracing scope and the D5 paragraph placement are corrected in the design.
- **Finding 7:** falls away with D11.
- **Findings 2, 5, 6(a), 6(b) and 6(d):** in tasks 8.2–8.5.

### Stage 1, bounded, context-integrated

- Coverage is `bounded`. Rigor is Verification.
- Checked:
  - each round 2 finding maps to a task or a design edit;
  - no D11 claim remains in the proposal or the design except decision 7's record of the withdrawal;
  - `openspec validate --strict` passes;
  - the effect envelope is unchanged.
- No new finding.

### Result

- **Result:** stable.
- **Execution authority:** owner "approve" for this route, and "ok f1c" for this correction round. It covers group 8 only.
- **Next:** the Change Review that follows is bounded and runs in the planner session. It is round 3 of the current count, so any new defect batch stops for the owner.

## Round 5 (from Human Acceptance 1)

- **Source:** the owner's read of the card, recorded in `findings.md` (Human Acceptance 1). Provenance: `human`. Owner direction starts a new count, so this is round 1 of that count.
- **Stage 2:**
  - L1 and L2 are accepted as renderer layout (D5, decision 8, tasks 9.1–9.4).
  - T1–T4 are owner-routed to the Notes-move change. They are not dispositioned here.
  - S1–S3 go to the strategy reconciliation.
- **Stage 1, bounded, context-integrated:**
  - Each layout item has a task and a proof.
  - No `framework.md` edit is added.
  - `openspec validate --strict` passes.
  - The effect envelope is unchanged.
  - No new finding.
- **Result:** stable.
- **Execution authority:** owner "make layout fixes". It covers group 9 only.

## Round 6 (from Human Acceptance 1, second read)

- **Source:** the owner's second read, recorded in `findings.md`. Provenance: `human`.
- **Stage 2:**
  - L3 is accepted as layout (D5, tasks 10.1–10.2).
  - T5 is owner-routed to the Notes-move change.
- **Stage 1, bounded, context-integrated:** L3 has a task and a proof. No `framework.md` edit. `openspec validate --strict` passes. No new finding.
- **Result:** stable.
- **Execution authority:** owner "yes". It covers group 10 only.
