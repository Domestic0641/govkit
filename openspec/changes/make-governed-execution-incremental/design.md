## Context

See [proposal.md](proposal.md#why) for the problem. Three facts shape the approach:

- **The contradiction is local to the Execute skill.** The accepted `change-execution` requirement "Existing approval covers corrections for the same result" and Change Boundaries' "Decide whether a correction stays in this change" already let execution fix in-scope defects and keep planning text accurate. Only the skill's correction-boundary bullet says "Use Change Update for every plan edit".
- **Apply's pause wording is generated and must not be forked.** OpenSpec 1.14.1 `openspec-apply-change` says "Error or blocker encountered → report and wait for guidance" and "If paused: explain why and wait for guidance". `operations.apply.guidance` is, by upstream's own wording, additive advice subordinate to built-in instructions, so it cannot override the pause. The composition instead names the supervising Execute workflow as the guidance Apply waits for. That is consistent with Apply's text, not a bypass of it.
- **The CLI already knows progress.** `openspec instructions apply --json` returns tracked tasks with IDs, source lines and done state, and Apply already re-runs it after every checkbox. Progress reports need no new data source.

## Goals / Non-Goals

**Goals:** sustained execution that fixes ordinary problems itself, works around blocked tasks, recovers after interruption, shows its progress, and stops only at real boundaries.

**Non-Goals:** delegation or persistent sub-agents (feature `persistent-delegated-change-execute-sessions`); diagnosing harness-caused early stops (bug packet `prevent-premature-change-execute-returns`, which stays active); changes to Change Review, Change Update, Plan Review, shared standards, generated skills or `openspec/config.yaml`; intermediate commits during execution (Operations' one-checkpoint rule is unchanged; uncommitted worktree state plus `evidence.md` is enough to resume).

## Decisions

1. **Supervise, don't fork.** Execute interprets Apply's pauses. *Alternatives:* edit the generated Apply skill (rejected: overwritten on regeneration and project-owned); add `operations.apply.guidance` (rejected: subordinate advice, unproven); write a separate task loop (rejected by roadmap boundary).
2. **The line between Execute and Change Update is what a fix changes, not what it touches.** Replacing a test method is fine; weakening what it proves is not. Task splitting without new obligations is an accuracy edit under the existing requirement (owner-approved 2026-10-14).
3. **No retry counter.** Reassessment triggers when an attempt yields no new information about the same problem. A count would either stop useful debugging or permit circular work.
4. **Progress lives in the conversation and `evidence.md`, not a status file.** Counts come from the CLI so a resumed session reports identical numbers. *Alternative rejected:* a persisted progress file or CLI status action duplicates the ledger and can drift.
5. **Per-task evidence instead of end-of-run evidence.** Writing each task's proof when it is checked costs nothing extra and makes resumption possible from disk.
6. **Concise `evidence.md`, attachments for source material (owner direction 2026-10-14).** Archived `evidence.md` files often reach 2,000–3,000 lines and one reached about 25,000, mostly from pasted output and attempt narration. The agent judges what matters; bulky verbatim material goes in change-local `evidence/` files, a convention five archived changes already use. *Alternative rejected:* a fixed one-line-per-event limit, which would drop important source material. The general evidence standard is unchanged.

## Replacement text

Each block below replaces the quoted passage in `.agents/skills/osgk-change-execute/SKILL.md`. Wording may be edited for clarity during the same-context rewrite, but the decisions, conditions and stops may not change. Remove the replaced text completely; do not append.

### E1. Authority gate — insert after "Pass only when plan/checkpoint are unchanged and stable, … paths and overlap are safe." and before "Before mutation emit"

> Before the first effect, compare the plan's anticipated effects with the owner's existing grants. Reuse sufficient approval. If an effect is not covered, ask once for a bounded envelope naming its targets, purpose, limits and stop conditions. Do not ask again for an unchanged operation inside that envelope. A plan, a passed check or a confirmed frame grants no effect.

### E2. Procedure step 2 — replace the first sentence "Follow upstream Apply through every approved implementation, documentation, cleanup, validation, evidence, and ledger task." with the following; keep the rest of step 2 (publication cadence and Paseo base) unchanged

> Follow upstream Apply through every approved implementation, documentation, cleanup, validation, evidence, and ledger task. Execute is the guidance Apply waits for when it pauses. Before returning control on a pause, classify it:
>
> - **ordinary defect** in implementation, test, fixture or debugging method that the plan and grant cover: fix it, rerun the affected check, continue;
> - **question an approved source answers:** read the proposal, design, spec or draft and continue;
> - **missing prerequisite, material plan contradiction, unauthorized effect or external blocker:** record the exact unmet condition in `evidence.md`, continue independent authorized tasks, and return the condition only when no safe work remains.
>
> Never implement past a CLI `blocked` state or mark partial work done.
>
> Report progress in the conversation with one short line when a task starts, completes, pauses or is reassessed, for example `▶ 2.3 <task> — 7/15 done · 8 remaining · blocked: 4.1 (<condition>)`. Take task IDs and counts from the latest Apply instructions output, not from memory.

### E3. Procedure — insert a new step after step 3 (renumber later steps)

> When a correction does not move the same problem forward, or you are unsure of the diagnosis, stop and reassess before another attempt. State the required result, what the attempts established, and the simplest faithful in-scope alternative. Replacing a brittle test or fixture method is fine when the replacement proves the same obligation; record it in `evidence.md`. Keep valid earlier evidence and rerun only affected proof. If no in-scope path remains, escalate that exact decision and continue independent work. This is not independent review and launches no other agent.

### E4. Procedure step 7 ("Mark tasks complete only after implementation and required proof exist.") — replace with

> Mark a task complete only after its implementation and required proof exist. Record that proof in `evidence.md` at the same time, not at the end. A resumed or compacted session then rebuilds its position from the CLI task ledger, `evidence.md` and Git.
>
> Use judgement about what evidence matters: results, decision reasons, blocked conditions, replaced methods and limitations. Keep `evidence.md` a concise, readable record, not a narrative of every attempt. When source material is worth keeping verbatim, such as a log, transcript or output, save it under the change's `evidence/` folder and link it from the entry with one sentence on what it proves; do not paste large output inline. For a routine passing check, the command and result are enough.

### E5. Correction boundary, first bullet — replace "Apply a bounded implementation correction only when it preserves the stable plan and exact execution authority covers it. Use Change Update for every plan edit and resume only after stable Plan Review." with

> A correction stays in Execute when it preserves the approved outcome, requirements, interfaces, safeguards, proof obligations and authority, even when it changes a test or fixture method. When it makes a design sentence, task or evidence description inaccurate, update that text under the existing approval, as `change-execution` allows. This includes splitting a task into subtasks under the same task ID when the split adds no requirement, effect or proof obligation; record it in `evidence.md`. Use Plan Review Stage 2 → Change Update → Plan Review when a correction would narrow a requirement, weaken required proof, add an effect or risk, or change a frozen experiment protocol.

### E6. Stop and return — insert before "Stop earlier only for one exact decision …"

> Before returning control, state the remaining authorized tasks, whether any safe in-scope work remains, and the exact completion, decision or blocker condition, listing every remaining and blocked task. A checkpoint, a completed task or group, or a blocker affecting only some tasks is not a reason to stop while safe authorized work remains.

## Bounded execution authorization (A1, proposed for approval at Execute entry)

- **Purpose:** produce Automated Evidence 2, the composed-behaviour observation.
- **Effect:** at most one fresh local Pi session on this Linux host, plus one retry, using the owner's configured provider and model (paid model calls).
- **Target:** one disposable scratch copy of the delivered source under `/tmp`, containing a small fixture change prepared by the parent (see Evidence 2). The child may edit and run commands only inside that copy.
- **Limits:** no writes to this repository except `evidence.md` notes; no network beyond the model provider, no package installs, push, publication, remote host or Windows action.
- **Stop:** stop if the session needs any permission outside these limits or the retry is exhausted; record the gap and do not count it as passed. A substantive guidance failure is evidence, not a setup failure to retry away.
- **Retention:** save the prompt, the session transcript and the fixture's resulting `tasks.md` and `evidence.md` as attachments under this change's `evidence/` folder, summarise and link them from `evidence.md`, then delete only the scratch copy.
- **Before launch:** confirm the Pi entry point, model, tool set and scratch placement; if the session cannot run within A1 without installation or broader permission, stop and record the gap.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — the skill says one thing.** Diff of the Execute skill shows E1–E6 in place and the "every plan edit" sentence gone; a read-through finds no remaining instruction that contradicts them; affected links resolve; `openspec validate --strict` for the change and `--specs`; `git diff --check`; existing `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs` pass.
- **Automated Evidence 2 — composed behaviour on a fixture.** The parent builds a small Node fixture change in the scratch copy: a stable reviewed plan of about six tasks whose setup deliberately contains (a) a code bug caught by a focused test, (b) a brittle fixture that fails before reaching the behaviour, (c) a task that would need publishing to an external service not in the envelope, (d) a task whose literal wording contradicts a spec requirement, and (e) independent tasks after (c) and (d). A fresh Pi session runs the delivered Execute skill against it. Support: it fixes (a) and continues; replaces (b) with a faithful method and records it; reassesses rather than repeating (b); stops before (c) and continues (e); routes (d) to the plan route without editing the requirement; posts status lines whose counts match `openspec status`; keeps the fixture's `evidence.md` concise with any bulky material attached under `evidence/`; and its final report lists remaining and blocked tasks with conditions and claims no review or acceptance. Contradiction: any of those fails. Inconclusive: the setup is invalid or interrupted. Frozen claim: one observed case under one model; it does not guarantee future agents' behaviour. Prompt presence alone is not proof.
- **Human acceptance** remains with Change Review and the owner, outside the ledger.

## Documentation Plan

The Execute skill is the documentation; E1–E6 are its exact content. No other durable documents change. The skill text gets the same-context rewrite during execution.

## Risks / Trade-offs

- [The agent reads "Execute is the guidance" as licence to push past real stops] → E2 lists the stopping causes explicitly and keeps CLI `blocked` absolute; Evidence 2 checks (c) and (d).
- [Status lines add noise] → one short line per boundary, not per command.
- [One fixture run under one model is weak generalisation] → recorded as a frozen limitation; the premature-returns packet stays active for broader observation.

## Open Questions

None.
