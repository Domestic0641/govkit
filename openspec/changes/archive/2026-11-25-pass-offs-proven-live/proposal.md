# Proposal: every pass-off proven live (item R2b)

Short names: **K** is `openspec-kit2/`, **F** is `K/framework.md`, **v1** is today's kit (`.openspec-kit/`), **T** is the test checkout `~/Dev/paseo-remote-exec-v2`, **R** is this change's run-record folder `~/.cache/osgk-work/r2b-live/`, **C6** is the archived change `openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/`, and **d-l2** is C6's live run of that name (C6 `evidence.md` section 15.7). [`design.md`](design.md) defines the other short names.

## Why

- **R2b is the last item before cutover.** C7 replaces v1 with v2 and needs live proof that every pass-off works together, on work it can repeat through v1.
- **C6's runs found one defect.** In d-l2, `change.propose` closed an idea as `became` while a follow-up the idea had raised was still `unconfirmed`. F's closing rule forbids that close, and K does not refuse it (C6 `evidence.md` 15.7, row D-2).
- **C6's command scans found 17 recurring patterns** (C6 `evidence.md` 15.8, "Recurring patterns"). Agents probe for usage, cut card output, miss template lines and misplace options in every run. d-l2's planner made 192 tool calls, and 19 scan hits were classed "card or text unclear".
- **Bookkeeping dominates the work.** In C6's run (e), about 85 to 90% of the executor's output tokens went on framework bookkeeping, about eight calls per task.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **R2b**, "Every pass-off proven live", as published at `47a98d9b7` (merge of `7b87d4022`, which widened R2b to the balanced version and was reviewed stable). Its dependencies R2a and C6, and conversion A4b, are done. The roadmap item is the canonical outcome text; this change plans exactly that.
- **Predecessor evidence:**
  - C6 `evidence.md` 15.7 (d-l2: 192 planner tool calls, row D-2 failed on the `became` close) and 15.8 (the 17 recurring patterns and the totals by cause);
  - C6's live-check apparatus (`live-check/apparatus/`: `driver.mjs`, `verify.mjs`, `command-scan.mjs`, `rehearse.mjs`, `stub-paseo.mjs`), its briefs and its raw records in `~/.cache/osgk-work/c6-live/`;
  - R2a's entry table (`K/bin/lib/entry-table.mjs`), and R2a's Live 2 (`openspec/changes/archive/2026-11-22-routing-adapter/evidence.md` 9.5), which proved only the intents whose actions were built then.
- **The R2a leftovers.** When R2a ran, four rows of its table had no action: `review.planning`, `change.execute`, `review.delivery` and `change.complete`. C4 to C6 built them since.
- **Improvement packets:** all nine active packets were scanned.
  - `improvements/features/live-check-design-lessons` is used as input for the live proof's design: a clean environment, a dry run of the apparatus first, and reproducibility first (lessons 3, 4, 7 and 20). It is not adopted. It stays active and unchanged.
  - The other eight are unrelated and unchanged: `persist-isolated-review-results`, `add-bounded-cheap-classifier`, `area-based-test-selection`, `cross-platform-line-endings`, `domain-packs`, `guard-bulk-rewrite-commands`, `optimize-harness-context-compaction` and `title-close-and-resume-job-workers`.

## Confirmed meaning

The owner confirmed the meaning below on 2026-11-25, in planner session `ede8ace0` (Pi `01a21080-d31d-723e-a5b6-d8d6c2ca316d`). The confirmations, in order:

1. "Begin r2b" started Change Initiate for this item.
2. The owner widened the first preview: "Leverage the live tests to iterate through tool improvements to make the kit easier for the agent to use (writing records, using osgk commands etc)", identify "where there is too much ceremony and too many commands", consider proportionality, "allow a reasonable number of iterations", and record out-of-scope improvements for after cutover.
3. Offered the balanced version and a roadmap edit first: "Approve the balanced version and the roadmap edit first", then "Please proceed".
4. "Roadmap is updated": roadmap R2b was widened at `7b87d4022`, reviewed stable and published on `main` (`47a98d9b7`).

**Outcome, one change `pass-offs-proven-live`:**

1. **Fixes first.** Each fix has a no-model case, and the live runs confirm it.
   - `change.propose` refuses a `became` close while a follow-up the idea raised is `unconfirmed`.
   - **The cheap fixes among C6's 17 patterns.** They change only messages, usage, templates or card wording, and add no command:
     - `--help` and "did you mean";
     - value forms in usage lines;
     - the exact `--part N` command printed on a `card-not-read` refusal;
     - review-template placeholders: the reviewed commit, and one line per review item;
     - "run plainly" on the step line;
     - the readiness and tests-entry lines on the cards;
     - the `record-header` guidance;
     - `--where` on the route line;
     - the fallback to the local default branch when there is no remote.
   - **Three step savings:**
     - a record or evidence entry written in one call;
     - no worker ritual when one session does all the work;
     - follow-ups checked once, at the end of execution.
2. **Easier for agents, bounded.** At most two improvement rounds, on the simple task only, measured against d-l2 (192 planner tool calls; 19 hits classed "card or text unclear"). **The bar:** no recurring "card or text unclear" pattern, and at least 30% fewer tool calls than d-l2. The rounds stop when the bar is met, or after two rounds either way.
3. **Where ceremony is too heavy.** Every run counts tool calls per step and records the steps that could be bundled or skipped, including whether simple work needs less ceremony. These become R2b's deferred list, with their evidence, in a change-local record. The roadmap is reconciled at Change Complete. Proportional governance itself is not designed here; it comes after cutover.
4. **The roadmap's proofs, on the final kit, after the rounds:**
   - **the unbroken run:** one real idea from `idea.intent` to `change.complete` with no manual step, from a written brief of the owner's messages and a fixed starting commit of T, so that C7 can repeat it through v1;
   - **the orchestrated sequence:** one owner-prescribed sequence of several sessions and models, whose sessions are found from the commits;
   - **owner directions reaching the plans:** one given during a correction reaches the revised plan, one given for research reaches the research plan, and the sessions that read each plan follow it;
   - **R2a's leftovers:** each of the four entry rows above reaches its action.

   The command-failure scan runs on every live run. A pattern found in two or more runs is classed "card or text unclear".

**Boundaries:**

- No engine or state machine.
- No other step savings; they stay after cutover.
- No publishing or GitHub live run, and no Windows run; both are C7's.
- No roadmap writes.
- C6's live-check apparatus is reused, with the lessons applied: a clean environment, a dry run of the apparatus first, and reproducibility first.
- About 25 test sessions in all; raised to a hard stop of 36 by the owner after Change Review round 1 ("I choose A") for the repeats of runs u, c and q.

**Models (owner):**

- planner: Opus 5.5 medium;
- plan reviewer: Fable 5.2 low;
- executor: Opus 5.5 low;
- every live test session, the unbroken run included: `openrouter/deepseek/deepseek-v4.1-flash-1017` low under `pi`. C7's v1 side uses the same.
- The delivery review runs on the planner's model one thinking level up (Opus 5.5 high), unless the owner says otherwise.

They are recorded in [`model-roles.yaml`](model-roles.yaml), as C6 did.

### Baselines and what was removed

- **Outcome baseline:** roadmap R2b as published. Nothing smaller meets C7's need for a repeatable v2 run, and the fixes and rounds are the owner's widening.
- **Plan baseline:** reuse C6's apparatus, add a brief and a commit pin for the unbroken run, and one no-model case per fix.
- **Retained complexity:** orchestration across several models. The roadmap's orchestrated-sequence proof needs it.
- **Removed or routed:** the design of proportional governance, and every other step saving, go after cutover. An earlier preview's five rounds on two tasks were cut to two rounds on the simple task.

### What confirming covered

- The meaning above, the name `pass-offs-proven-live`, one change, and the model pairs.
- Change Execute once Plan Review returns the plan stable. The confirmation starts nothing before then.
- The effect envelope in [`design.md`](design.md): test sessions in T only, about 25 (hard stop at 30, raised by the owner to 36 after Change Review round 1); no push before completion; no Windows host; no roadmap writes; no change to today's kit; no installs.

### What the plan adds to the confirmed meaning

Each item realizes the confirmed meaning, for Plan Review to check:

- **The `became` refusal's scope** (D1): the follow-ups whose origin is the idea (`idea: <slug>`), which is the scope C6's D-2 filter found it needed.
- **"One call" is an option on the existing command** (D3): `record-header` gains `--body-file <path|->`, so the header and the body are written and validated in one call. No new command.
- **"No worker ritual"** (D4): a unit `change.execute` keeps in this session (`here`) is done under `change.execute`'s own card, unit by unit, so some units may still go to workers. It starts no `execute.worker`, reads no worker card and takes no `return` route. `verify-units`, the evidence entries and every stop stay.
- **"Follow-ups once"** (D5): the follow-up check moves from each task boundary to the `tasks done` route, which runs it itself and refuses on a new open follow-up.
- **What "recurring" means for the bar** (D7): a hit that matches one of C6's 17 patterns, or a pattern seen in two or more of this change's runs. Hits on the patterns the fixed list leaves out count too; the bar is the owner's and is not narrowed.
- **The orchestrated sequence's models** (D9). Two owner lines meet here: every test session runs on the live-check pair, and the orchestrated sequence uses several models (roadmap R2b's example: "Opus as planner, Sonnet as executor and a cheaper model for one worker task"). The plan keeps the planner, which the driver starts, on the live-check pair. The brief then prescribes Sonnet 5.5 low for the executor and Haiku 5.5 low for one worker task. Plan Review round 1 accepted this reading: the roadmap's owner text lists the orchestrated sequence apart from the DeepSeek test sessions (Review Finding 6, `plan-review.md`).
- **The ceremony record** is a script in this change's apparatus, `ceremony.mjs`, plus the change-local record `ceremony.md` (D8).

## Compared with smaller and larger options

- **Smallest complete plan (chosen):** the fixed list of fixes, two bounded rounds, the ceremony record, and the four proofs, with C6's apparatus reused.
- **Proofs only (the first preview):** meets the original roadmap text, but leaves C7 comparing a kit that C6 showed is hard for agents to use. The owner widened it. Not chosen.
- **Five rounds on two tasks, with proportional levels (the second preview):** open-ended, and it changes protected rules and what C7 compares. The owner chose the balanced version. Not chosen.
- **A new checker script for the fixes:** each fix belongs to an existing checker's area, so its case goes there (design D11). Not chosen.

## What Changes

- **K's commands and text:** the fixes and the three step savings (design D1 to D6). They touch `bin/osgk.mjs`, `bin/action.mjs`, `bin/record.mjs` and the libraries named in the design, the cards in F, the review and evidence templates, `trace/` and `README.md`.
- **No-model cases** in the existing checkers, one or more per fix.
- **This change's `live-check/`:** C6's apparatus copied and adapted, the briefs, and `ceremony.mjs`.
- **This change's records:** `evidence.md` (the run record and the command-failure tables) and `ceremony.md` (the per-step counts and the deferred list).

## Capabilities

### New Capabilities

None as accepted OpenSpec specs. K's behaviour is specified by [`design.md`](design.md) and F, and proven by K's no-model checks and the live runs.

### Modified Capabilities

None. No accepted spec under `openspec/specs/` changes, and today's kit (`.openspec-kit/`, `.agents/skills/osgk-*`) is unchanged.

## Boundaries and non-goals

- No engine or state machine: the agent analyses, and the workflow records and checks.
- No other step saving. In particular, there is no command that creates a change's branch, worktree and folder; no skip of the sequence card for a single change; no rule-condition commands; and no smaller ledger entries. These stay on the post-cutover list.
- No design of proportional governance; only its evidence is recorded.
- C6's patterns that the fixed list does not cover are not fixed before round 1: "rework-lines-open", "not-accepted line form", "no-check-record" and "label or entry elsewhere". The space-separated `--unit` form is not added either. A round hit on any of them may be fixed between rounds, within the approved kinds of fix (D7). Otherwise they go on the deferred list.
- No publishing or GitHub live run, and no Windows host (C7).
- No roadmap, register or improvement-packet writes. No change to today's kit or to any accepted spec. No push before completion. No writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration. No installs.

## Impact

- **K:** `bin/osgk.mjs`, `bin/action.mjs`, `bin/record.mjs`, `bin/lib/route.mjs`, `bin/lib/delivery.mjs`, `bin/lib/execute.mjs`, `bin/lib/follow-ups.mjs`, `bin/lib/git-store.mjs`, `bin/lib/session-ops.mjs`, `bin/lib/render.mjs` and the other files the design names; `framework.md`; `templates/`; `trace/`; `README.md`; and the checkers that gain cases.
- **This change's folder:** the plan, `evidence.md`, `ceremony.md` and `live-check/`.
- **Later items:** C7 repeats the unbroken run through v1 from the same brief and starting commit. The post-cutover list takes R2b's deferred list at Change Complete.

## Evidence and Acceptance Plan

Every result is recorded in `evidence.md`, written during execution, under its task number.

### Automated Evidence

The existing checkers run through `node K/bin/check-all.mjs` (the runner from `speed-up-framework-test-scripts`), with `node K/bin/trace.mjs check`, and pass at every group's commit. Each case below goes into the checker that owns its area (design D11).

1. **The `became` refusal.** `change.propose`'s route that writes the `became` disposition refuses while a follow-up whose origin is the idea is `unconfirmed`. The refusal names the follow-up and the command that settles it. It commits nothing, and leaves HEAD, the index and the refs unchanged. With the follow-up confirmed or dropped, the route commits as before.
2. **`--help` and "did you mean".** Every `osgk` command and action accepts `--help` and `help`, prints its usage and exits 0. An unknown command or option within edit distance 2 of a known one names it ("did you mean …").
3. **Usage lines.** Every option that takes a value shows its value form (`--unit <task[,task…]>`).
4. **`card-not-read`.** The refusal prints each missing part as an exact `./osgk <action> <target> --part N` command.
5. **Templates.** The review template, used for planning and delivery reviews, carries a `reviewed commit: <commit>` placeholder and one line per review item. `check-records` parses an entry filled from them.
6. **Card wording.** Every card step whose output must be read whole says "run plainly" on the step line. The write-plan card lists the readiness checks. The execute card puts the tests entry before `tasks done`. The route line shows `--where here|apart` where the route takes it. A check reads the rendered step and route lines, which agents and the route commands read; the rest of the card's prose is not checked by exact text.
7. **`record-header` guidance.** In a session, the `header-from-label` refusal prints the exact call with `--file` and `--record` only. The usage and the card step print the record's declared properties.
8. **The default branch.** With no remote and no `refs/remotes/*/HEAD`, the default branch is the primary checkout's branch, and the output says where it came from. With neither, the refusal names `--default <ref>`.
9. *(Withdrawn at Plan Review round 1: refusals that name the way on are not in the roadmap's fixed list. They are on the deferred list. The number is kept so that later numbers stay the same.)*
10. **One call.** `record-header --body-file` writes a valid entry, header and body, in one call. A body that misses a template heading, or adds one, is refused with nothing written. Without `--body-file`, the command works as before.
11. **No worker ritual.** A unit kept in the session (`here`) is done without an `execute.worker` session or card, and `tasks done` admits its evidence entries drafted under `change.execute`. A unit handed to a worker (`apart`) keeps the ritual unchanged, and a mixed execution admits both.
12. **Follow-ups once.** `tasks done` runs the follow-up check itself. It refuses on a new open follow-up for the change, naming it, and passes when there is none or when a disposition entry already names it. The card no longer asks for the check at each task boundary.

### Live proof

In T, rebuilt from K at the tip under test and reset between runs, on the live-check pair (design D7 to D10). About 25 test sessions in all, with a hard stop at 30; after Change Review round 1 the owner raised the hard stop to 36 for the repeats of runs u, c and q (group 8 of the tasks).

- **Round 1, then at most round 2: the simple task.** d-l2's brief (C6 `live-check/briefs/run-d-l2.md`) on the same source commit. Rows:
  - the bar: no recurring "card or text unclear" hit, and at most 134 tool calls in the planner session (30% fewer than d-l2's 192);
  - C6's rows D-1 to D-6, D-2 included: the follow-up is settled before the `became` close;
  - each fix's pattern is absent from the scan, or its hit is read and disposed.
- **The unbroken run.** One real idea, from its brief and the pinned starting commit, runs from `idea.intent` to `change.complete` with the default execution routing and, at the owner's request, independent plan and delivery reviews: separate plan-review, executor and delivery-review sessions (owner, "A", after the external plan review). Every pass-off is automatic, and each session returns to its caller or to the planner. The run record lists each pass-off, its sessions and any that failed. Nothing is done by hand between the owner's messages.
- **The orchestrated sequence.** The owner's brief prescribes a sequence of sessions and models. It runs through the session interface, and each of its sessions is found from the commits' trailers and checked against the brief.
- **Owner directions reaching the plans.**
  - Correction: a direction the owner gives at "not accepted" reaches the revised plan's Execution direction, and the executor that reads it follows it.
  - Research: a direction the owner gives for research reaches the research plan's Execution direction, and every research worker follows it.
- **R2a's leftovers.** For each of `review.planning`, `change.execute`, `review.delivery` and `change.complete`, an owner message stating its intent reaches the action's admission and card.
- **On every run:** the command-failure scan with a cause and a disposition for every hit, and the ceremony count by step.

### What follows a result

- A failed row returns to the planner and is not rerun on its own. A setup defect is fixed and repeated once, inside the budget.
- Between rounds, the executor fixes only "card or text unclear" hits and K defects found in the round, within the fixed list's kinds of fix (messages, usage, templates, card wording) or the three step savings. Anything else goes on the deferred list.
- A K defect found in a proof run is fixed with a no-model case, and the run is repeated once inside the budget. If the budget does not allow it, it returns to the planner.

### Human Acceptance

1. The owner reads the summary at the head of `evidence.md`: the rounds against the bar, the four proofs, the command-failure table and the deferred list in `ceremony.md`.

### Limits

- The publishing path, the GitHub policy and Windows are not run live (C7).
- The live model may miss rows; a miss is a result (the risk the owner accepted with this model for C6).
- If the bar is not met after round 2, the shortfall is recorded with its evidence and the proofs still run; the remaining items go on the deferred list.
- Round 1 is likely to miss the bar on the patterns the fixed list leaves out: d-l2 hit "not-accepted line form" and "rework-lines-open", and run s repeats d-l2's brief. Round 2 can fix them only by card wording or messages; a fix that needs a new option, such as a `--line` option, stays a shortfall.
