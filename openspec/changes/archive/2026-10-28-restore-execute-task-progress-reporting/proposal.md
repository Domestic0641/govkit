# Proposal

## Why

The accepted `change-execution` spec requires Change Execute to report every
task in the conversation:

- *Execution reports progress from the tracked ledger*: a status line naming
  the `tasks.md` label, with done/total counts from Apply `progress`, when a
  task starts and when it completes.
- *Execution narrates task progress in plain language*: at least one plain
  sentence below each start line saying what the task will do and why.

Executors on Codex `gpt-6.1-sol` post these lines. Since commit `e09c164b`
(23 October 2026) set the worker model role to Sonnet 5.5 medium, Sonnet and
Opus executors have mostly stopped. In about 25 such sessions most posted 0–3
completion lines. Today's executor for `bootstrap-openspec-kit2` (`03ec626`)
finished tasks 2.1–2.3 and ticked 9 checkboxes without posting a single start
or completion line. The launch packet did not change at the break; only the
model did. The rule sits at step 6 of `osgk-change-execute/SKILL.md`, around
line 248 of 434, and Claude models read the skill but skip that step.

This is a **restoration**. The skill text changes so that every model follows
the accepted spec. The spec itself does not change.

## Origin

- **Owner request:** source Pi session `01a17fa6-18f0-71d5-9185-61fd22f04e31`
  (2026-10-28). A read-only diagnosis of about 70 automatically launched
  Execute sessions (15–28 October) found the model split above. The counts
  come from a text-pattern scan of session logs and are approximate; the
  model split and its timing are clear. The owner said "Okay, please initiate
  the change. I'm not switching models." and confirmed the plan and the
  standalone route with "Approve".
- **Improvement packets:** the 4 active packets under `improvements/features/`
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`) were scanned. None
  concerns Execute progress reporting; none is used or changed.

## Roadmap relationship

Standalone, by the owner's informed decision ("Approve"). No roadmap item
covers this; it maintains today's kit until the action framework's cutover,
when `change.execute` replaces the skill. Effects of the standalone route:

- no roadmap status, command or link changes, and no sequencing effect on A5
  or any other roadmap item;
- no overlap with `bootstrap-openspec-kit2`, which is executing now and does
  not touch `osgk-change-execute/SKILL.md`;
- **risk:** the gap carries into v2 unless `change.execute` keeps the rule.
  Recording that in the roadmaps is separate Roadmap Develop work and is out
  of scope here.

## What Changes

One file: `.agents/skills/osgk-change-execute/SKILL.md`.

1. Add a short **Report every task** section near the top of the skill (design
   D1). It applies throughout delivery: a start line before each task and a
   completion line after it, each with the `tasks.md` label and `N/M` counts;
   the completion line is posted straight after ticking the checkbox and
   refreshing Apply; one example of each line.
2. Shorten step 6 so it points to that section instead of repeating it
   (design D2). Its remaining details stay in place: pause and reassessment
   lines, the control-return list and narration.

3. After Change Review round 2 (owner option 2): the Execute launch packet
   gains one fixed reporting line (design D5), with a matching
   `governed-work` spec delta. A plain-prompt diagnostic run (design D6) checks
   whether the handoff itself matters.

## Not changing

- Any accepted spec (`skip_specs: true`; the D5 packet line and its
  `governed-work` delta were withdrawn by design D7).
- Any other skill, standard, helper, launch packet or model setting. The
  owner keeps Sonnet as the worker model.
- No roadmap writes.

## Options considered

The smallest complete option is this one file plus a live check.

- **Switch the worker model back to Codex:** rejected by the owner.
- **Add a progress line to the launch packet:** rejected; the packet
  deliberately restates no procedure.
- **Pi hook or status file:** rejected; the spec forbids a status file and a
  hook is a new mechanism.
- **New prose-text tests:** rejected; prose presence does not prove behaviour.
- **Kept, the before-fix run:** without it a passing after-fix run could be
  luck rather than proof that the edit matters.

## Capabilities

### Modified Capabilities

None. `change-execution` behaviour is restored, not changed.

## Impact

Kit-distributed instruction text in one skill. No code. Executors on every
model post the per-task progress the spec already requires.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.agents/skills/osgk-change-execute/SKILL.md`, new `## Report every task` section between `## Governed-frame input` and `## Eligibility and inputs` | Insert design D1 text exactly |
| `.agents/skills/osgk-change-execute/SKILL.md` § Procedure step 6, first two bullets and counts paragraph | Replace with design D2 text |

No other documentation describes per-task reporting. Step 9's reference to
step 6 stays valid because step 6 links to the new section.

## Evidence and Acceptance Plan

**Agent-behaviour surfaces.** Both edits influence executor behaviour.
- *Change claim:* every task gets a start line with a why-sentence and a
  completion line with correct counts. Checked live (Manual Check 1).
- *Preserve claims:* ticks, `evidence.md` records, the `execute:` checkpoint
  and the Change Review handoff still happen; pause and control-return rules
  are unchanged. Checked in the same live runs.

**Automated Evidence 1.** `openspec validate
restore-execute-task-progress-reporting --strict`, `./osgk-test`, a manual
link/anchor check of the edited skill (the new `#report-every-task` anchor and
existing links), `git diff --check`, and a diff-stat check showing no file
changed outside the Documentation Plan target and this change's directory.

**Manual Check 1 (live, design § Evidence design).** Sonnet 5.5 medium
executor runs on a seeded three-task fixture change in a scratch copy:
- **Hidden test:** the scratch drops this change's plan and forbids its
  outcome phrases (design § Evidence design, Setup).
- **B (before fix):** 2 runs on the current skill. Expected: missing start or
  completion lines in at least one run, which shows the check detects the
  problem. If both B runs pass, the check does not discriminate; record it and
  raise it at Change Review rather than claiming the fix is proven.
- **A (after fix):** 3 runs on the edited skill. Pass: in every run, each of
  the three tasks has a start line (label and counts) followed by a plain
  why-sentence, and a completion line with counts matching Apply `progress`,
  posted before the next task starts; and every preserve claim above holds.

Pass bar: all 3 A runs pass.

**After Change Review round 1.** The first A runs failed (0/3). Design D4
ties each line to a tool call, and A is rerun three times on C2 against the
same pass bar. The B evidence is reused. The owner approved up to 6 more
sessions. A failing completed A run is a Change Review
finding.

**After Change Review round 2.** A3 runs on C3 (packet line, design D5)
against the same pass bar, and one D6 diagnostic run, which has no pass bar.
Automated Evidence 1 adds `node --test tests/session-handoff.test.mjs`. The
owner approved 17 sessions in total.

**After Change Review round 3 (owner option 1).** D5 is withdrawn (design D7).
The owner accepts that the Manual Check 1 pass bar is not met, with the
limitation recorded in `evidence.md`. Automated Evidence 1 is rerun.

**Human Acceptance 1.** The owner accepts the restored reporting at Change
Review.
