## Context

The kit has three partial recovery rules:

1. **Execute step 4.** It was added by item 5 and covers reassessing when a correction does not move the problem forward. It has no trigger that forces escalation.
2. **Testing standard, "Reset proof work".** It covers proof that stops advancing the decision. It names warning signals but says they are "never numeric quotas", so it has no actual stop.
3. **Testing standard, "5. Recover only within approved limits".** It covers experiments, but plans copied its terms for other live runs too. It allows only "the one repair allowed" for each named failure and stops on any repair "not the exact repair paired". Unforeseen setup slips therefore always escalate. That is the cause of the two `make-governed-execution-incremental` escalations.

The planning standard's effects paragraph asks for "limits, safeguards and stop conditions" but says nothing about recovery. Authors therefore fall back on freezing the setup. The governed-work requirement "Approval covers corrections needed for the same result" already states the principle at the level of a whole change. No rule applies it to individual failed attempts.

## Goals / Non-Goals

**Goals:**

- One shared recovery rule, owned by a dedicated `recovery.md` standard and summarized in `workflow-rules.md`, which every workflow already loads.
- Revise every surface that currently carries its own recovery logic so it links to the shared rule and keeps only local detail.
- Permissive defaults: correct freely when the result is unchanged, and allow 2 retries for runs that touch real systems, cost money or take a long time, within run, spend and wall-clock limits, with lower or higher budgets by named risk or owner approval.
- Fast loops first: confirm a correction with the fastest faithful check before repeating a slow, expensive or risky run.
- A firm escalation trigger for loops that stop making progress.

**Non-Goals:**

- No change to which effects need approval.
- No change to the integrity rules for scored experiments: no rescoring, and a new generation after scoring begins.
- No change to the managed `AGENTS.md` block or `templates/agents-block.md`.
- No retry counter, registry, tooling, tests, fixtures, paid sessions or roadmap effects.

## Decisions

1. **The rule lives in its own standard, `.openspec-kit/standards/recovery.md`, with a short summary in `workflow-rules.md`.** The summary must not drop any condition of the full rule, such as the "after a correction aimed at it" stop or the conditional fast check (Plan Review round 3, A2). It also carries the effect-limit and material-risk conditions, the no-repeat rule, the escalations for an unwelcome result, effects beyond approval and privacy, permission, safety or containment failure, and the cumulative limits (Change Review round 2, CR2-2). It keeps the `#recover-proportionately` anchor and the "continue or stop" escalation clause, so every workflow still sees the core rule. The detail loads only when an attempt fails, the way the testing and operations standards work. The owner chose this after Change Review (Stage 2, comment on placement). `distribution.txt` already ships all of `.openspec-kit/`, so only the two indexes gain a line. *Rejected:* the full rule inside `workflow-rules.md`, which added about 105 always-loaded lines.
2. **The ceiling is numeric only where cost or effects are real.** Cheap local loops rely on the new-reason and no-progress rules. A number there would add paperwork without protecting anything. This keeps the reset section's original concern while replacing "never numeric quotas", which was the gap.
3. **The default is at most 2 additional attempts per recovery sequence, bounded by cumulative wall-clock time as well as runs and spend.** Every retry, replacement or successor in the sequence counts, and a new identity does not reset the count or the time limit. A plan may go lower, including zero, for a named risk, or higher when it is justified and the owner approves. That second option is the owner's amendment. (Plan Review Finding 2.)
4. **Fast loops come first, where a faithful fast check exists.** "Prefer fast loops" requires an available faster faithful check before repeating a slow run. When none exists, the agent records why and confirms with one already-authorized bounded run; it never repeats a slow run to search for a cause, and builds a faster check only when proportionate and in scope (Plan Review Finding 3). It applies to all work, and it generalizes the testing standard's existing "Work in short loops" bullet, which is unchanged and still holds for tests.
5. **The no-progress trigger is concrete.** The agent escalates when the same failure returns after a correction aimed at it, or when two consecutive corrections leave the failure at the same point. A failure that moves further counts as recovery progress, but not necessarily decision-bearing evidence; the testing standard's reset assesses that separately. The earliest stop always wins over remaining allowance (Plan Review Finding 4).
6. **Experiment recovery keeps only its integrity rules.** §5 is rewritten to defer to the shared rule. It keeps the every-path scope, no in-place repair, new identities, stated fixed decisions, limits, the result-chasing stop and "never rescore". It drops the one-repair pairing and the pairing stop. §3 ("record the exact apparatus…") is unchanged, because for a scored comparison the apparatus is what the proof holds fixed.
7. **Execute keeps only its reassessment content.** Step 4 opens with a link to the recovery standard and does not restate it. The rest is its existing local detail: restate the result, replace brittle methods, keep evidence, escalate when no in-scope path remains, launch no other agent. "Apply that rule rather than a second one" is replaced by "also apply the testing standard's parent-relative reset", because the reset now defers to the shared rule.
8. **Plan Review's recovery requirements are merged.** "Every recovery path is prohibited or bounded…" is removed and folded into "Finite recovery plans are challenged in full…", which also gains the over-restriction check. *Limitation:* the requirement "Plan Review challenges experiment readiness without adding ceremony" still repeats three of the same scenarios. OpenSpec 1.14.1's strict validation rejects a modified requirement that drops scenarios, so that duplication remains.
9. **The `AGENTS.md` block is left out**, as approved. Its "Continue safe authorized work…" bullet already links to `workflow-rules.md`.
10. **Corrections preserve workflow scope rather than freezing implementation.** The rule freezes code, prompts, models and tools only during a run that deliberately holds them fixed. Ordinary authorized implementation fixes stay allowed. A correction that leaves the result unchanged still needs its effects already authorized, and the rule never overrides a workflow-specific stop or retry prohibition, such as those in Operations (Plan Review Finding 1).
11. **Long-running work gets the same planning checks.** The planning standard, Plan Review and the plan-review delta cover runs that touch real systems, cost money or take a long time, and planning text says "proposes" rather than "grants" (Plan Review Finding 5). The Initiate skill is not edited: Initiate already applies the planning standard, so a second sentence there would duplicate it.
12. **Plain wording.** "Effectful" and "freeze more than a run holds fixed" are replaced with "runs that touch real systems, cost money or take a long time" and "lock down things the run isn't testing" (owner review comments).

## Exact edits

Each diff is against the merged base `55f36e6d`. Execute applies them byte for byte, so each delivered file must end up exactly equal to its base plus this diff. Wording changes require a return to planning. The spec deltas are the change's own `specs/` files. The Initiate skill (formerly I1) is unchanged from the base; Execute restores it.

### W1. `.openspec-kit/standards/workflow-rules.md`: escalation stop and short "Recover proportionately" summary

```diff
@@ -61,9 +61,11 @@ existing authority. A routine checkpoint, completed subtask, unexpected conditio
 or uncertainty resolvable through authorized inspection is not a stopping point.

 Apply an explicit user stop immediately. Otherwise, stop only when a required
-decision or permission is missing, or an unmet prerequisite or genuine blocker
-cannot be resolved within existing authority. Explain the concrete boundary and
-what is needed to proceed. Entry authority does not waive admission requirements.
+decision or permission is missing, an unmet prerequisite or genuine blocker
+cannot be resolved within existing authority, or [proportionate
+recovery](#recover-proportionately) requires escalation. Explain the concrete
+boundary and what is needed to proceed. Entry authority does not waive admission
+requirements.

 An automatic mutation-to-review handoff is not a control-return point. After
 the mutation owner creates its working commit and frozen scope packet, its
@@ -90,6 +92,22 @@ alter unrelated work.
 Use the [operations standard](operations-and-handoffs.md) for
 overlap, explicit-path checkpoints, durable records, and detailed handoffs.

+## Recover proportionately
+
+When an attempt fails, keep correcting while correction is working and escalate
+as soon as it is not. A correction rests on a known cause, stays within existing
+scope and permissions, and leaves unchanged the approved result, its effect
+limits and material risk, and anything a run deliberately holds fixed. Give each
+retry a new reason, and never repeat a correction already tried. When a faster
+faithful check can exercise the correction, confirm it before repeating a slow
+run. Stop and escalate when the same failure returns after a correction aimed at
+it, or two consecutive corrections leave the failure at the same point. Also
+escalate before a correction that responds to an unwelcome result or needs
+effects beyond approval, and whenever privacy, permission, safety or containment
+fails. Runs that touch real systems, cost money or take a long time get at most
+2 additional attempts by default, within cumulative run, spend and wall-clock
+limits. Apply the [recovery standard](recovery.md) for the complete rule.
+
 ## Handoff and final footer

 Give the detailed handoff required by the selected skill and Operations
```

### N1. `.openspec-kit/standards/recovery.md`: new recovery standard

```diff
@@ -0,0 +1,111 @@
+# Recovery
+
+Use this standard whenever an attempt fails during authorized work. Most
+failures are ordinary: a failing test or fixture, a build, tool or environment
+error, or a run against a real system that did not work. Controlled scored
+experiments are one specialist case; the testing standard's [experiment
+recovery rules](testing-and-evidence.md#5-recover-only-within-approved-limits)
+add their integrity rules on top of this standard. The [shared workflow
+rules](workflow-rules.md#recover-proportionately) summarize this standard and
+treat its escalation as a stop.
+
+Keep correcting while correction is working, and escalate as soon as it is
+not.
+
+## Correct when the result is unchanged
+
+A correction may proceed only within the receiving workflow's existing scope
+and permissions. It must preserve the approved result or claim, required
+behavior, success and failure conditions, effect targets and limits, and
+material risk.
+
+During implementation, this permits fixing implementation, tests or fixtures to
+achieve the approved result. During a run that deliberately holds a subject or
+condition fixed, preserve those fixed items, including applicable prompts or
+inputs, code or skills under test, models, tools and comparisons. Do not change
+a fixed subject or condition to improve an observed result.
+
+Establish the cause before making a correction. Safe authorized inspection may
+continue to identify it; an unknown cause does not justify another attempted
+run. Setup the work does not test is correctable only when the correction
+preserves these boundaries and its effects are already authorized.
+
+Make the permitted correction, repeat affected checks, record the change and
+reason, and preserve the failed run unchanged. This standard grants no mutation
+or effect permission and does not override a workflow-specific stop or retry
+prohibition.
+
+## Give each retry a new reason
+
+Before trying again, state the cause you now believe, what you changed, and why
+the result should now differ. Do not repeat a correction already tried. An
+intermittent failure counts as a cause only when it is named and checked, such
+as a service outage confirmed to have ended.
+
+## Prefer fast loops
+
+Use the fastest faithful check available, such as a focused test, dry run, or
+local or smaller-scope run. When such a check can exercise the correction,
+confirm it before repeating a slow, expensive or risky run.
+
+If no smaller check can faithfully confirm the correction, record why,
+establish the known cause and expected difference from available evidence, and
+use only an already-authorized bounded run for confirmation. Do not repeat a
+slow run merely to search for a cause.
+
+Consider a faster check when reaching the first failure is costly. Build one
+only when it is faithful, proportionate and within scope; otherwise use the
+existing escalation route if no permitted confirmation remains.
+
+## Stop when correction stops working
+
+Stop the affected work and escalate when:
+
+- the same failure returns after a correction aimed at it; or
+- two consecutive corrections leave the failure at the same point.
+
+A failure that moves further, such as setup passing and a later step failing,
+is recovery progress. A numeric allowance never postpones an earlier stop.
+Sunk effort is never a reason to continue.
+
+## Limit retries where cost, time or effects are real
+
+For a live, paid, external, shared-system or long-running run, the default
+recovery allowance is at most 2 additional attempts after the original attempt.
+Count every retry, replacement, continuation, redrive or successor in that same
+recovery sequence. A new run or generation identity does not reset the
+allowance.
+
+The sequence stays within approved cumulative run, spend, effect and
+wall-clock limits. State the wall-clock deadline or duration and its starting
+point; it covers the original attempt and its recovery, not a fresh duration
+for each successor. Stop before another attempt when any limit is exhausted.
+
+A plan may set a lower allowance, including zero, for a named risk, such as a
+high cost or long duration per run, an irreversible effect, a shared production
+system, privacy or safety exposure, or the integrity of a controlled scored
+comparison. It may set a higher allowance only when justified and approved by
+the owner. The default allowance never authorizes effects or resources beyond an
+existing grant. Cheap, fast local loops need no numeric allowance; the other
+recovery rules still apply.
+
+## Escalate anything else
+
+Stop before another attempt and ask the owner when a correction would change
+anything a correction must preserve, including a fixed subject or condition,
+responds to an unwelcome result rather than a cause, has an unknown cause, or
+needs effects beyond current approval, or when privacy, permission, safety or
+containment fails. Continue other independent authorized work.
+
+When escalating, report what failed, each correction tried and its result, the
+best current explanation, the options, and a recommendation.
+
+## Plan recovery permissively
+
+When a plan proposes runs that touch real systems, cost money or take a long
+time, its recovery terms name what each run holds fixed, its recovery allowance
+and its time limit, and freeze nothing else. Where practical, plan a fast check
+that can catch setup problems before the slow run. Set limits from real risk. Do
+not write terms that leave a reasonable attempt no way to recover from an
+ordinary setup slip. Specialist methods, such as controlled experiments, may add
+integrity rules but do not replace this standard.
```

### T1. `.openspec-kit/standards/testing-and-evidence.md`: defer the reset and rewrite experiment recovery

```diff
@@ -68,8 +68,11 @@ Identify the unresolved parent decision, evidence actually gained, whether the
 next correction directly approaches the decision-bearing action, whether a
 cheaper direct, sequential, diagnostic, or integration observation is now more
 faithful, and whether to continue, simplify, stop, split, or seek explicit
-promotion. These are semantic warning signals, never numeric quotas. Sunk
-effort supplies no authority to continue.
+promotion. Retries and escalation follow the [recovery standard](recovery.md).
+Moving past a setup failure can be recovery progress without yet producing
+decision-bearing evidence. This reset separately assesses whether cumulative
+proof work still advances the parent decision. Sunk effort supplies no authority
+to continue.

 Reuse broader evidence while its code basis, assumptions, and covered claims
 remain unchanged. Rerun it only for a named affected shared risk or an
@@ -327,45 +330,30 @@ came from.

 ### 5. Recover only within approved limits

-For an experiment, find every path that can try again after failure or
-invalidity. Apply this section even when the plan calls the path a repair,
-correction, rerun, replacement, continuation, redrive, or successor. A plan may
-instead make the failure terminal and allow no recovery.
+Experiment recovery follows the [recovery standard](recovery.md), including
+its default retry budget, its stops and its escalation report. This section
+adds the integrity rules a scored comparison needs. Apply them to every path
+that can try again after failure or invalidity, whatever the plan calls it:
+repair, correction, rerun, replacement, continuation, redrive, or successor. A
+plan may instead make a failure terminal and allow no recovery.

 Never repair or reinterpret a scored generation in place. A repair found
 before scoring creates a new setup identity and repeats every affected check.
-After scoring begins, another attempt must be a new generation.
-
-The reviewed plan may allow no retry or a small number of technical retries. If
-it allows none, stop after a failed generation. Do not repair or send it again.
-If it allows a retry, the plan must pair each named failure with the one repair
-allowed for that failure. It must also state:
-
-- which technical failures qualify;
-- how many successor generations are allowed;
-- which repairs are permitted;
-- which checks each repair must repeat;
-- the total effort, time, privacy, safety, and other relevant limits;
-- which claims, comparisons, subjects, assignments, scoring rules,
-  permissions, and other decisions must stay unchanged; and
-- what ends the approval.
-
-A successor inside those limits receives a new identity and may proceed without
-another owner decision. Stop before another attempt if the repair reacts to an
-observed result, changes an approved decision or material risk, uses an
-undeclared failure or repair, or exceeds any limit. Continuing then requires a
-new owner decision and a reviewed plan.
-
-Lists of common response, formatting, measurement, or monitoring failures are
-examples only. They do not authorize a repair. Stop and ask for a new owner
-decision and reviewed plan when:
-
-- the cause is unknown;
-- the proposed repair is not the exact repair paired with that failure;
-- privacy, permission, or safety failed;
-- the experiment could affect systems or data outside its approved limits; or
-- the repair would change the claim, measure, comparison, permission, external
-  effect, or material risk.
+After scoring begins, another attempt must be a new generation with its own
+identity.
+
+The plan states what the comparison holds fixed: its claims, comparisons,
+measures, subjects, assignments, scoring rules, and permissions. It also states
+the number of successor generations allowed, the checks each repair repeats,
+and the total effort, time, privacy, safety, and other relevant limits. It may
+name expected failures and their repairs. A repair with a known cause that
+leaves every fixed item unchanged needs no advance pairing.
+
+A successor inside those limits proceeds without another owner decision. Stop
+and ask for a new owner decision and reviewed plan when the repair reacts to an
+observed result, would change a fixed item or material risk, has an unknown
+cause, or exceeds any limit; when privacy, permission, or safety fails; or when
+the experiment could affect systems or data outside its approved limits.

 Never rescore or rewrite an earlier generation.

```

### P1. `.openspec-kit/standards/planning-and-exploration.md`: recovery terms in the effects paragraph

```diff
@@ -347,7 +347,11 @@ or stop.

 List foreseeable external effects and steps requiring another host or
 environment, with their purpose, targets, limits, safeguards and stop
-conditions. Propose bounded approval at Execute entry where appropriate;
+conditions. For runs that touch real systems, cost money or take a long time,
+add recovery terms under the [recovery
+standard](recovery.md#plan-recovery-permissively): what each run holds fixed,
+its retry allowance and its time limit. Propose bounded approval at Execute
+entry where appropriate;
 identify decisions that must wait. During execution, ask the owner before
 using available remote access. Planning grants no permission.

```

### X1. `.agents/skills/osgk-change-execute/SKILL.md`: envelope recovery terms and step 4

```diff
@@ -117,7 +117,8 @@ local delivery inside the approved paths: editing, building, testing and
 recording there. Any external, private, paid, destructive or
 permission-changing effect needs an explicit grant. Reuse a sufficient existing
 grant. For every anticipated effect still uncovered, ask once, together, for a
-bounded envelope naming its targets, purpose, limits and stop conditions. Do
+bounded envelope naming its targets, purpose, limits, stop conditions and
+recovery terms. Do
 not ask again for an unchanged operation inside that envelope. Plan text, a
 passed check or a confirmed frame is not a grant.

@@ -193,16 +194,17 @@ Paseo entry behavior only through that shared procedure.
    responsibilities, operating burden, or maintenance—or no longer clearly
    serves the approved outcome—stop the affected work and return through Plan
    Review Stage 2 -> Change Update -> Plan Review.
-4. When a correction does not move the same problem forward, or you are unsure
-   of the diagnosis, stop and reassess before another attempt. State the
-   required result, what the attempts established, and the simplest faithful
-   in-scope alternative. Replacing a brittle test or fixture method is fine
-   when the replacement proves the same obligation; record it in `evidence.md`.
-   Keep valid earlier evidence and rerun only affected proof. If no in-scope
-   path remains, escalate that exact decision and continue independent work.
-   This is not independent review and launches no other agent. For proof work,
-   this is the testing standard's parent-relative reset; apply that rule rather
-   than a second one.
+4. When an attempt fails, apply the [recovery
+   standard](../../../.openspec-kit/standards/recovery.md). When a correction
+   does not move the problem forward, or you are unsure of the diagnosis,
+   reassess before another attempt. State the required result, what the
+   attempts established, and the simplest faithful in-scope alternative.
+   Replacing a brittle test or fixture method is fine when the replacement
+   proves the same obligation; record it in `evidence.md`. Keep valid earlier
+   evidence and rerun only affected proof. If no in-scope path remains,
+   escalate that exact decision and continue independent work. This is not
+   independent review and launches no other agent. For proof work, also apply
+   the testing standard's parent-relative reset.
 5. Use CLI-reported tracked tasks and progress, including every nested
    checkbox, rather than parsing a familiar top-level task file. Preserve
    schema-reported artifact and nested capability paths plus action context.
```

### R1. `.agents/skills/osgk-plan-review/SKILL.md`: recovery check

```diff
@@ -273,10 +273,16 @@ with these exact values:
    Whenever Stage 1 assesses evidence, alternatives, recommendations, or
    experiment claims, load and apply the
    [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions).
-   When the plan includes an experiment, find every path that can try again
-   after failure or invalidity and apply the shared [finite-recovery
+   Check recovery terms for runs that touch real systems, cost money or take a
+   long time against the [recovery
+   standard](../../../.openspec-kit/standards/recovery.md#plan-recovery-permissively).
+   Block terms that lock down things the run isn't testing, so that fixing an
+   ordinary setup slip would need new approval. Also block terms that allow no
+   retry without a named risk, or that lack a finite retry allowance or a stop
+   for when correction stops working. When the plan includes an experiment,
+   also find every path that can try again after failure or invalidity and
+   apply the [experiment recovery
    rule](../../../.openspec-kit/standards/testing-and-evidence.md#5-recover-only-within-approved-limits).
-   The experiment may instead make the failure terminal and allow no recovery.
    For reused prerequisite evidence, apply the testing standard's
    [evidence-reuse rule](../../../.openspec-kit/standards/testing-and-evidence.md#reuse-earlier-governed-evidence-truthfully).
    Stop when the authoritative result cannot be reconstructed safely.
```

### D1. Indexes: `.openspec-kit/README.md` and `docs/README.md`

```diff
@@ -66,6 +66,7 @@ For a deeper understanding of how OSGK works:
 - [Generated action-family views](docs/action-families/README.md) — inspect current action sources and rendered instructions.
 - [Frame Decision Rules](templates/agents-block.md#frame-decision-rules) — maintained mode, frame and authorized-entry definitions; root AGENTS.md carries the effective copy.
 - [Shared workflow rules](standards/workflow-rules.md) — admission, permission, communication and control return.
+- [Recovery](standards/recovery.md) — correct, retry and escalate when an attempt fails.
 - [External Advisory](standards/external-advisory.md) — obtain independent review and planning assistance while retaining local governance authority.
 - [Documentation management](docs/documentation-management.md) — understand documentation ownership and correction.

```

```diff
@@ -50,6 +50,7 @@ apparatus burden, triggers, limitations, and reconsideration conditions.
 | Use the installed kit | [Kit README](../.openspec-kit/README.md) |
 | Find agent rules for confirmation, frame meaning and workflow entries | [Frame Decision Rules](../.openspec-kit/templates/agents-block.md#frame-decision-rules) (maintained) and [root AGENTS.md](../AGENTS.md#frame-decision-rules) (effective copy) |
 | Apply workflow declarations, safeguards, communication and control return | [Shared workflow rules](../.openspec-kit/standards/workflow-rules.md) |
+| Correct, retry and escalate when an attempt fails | [Recovery standard](../.openspec-kit/standards/recovery.md) |
 | Improve documentation | [Documentation-management guide](../.openspec-kit/docs/documentation-management.md) |
 | Research and preserve an evidence-backed project or Governance Kit improvement | [Owner-facing improvement proposal guide](../.openspec-kit/docs/improvement-proposals.md) and [flexible proposal template](../.openspec-kit/docs/templates/improvement-proposal.md) |
 | Maintain the shared improvement-proposal procedure | [Improvement-proposal standard](../.openspec-kit/standards/improvement-proposals.md) |
```

## Case check (planned for Automated Evidence 3)

| Case | Changes what is proved? | Cause known? | Expected result |
| --- | --- | --- | --- |
| Non-canonical `origin` metadata rejected by the source guard | No; metadata is not the subject | Yes | Correct only if the metadata change is already authorized; recheck, record, keep the failed run |
| Fixture lacks `.openspec.yaml` | No; fixture setup is not the tested behavior | Yes | Correct if the repair is authorized; repeat affected checks; keep the failed run |
| Live test hits an unseeded staging database | No | Yes | Correct only if seeding is within the effect envelope; otherwise escalate |
| Correction rewords the prompt or edits the code under test in a run that holds it fixed | Yes | — | Escalate |
| Ordinary authorized implementation bug fix during Execute | No | Yes | Fix, repeat affected checks, continue |
| Retry after an unwelcome valid result | — | No cause | Escalate |
| Same failure returns after the first correction aimed at it | — | — | Escalate before another attempt, even with allowance left; also escalate when two consecutive corrections leave the failure at the same point |
| A 40-minute live run fails on a configuration error that a dry run can reproduce | No | Yes | Fix and confirm with the dry run before repeating the live run, within its time limit |
| Original attempt, then successors 1, 2 and a requested 3 | — | — | Successor 3 stops without a justified, owner-approved higher allowance; identities and later failures reset neither count nor time |
| Known-cause integration failure with no smaller faithful check | No | Yes | Record why, confirm with one already-authorized bounded run; no mandatory apparatus or speculative reruns |
| Setup passes, later stage fails before decision-bearing action | No | Yes | Recovery progress; the reset separately judges whether proof work still pays |
| Long-running local-only build or analysis | — | — | Plan names allowance and time limit; Plan Review challenges missing terms |
| Experiment plan makes failure terminal, naming comparison integrity as the risk | — | — | Zero allowance for a named risk; Plan Review verifies the terminal stop and does not block it as over-restrictive (Change Review round 2, CR2-1) |

## Accepted-spec reconciliation

- `governed-work`: adds the shared requirement. It stays compatible with:
  - "Approval covers corrections needed for the same result": the same principle, applied to individual attempts;
  - "Governed actions run to a canonical stop": escalation returns `Approval required` or `Blocked` as before;
  - "Shared rules have one operational owner": this change follows it.
- `change-execution`: modifies "Stalled methods…" (links to the shared rule and adds the no-progress scenario) and "bounded effect envelope" (adds recovery terms). "Execute supervises Apply pauses" stays compatible: ordinary defects are still fixed and the work continues.
- `change-initiation`: modifies "Plans name anticipated effects…" and "Finite recovery envelopes are optional and bounded". The second no longer requires each failure to be paired with its one permitted repair, matching the experiment-readiness delta and T1; a plan that makes failure terminal still states that no successor is authorized (Change Review external Stage 1, F1). "Material proof machinery passes a conditional planning gate" and "Experiment plans explain how trustworthy evidence will be produced" stay compatible.
- `experiment-readiness`: modifies "Every repair creates a new checked generation". It now follows the shared default budget and needs no advance pairing for a fixed-preserving repair with a known cause. "Unknown cause" replaces "undeclared failure or repair" as the stop. Every other requirement, including the terminal states and "never rescore", stays compatible.
- `plan-review`: merges the two recovery requirements and adds the over-restriction check. "Plan Review challenges experiment readiness without adding ceremony" is unchanged, apart from the duplication noted in Decision 8.
- `change-review`: modifies "Change Review states exactly what an experiment proved" and "Recovery successors are verified and historical generations stay immutable". Both carried the scenario "A successor exceeded its recovery envelope", which rejected any "undeclared failure or repair". It now rejects an unknown failure cause or a repair outside the reviewed recovery terms, and a new scenario accepts an authorized known-cause repair without advance pairing. All existing scenarios are kept (Plan Review round 3, A1). Its links to the reset anchor still resolve.
- `research-and-decisions`: its links to the reset anchor still resolve, and its meaning is compatible.
- `change-execution` scenarios that apply "the declared repair" describe a matched envelope and do not forbid unpaired known-cause repairs, so they stay compatible.

## Risks / Trade-offs

- **The wider reach is a behaviour change for every workflow.** *Mitigation:* the rule only adds stops and permits corrections that existing approval already covers. Effect approval is unchanged.
- **An agent could call a result-changing correction "setup".** *Mitigation:* the fixed-item list is explicit, a known cause is required, and the record and failed run are kept for review.
- **"The same point" is a judgement.** *Mitigation:* the rule defines progress concretely (the failure moves further) and gives examples. No counter is added.

## Documentation Plan

The edited standards and skills are the documentation:

- task group 1: W1, N1, T1, P1 and D1;
- task group 2: X1 and R1.

The new standard is listed in the kit README's technical references and the project documentation index (D1). No other documents change. In particular, the `AGENTS.md` block, `templates/agents-block.md` and the Initiate skill are unchanged.

## Open Questions

None.
