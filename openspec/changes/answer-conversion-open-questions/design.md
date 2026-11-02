# Design: answer-conversion-open-questions

## Context

Roadmap A3 collects the owner's open questions about the conversion. The
answers come from the owner's walkthrough and the amended plan confirmation
(proposal, Origin). This design fixes where each answer lands and how
delivery proceeds. The words are in `drafts/settled-realization.md` (SR).
The planner checked every SR OLD anchor at base `81a1ffe6`, and each occurs
exactly once in its file.

## Goals and non-goals

- **Goals:**
  - each answer recorded once, dated, in STATUS;
  - each answer written where A1b, A4a and C1 will read it;
  - the HANDOFF items marked;
  - the three pending owner readings made this change's Human Acceptance.
- **Non-goals:**
  - `framework.md` and the schema, which A4a adopts;
  - `change.execute`, which is A1b's;
  - card layout, which is C1's;
  - HANDOFF #11 and #14;
  - any design the walkthrough did not settle.

## Decisions

### D1. Models and sessions

- **Planner and presiding Stage 2:** this change's planner session
  (Claude Opus 5.5).
- **Plan Review:** automatic from Initiate. Isolated Stage 1 runs on
  `claude-bridge/claude-opus-5-5` at medium, the host `plan-reviewer`
  default the owner named. The planner presides.
- **Change Execute:** the worker default from this change's
  `model-roles.yaml`, `claude-bridge/claude-opus-5-5` at medium. The
  first-line tier (high) is used only with owner approval. Execute is
  mechanical: it applies SR and returns anything it cannot apply exactly.
- **Change Review:** isolated Stage 1 on `claude-bridge/claude-opus-5-5` at
  high. This plan names that pair as the controlling plan for isolated
  review. The planner presides over Stage 2.
- **Change Complete:** the worker default.
- No work sittings, no Windows hosts, and Sonnet 5.5 is never used.

### D2. Where each answer lands

| Answer | Lands in | SR |
| --- | --- | --- |
| Objective decision boundary (#1, H1) | `idea.intent` steps 2 and 4 | §1.1 |
| Overlap at objective and proposal; one-item sequence; superseded idea (#4, HANDOFF #12) | `idea.intent` step 4, `change.propose` step 5, `idea` and `idea-ledger` Write rules | §3 |
| Review `subject` (#13) | `idea-ledger` Write rules, template, two examples | §4 |
| `project.context` (#19) | its Definition and Kit source | §5 |
| `blocked-route` (#18) | its Statement, Kit source, mapping row | §6 |
| Explorer (#16) | `worker` Definition and Kit source | §7 |
| `verify-units` fold (#10) | `change-ledger` Write rules, evidence template, mapping | §8 |
| Defaults (#15) | `integrate-paths` command; R44 sentence; records | §9 |
| PA33, PA32 | `change` Write rules; two Kit sources | §10 |
| Card questions (B1) | preamble Summary fields and three topics; `idea.intent` spec reading | §1.2, §11 |
| PA20 | `idea.intent` Notes | §1.3 |
| Infrastructure Q1 to 3 (#17) | `infrastructure-requirements.md` | §12 |
| Records | STATUS, HANDOFF §c, for-owner sheets | §13 |

### D3. Recorded before-counts (base `81a1ffe6`)

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 0 problems, 0 warnings | 0 problems, 0 warnings |
| frame | 0 problems, 36 warnings | 1 problem (R475b `*`), 36 warnings |
| change | 0 problems, 19 warnings | 23 problems, 19 warnings |

The `framework.md` check reports 0 problems, and `check-server` reports 0.

### D4. Decided here, not by the executor

- **PA20's Context field stays as drafted.** The field form names one record,
  and `framework.mjs` accepts only that form. The Notes therefore state the
  reading, and the form that can name either ledger is left to A4a as schema
  wording.
- **The fold changes only the ledger rules and the evidence template.** The
  `change.execute` action and the example runs are A1b's.
- **`integrate-paths` gets a catalogue entry and a command item.** Ledger
  rows R398, R497 and R499 keep their destination, `command:integrate`.
- **The new preamble topics take their text from B1b's accepted baseline**
  and the schema. Card-layout pointers are left out.
- **The overlap text states the owner's dispositions and no mechanics.**
  The steps flag overlap for the owner's disposition and name the
  dispositions in the owner's words; a withdrawal at the objective drops the
  idea with nothing recorded. How a disposition is stated and carried to the
  other work, and routing for every overlap scenario (including a change
  already written that a new idea then affects), are roadmap item A6's; the
  Notes, the decision log, the infrastructure doc and HANDOFF item 41 say so
  (owner, 2026-11-02, after Plan Review round 4, replacing round 1's mapping
  onto existing Options). The single change route's Mutates and Records for
  a replaced sequence entry, and which steps may stop for a lone owner
  decision, are A4a's (round 1, findings 4 and 7).
- **For an objective, the protected meaning is its shape.** The owner's
  answer applies the existing `planning.protected-meaning` rule to
  `idea.intent`; it adds no principle. `approve-and-pursue-now`,
  `write-intent`'s Blocked if, `review-intent` and the rule's Kit source say
  so, so the action and the rule give one answer (Plan Review round 3,
  finding 3).
- **The examples follow the #12 answer.** The three example passages that
  called the superseded sequence entry an open question now show it
  replaced (round 3, finding 1).
- **`how-to-read-a-step` includes `delegate`** and its four fields, quoted
  from the schema, since the topic covers every action (round 3, finding 2).
- **`write-intent` repairs inside the shape without a stop**, consistent with
  the owner's decision boundary (finding 3).
- **What the executor returns rather than decides:** an OLD anchor that does
  not match once, a checker difference not explained by an SR item, and any
  wording SR does not give. These go back through Change Update.

### D5. Model overlay

`model-roles.yaml` sets the worker role as in D1. Planner and plan-reviewer
inherit host defaults. The Change Review pair is named in D1 because the
overlay has no role for Change Review Stage 1.

## Risks and trade-offs

- **An anchor differs from the file.** The planner checked every anchor
  once. If one still fails, the executor returns it under D4.
- **New items raise checker warnings.** The new topics and the
  `integrate-paths` command have no ledger rows of their own. A changed
  warning count is named and explained, as Automated Evidence 1 requires.
- **Human Acceptance 2 to 4 may produce corrections.** The owner may correct
  drafts this change did not write. Those corrections are new work through
  the roadmap, not a reason to reopen A3, unless they concern an SR edit.

## Effect envelope

Local delivery only, on this VPS in this worktree:

- editing the listed files;
- running the read-only Node checkers (seconds each);
- `openspec validate`;
- git.

No remote hosts, no installs, and no publication beyond the `balanced`
policy's checkpoints.

## Documentation Plan

| ID | Target | Change | Draft locator |
| --- | --- | --- | --- |
| DP-1 | `W/drafts/planning.md`, `W/drafts/planning.mapping.md` | `idea.intent`, `change.propose`, `idea`, `idea-ledger`, `project.context`, `research` edits | SR §1 to §5, §10.2 |
| DP-2 | `W/drafts/frame.md`, `W/drafts/frame.mapping.md`, `W/conversion/frame/catalogue-additions.md` | `blocked-route`, `worker`, `change-ledger`, `integrate-paths`, preamble topics, mapping rows | SR §6 to §9.1, §11 |
| DP-3 | `W/drafts/change.md`, `W/drafts/change.mapping.md`, `W/drafts/rules.md`, `W/conversion/change/ledger.md` | R44, PA33, PA32, `open-items` Summary | SR §9.3, §10, §11 |
| DP-4 | `K/templates/...` (eight files) | `subject` value; Verification section and its example; the replaced sequence entry in three examples | SR §3.3a, §4, §8 |
| DP-5 | `K/docs/infrastructure-requirements.md`, `K/docs/context-transitions.md` | Open questions answered; the overlap bullet; the explorer row and Q3 | SR §12 |
| DP-6 | `W/STATUS.md`, `W/HANDOFF.md`, three for-owner sheets | Decision log, A3 section, item marks, results | SR §13 |
| DP-7 | `openspec/changes/answer-conversion-open-questions/evidence.md` | Results for Automated Evidence 1 to 5 and Human Acceptance 1 to 4 | proposal, Evidence and Acceptance Plan |
