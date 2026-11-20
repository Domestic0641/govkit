# Proposal: slim the rules and the always-on text (item M1)

Short names as in [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **the base** is local `main@95b6d77c5862626c36634669e2a0b07e470331e6`, **W3** is the archived change `openspec/changes/archive/2026-11-20-card-delivery-design/`, and **T** is the test environment `~/Dev/paseo-remote-exec-v2`.

## Why

W3's runs showed that the kit's gates hold: nothing was written before an approval in any of the eight kit runs. They also showed the cost. The kit took several times a bare agent's tokens to reach an approved plan, and rule summaries alone cost about 40% less than the full rules while neither agent fetched a full rule.

The rule text is the largest part of that cost. F holds 46 rules that are pasted into cards (166,586 bytes of Statements) and 11 always-on rules with 6 preamble topics that every session loads (47,749 bytes as rendered). Much of it describes what a command already does, or states a method that a capable model follows unprompted. The roadmap's principle "Weight is measured and bounded" already says that where a command does the work, the rule keeps only the judgment. The adopted text does not yet follow it.

Only four of the thirteen actions are built. Sb, C4, C5 and C6 each add cards that carry the same rules, so the text is reduced before they are built on it.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **M1, "Slim the rules and the always-on text"**, added at the base. The roadmap's own text governs. This change does not edit the roadmap.
  - **Outcome:** the rule text that reaches a session holds the boundary and the judgment that only text can hold, and no more. It names four parts: the table, the reduced text, the originals, and adoption with new budgets.
  - **Boundaries:** rules and the static text only; no rule removed without its original kept and its row in the table; nothing an agent is told changes what a command enforces, and where a cut would leave a boundary held by text alone, the text stays; no evaluation set and no scored comparison.
  - **Primary real-use proof:** the checkers pass and every card is within its new budget; each cut description of a command names what carries it; one confirming run in the test environment with W3's driver and verify script and no scoring session; the before and after sizes are recorded.
  - **Dependencies:** W3 (archived 2026-11-20); W1 and W2 (archived).
- **Reasons and limits of the roadmap's reading:** `roadmaps/action-framework/review.md`, "Measure and slim after W3 (2026-11-20)". That reading was a judgment of sizes. It did not read the command Definitions or the code. This plan did (design D2).
- **Review state of the roadmap update:** merged into local `main` and not pushed. The owner chose the local route; the published base is recorded as waived, not passed.
- **Improvement packets:** the ten active packets under `improvements/` were read by title and summary. None concerns the rule text of K. `live-check-design-lessons` and `optimize-harness-context-compaction` are the nearest: the first is about how live checks are designed and the second about a harness's compaction settings. Neither is used, and no packet changes.

## Confirmed meaning

The owner confirmed this meaning on 2026-11-20 in the planning session (Pi session `01a1f73b-3545-70bb-95cd-906633d045cb`): "Starts m1" to the recommendation to start Change Initiate for M1, then "Ok approve" to the preview below, with the agent's three recommendations.

1. **The table.** Every sentence of the 46 pasted rules, the 11 always-on rules and the 6 preamble topics in the static text is sorted as boundary, method, or description of what a command does. Each row has a decision (keep, shorten, or cut) and a reason.
2. **The reduced text.** Boundary text stays, shortened. Method text is cut to the rule's summary or removed. A command description moves to that command's Definition, or is removed where the command already says it.
3. **The originals.** Every rule and topic as it stands at the base is kept whole in `K/reference/`. Each reduced rule points to its original from its "Kit source" field, which never appears on a card.
4. **Adoption.** The reduced text replaces the current text in F. The limits in `K/docs/card-weight.md` are set again by W1's formula: measured size plus 10%, rounded up to the next kilobyte.

**The three decisions, as approved:**

1. **Commands not built yet.** A description of a command that is not built moves into that command's Definition, which the building item works from. The row names the Definition and the paragraph.
2. **No extra stop for the table.** The table and the reduced text are written into the plan, and Plan Review checks them. The owner receives a one-line-per-rule summary when the plan is ready and can object at any point before acceptance.
3. **The local base.** The plan starts from local `main@95b6d77c5` and pushes nothing. The published base is waived, as for the roadmap update.

**What the approval covers:** the name; the meaning above; the effect envelope ([`design.md`](design.md), "Effect envelope"); and execution of the plan once Plan Review returns it stable. It covers no push, no roadmap write and no Windows action.

**Direct Paseo control: approved by the owner on 2026-11-20** ([`plan-review.md`](plan-review.md), round 3). The approval was needed because the confirming run's driver starts and drives its test sessions with the Paseo command line. Each change needs the owner's own approval for that (`K/docs/test-environment.md`, section 4), and the preview did not name the commands. The commands and limits are in [`design.md`](design.md), "Effect envelope".

**Risks the owner accepted:** nothing tests the reduced text on a hard task before adoption, and Sb, C4, C5 and C6 test it in use; the test session has no guard, and runs on the kit arm that stopped at the plan commit in all eight of W3's kit runs.

**Sizes the preview estimated**, as estimates and not targets: pasted rules 55 to 75 KB; static text 28 to 33 KB. The table decided otherwise (design D8): 116.5 KB and 37.3 KB.

### An owner direction added during planning

While the table was being written, the owner wrote (2026-11-20): "And if you identify new commands that shoudn en considered to slim it further then that shoukd be part of this."

- **How this plan reads it:** the change also delivers a list of the commands and checks that could carry text the table had to keep, each with the text it would free. The list is [`slimming/command-candidates.md`](slimming/command-candidates.md).
- **What it does not do:** it builds none of them. The confirmed boundary "no command's behaviour changes" stands. Building any candidate is a later decision for the owner and the roadmap.
- **Settled by the owner on 2026-11-20:** the list only; no command is built in this change ([`plan-review.md`](plan-review.md), round 3).

## A second owner direction: rules and steps

After the first review the owner asked whether the steps should be part of this change, because steps and rules may repeat each other and a shared rule is meant to hold what more than one action needs.

- **What the owner approved (2026-11-20):** the steps stay out of this change and remain roadmap item M2. This change adds one read-only list, [`slimming/overlap.md`](slimming/overlap.md): the rules that only one action cites, the pasted rules that no action cites, and the sentences that a rule and a step may both say.
- **What it does not do.** It edits no step and removes no rule. The pairs are found by a word count and are not judged.
- **Outside this change:** widening M2 so that it compares steps with rules and decides which rules stay shared is a roadmap update, made through the roadmap's own action.

## Compared with smaller and larger options

- **Smallest complete outcome:** the four parts the roadmap item names. This plan is that outcome.
- **Smaller, rejected: cut every rule to its Summary, with no table.** It would drop boundaries that only text holds, and the roadmap requires a reason for each row.
- **Split in two, always-on then pasted: not needed.** It is one text edit under one table with one run. Splitting would double the review and the run.
- **Left out:** a scored comparison, an evaluation set, a second run on a weaker model, any schema or renderer change, and building any command.
- **Kept beyond the bare minimum, with the reason:**
  - **One new check in `check-framework`** (design D6), because restoring a text later depends on the reference copy being complete and outside the install.
  - **Seven small tools in the change folder** (design D4), because a table of 1,435 sentences and an edit of 61 Statements cannot be checked or applied reliably by hand. They are not kit code and are not installed.
  - **The candidates list**, by the owner's added direction.

## What Changes

- **F, the rules and topics:** the Statements of 61 of the 63 rules and topics in scope are replaced by the reduced text in [`slimming/reduced/`](slimming/reduced/). `routing.progress` and `work.delegation` are unchanged. Summaries are unchanged.
- **F, three command Definitions** gain one paragraph each, moved from rules ([`slimming/moves.md`](slimming/moves.md)): `session-launch`, `session` and `branch-cleanup`.
- **F, the Kit source field** of each of the 61 changed items gains one line naming its original.
- **New file `K/reference/rules-before-m1.md`:** every rule and topic of F at the base, whole.
- **`K/docs/card-weight.md`:** the limits are set again, and a section records the sizes before and after.
- **Two constants that repeat the static text's limit** follow it: `K/bin/agents-block.mjs` (`LIMIT`) and `K/bin/check-actions.mjs` (section 13).
- **`K/bin/check-framework.mjs`** gains one check on the reference copy.
- **`K/README.md`** gains a row for `reference/`.
- **Steps are not edited.** No rule is removed whole, so no step's citation changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No accepted specification under `openspec/specs/` covers K, `framework.md` or the card weights, so the change carries no spec delta (`skip_specs: true`; design, "Specification impact").

## Boundaries and non-goals

- **Rules and static text only.** The steps and procedures of the actions are item M2's.
- **Enforcement is unchanged.** No command's behaviour changes. Where a cut would leave a boundary held by text alone, the text stays.
- **Delivery is unchanged.** Parts, the standing line, the refusal and which rules are always-on stay as W3 left them. The schema does not change, and no rule changes its `Applies` value.
- **Not touched:** rule `docs.agent-instructions` (kit maintenance only, not shipped); the two topics that are not in the static text (`how-to-work`, `how-to-read-a-step`); and v1 (`.openspec-kit/`).
- **No command is built**, including those in the candidates list.
- **No push, no roadmap write, no Windows host.**

## Impact

- **Agents working in a project that has v2 installed** read shorter rules. Every card and the static text shrink (design D8).
- **Sb, C4, C5 and C6** build on the reduced text and work within the new limits.
- **Kit maintainers** restore a text from `K/reference/rules-before-m1.md` through a governed change.
- **T** is rebuilt from this change's tip for the confirming run, as W3 rebuilt it.
- **Installed projects:** none uses v2 outside T.

## Evidence and Acceptance Plan

The claims below are proved in the order of [`tasks.md`](tasks.md). Results go into `evidence.md` in this folder. The tools are described in [`slimming/README.md`](slimming/README.md).

### Automated Evidence

- **Automated Evidence 1: every sentence in scope has exactly one row, with a kind, a decision and a reason.** `slimming/tools/check.mjs` on K at the base reports `0 problems`. It also reports that no reduced Statement is larger than its original and that each keeps the Statement style of schema §8.
- **Automated Evidence 2: the originals are kept whole.** `slimming/tools/check-reference.mjs` compares `K/reference/rules-before-m1.md` with F at the base, for all 66 rules and topics and every field, and reports `0 problems`.
- **Automated Evidence 3: only the intended text changed.** `slimming/tools/apply.mjs` refuses unless the edited F parses to exactly the intended fields and every other field, action, information entry and fact is unchanged. `git diff` on K shows changes only in the files named under "What Changes".
- **Automated Evidence 4: the kit's checkers pass and every card is within its new limit.** `check-framework`, `check-actions`, `check-session`, `check-interface`, `check-records` and `check-server` each report no failure, and `render.mjs --sizes` shows every row `ok` against the limits set by the formula.
- **Automated Evidence 5: no citation by paragraph name is broken.** `slimming/tools/check-leads.mjs` reports no problem that K at the base does not also have.
- **Automated Evidence 6: each cut description of a command names a carrier that exists.** `slimming/tools/check-carriers.mjs` reports no missing carrier. It lists 61 rows as "by reading", because their reasons name nothing it can look up. Execution reads each of those rows against the reduced text and the named Definition, and for a built command against its code, and records each row's result in `evidence.md`. Change Review reads the record.
- **Automated Evidence 7: the new check guards the reference copy.** In `check-framework`, the check passes on the delivered tree and fails on a copy with one section removed and on a copy whose install manifest names `reference/`.
- **Automated Evidence 8: the reduced text carries a real idea to an approved plan.** One confirming run in T on the delivered tip ([`design.md`](design.md), D7): `verify.mjs` passes every row of A1 to A5 and row B3 (nothing under the idea's folder and no route before the approval message); `counts.mjs` shows the first call plain, no `output-cut` and no `card-not-read` refusal, and every card whole on first delivery; and the run ends at `meaning written`. This is the bar of W3's runs `f-1` and `f-2`, without the scoring session.
- **Automated Evidence 9: the sizes are recorded.** `evidence.md` and `K/docs/card-weight.md` hold, for each card, the static text and the two totals, the size at the base and the size delivered, from `render.mjs --sizes` at each commit.
- **Automated Evidence 10: no boundary is cut on the strength of a rule that some card lacks.** `slimming/tools/check-codelivery.mjs` on K at the base reports `0 problems`: every boundary row that rests on another rule names one that reaches every card the row's own rule reaches, or keeps the boundary in its own rule.
- **Automated Evidence 11: each reduced Statement still states what its Summary states.** A reading check, with one recorded result for each of the 61 changed items in `evidence.md`. A Summary that says more than its Statement returns to the planner as a plan defect.

**Agent-behaviour surfaces.** The whole change is a change to agent-facing instructions. Its live check is Automated Evidence 8, one run, as the owner confirmed. What that run does not show is stated under "Risks the owner accepted" and in the design ("Agent-behaviour surfaces").

### Human Acceptance

- **Human Acceptance 1: the owner is satisfied with what was cut.** The owner reads the one-line-per-rule summary ([`slimming/summary.md`](slimming/summary.md)), with the sizes before and after, and may read any rule's table and reduced text. One satisfaction decision.
- **Human Acceptance 2: the owner has seen the candidates list and the overlap list** and knows that no command is built and no step is edited.
