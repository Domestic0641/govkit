## Context

The governance kit has strong default protections, but several rules always
stop a workflow even when the owner has clearly accepted the risk. In the
transition-recovery change, those rules turned a small correction into separate
planning, correction, review, acceptance, and completion decisions. The final
completion workflow also refused a clear owner direction to skip review because
it could record only a passing review or a failure, not an honest waiver.

The problem affects the whole lifecycle. Governance defines permissions. The
operations standard defines overlapping work and checkpoints. The
change-boundary standard defines when a correction becomes a new decision.
The testing/evidence standard defines evidence and acceptance. Five lifecycle
skills use those rules. Fixing only `change-complete` would leave the other
workflows inconsistent.

Roadmap item 4 now owns this change. It must preserve the accepted
transition-recovery behavior and be accepted before
`add-documentation-management`. That later change also edits all five lifecycle
skills, so it must build on this accepted result rather than run in parallel.
`add-change-fast-workflow` follows both changes and will use their rules.

## Goals / Non-Goals

**Goals:**

- Let an exact owner override waive repository-required prerequisites for one
  named target and result.
- State what the override skips and any known risk before acting, without
  asking for a second confirmation after an exact instruction.
- Keep records honest by distinguishing a passed check from one that was
  waived, delegated, or did not apply.
- Let one exact approval cover all corrections needed for the same approved
  result within the approved files and related rules.
- Keep delivery progress separate from review, acceptance, completion, and
  archive progress.
- Detect concurrent work that can invalidate evidence even when two actions do
  not edit the same file.
- Scale acceptance effort to the claims and risks that actually need human
  judgment.
- Keep default independent review and normal workflow checks intact when
  the owner has not explicitly overridden them.

**Non-Goals:**

- Override platform, system, sandbox, safety, truthfulness, or permission over
  an external system.
- Treat silence, impatience, a broad implementation request, or repository
  status as an override.
- Record waived evidence as passing evidence.
- Remove exact target, allowed-file, result, or checkpoint reporting.
- Implement `change-fast`, a policy engine, hidden state, or a lifecycle
  controller.

## Decisions

### 1. Let owners explicitly override repository-required prerequisites

`.openspec-kit/GOVERNANCE.md` will define one shared rule. An override is valid
when the owner identifies:

- the exact target;
- the requested result; and
- either the named prerequisite to waive or an explicit instruction to waive
  all remaining repository-required prerequisites for that target and result.

For example, “complete `x` now and waive any remaining repository-required
prerequisites” is sufficient. Before acting, the agent must state what will be
skipped and any known risk. It records each result as `waived` and must not
demand another confirmation after the exact instruction.

The override may change which repository-required prerequisites apply, their
order, or their evidence requirements. It cannot make a false statement true,
authorize another person or external system, bypass platform or system
controls, or turn a failed filesystem or OpenSpec operation into success. A
missing review therefore becomes `review: waived`, not `review: passed`.

Alternatives rejected:

- A completion-only exception would leave the same problem in planning,
  execution, review, and roadmap checks.
- Requiring the owner to list every check would preserve the ceremony
  that the override is intended to remove.
- Treating “finish this” as a blanket override would make ordinary requests
  unexpectedly unsafe.

### 2. Let one approval cover corrections needed for the same result

An approved action records:

- the exact result;
- the implementation and documentation files or areas it may change;
- directly related rules or files that must also change to keep the result
  consistent;
- expected evidence and owner-visible effects; and
- important conditions that require a stop.

That approval includes every correction needed to achieve the same result
within those files and related rules. This includes implementation fixes,
updating planning artifacts so they accurately describe the corrected result,
and replacing evidence made stale by the correction. None of those actions
requires another approval when the result and important risks stay unchanged.

A new decision is required only when the correction introduces a new result,
expands beyond the listed files or directly related rules, importantly changes
architecture or public behavior, adds destructive or external effects, changes
permissions, or creates importantly different risk.

`change-update` remains the way to make an important plan revision. When an
approved correction makes the plan inaccurate, an embedded Update corrects
the affected planning artifacts without creating another approval stop.

### 3. Keep delivery tasks separate from later workflow status

`tasks.md` will contain only executable delivery work:

- implementation and configuration;
- required documentation and cleanup;
- validation and evidence collection; and
- concise links or status needed to prove those tasks.

Independent review, decisions about findings, owner acceptance, completion,
archive, and roadmap transitions are not delivery tasks. The workflows that
perform those actions and their concise records track them. Apply readiness and
execution completion therefore use delivery tasks only; a fully delivered
change cannot appear incomplete merely because archive has not run.

The operations standard remains the single source for where records belong.
Use this change-local record map:

| Information | Durable location |
| --- | --- |
| What implementation and validation work is required | Proposal, specifications, and `tasks.md` |
| Automated checks, real-use observations, and limitations | `evidence.md` |
| Independent-review result and reviewed commit | `evidence.md` |
| Actionable review findings and their resolution | `findings.md`, linked from `evidence.md` |
| Human acceptance observations and recorded result | `evidence.md` |
| Waived checks and known limitations | `evidence.md` |
| Completion, archive, and roadmap-transition results | `evidence.md` at the active or archived change path |
| Canonical roadmap status and next action | The roadmap, with the resulting change recorded in `evidence.md` |

`evidence.md` becomes required when execution begins and remains with the
change after archive. Planning states what must be proved; execution, review,
acceptance, and completion add actual results. Do not create
`acceptance.md`, because acceptance judges the same implementation and
validation evidence and should not split the proof history. `findings.md`
remains optional when no actionable finding needs a separate record.

Every proposal will contain a required `## Evidence and Acceptance Plan`
section. This is a reusable governance-kit extension to an OpenSpec proposal,
not a special file for one change. A blank kit-owned template fragment will
supply the section at
`.openspec-kit/templates/evidence-and-acceptance-plan.md`, and
`change-initiate` will insert and validate it while following the upstream
schema's artifact instructions. The change will not fork or replace the
upstream `spec-driven` schema merely to add this section. The fragment has one
readable section per stable ID rather than a Markdown table:

- each automated-evidence section has an ID and claim in its heading, followed
  by a planned check and expected result; and
- each human-acceptance section has an ID and owner-visible claim in its
  heading, followed by the required observation or decision, expected result,
  and timing.

IDs such as `AE-1` and `HA-1` remain stable from planning through completion.
Once execution begins, `evidence.md` records each ID's actual evidence, result,
actor or source, reviewed commit where relevant, and limitations. Review may
make an observation more precise, but it cannot silently add or remove an
acceptance claim. A material addition or removal requires plan reconciliation
through `change-update`.

Completion compares the proposal list with `evidence.md`. Every ID must have
an actual terminal result. `not applicable` requires a reason, and `waived`
requires the exact owner waiver and known limitation. A change with no useful
hands-on acceptance action still lists the human satisfaction decision; it
does not silently omit human acceptance.

### 4. Check both shared files and shared evidence

Every governed action lists two things:

- **Files it may change:** repository paths or state the action may edit.
- **Evidence dependencies:** repository paths or state that must remain stable
  enough for its validation, review, acceptance, or completion claims to remain
  true.

Two actions overlap in an important way when either one changes files the
other may edit or state the other's evidence relies on. Check this before
planning, Apply, independent review, and completion or archive.

Overlap does not automatically stop the work. If the changed dependency has no
effect on the claim, record that fact and continue. If it makes evidence
unreliable, re-run only the affected check. If it makes ownership or the facts
unclear, run the work in sequence or return for a decision.

This replaces the old assumption that work overlaps only when it edits the
same file. It does not create a global lock or require an inventory of the
whole repository.

### 5. Match owner acceptance to visible risk

The testing/evidence standard will define how much acceptance is needed. Ask
the owner to check only visible claims and risks that automation or independent
review cannot establish:

- internal or documentation changes may need only an evidence summary and one
  satisfaction decision;
- user-interface, installation, workflow, or integration changes require the
  smallest observable real-use actions that cover distinct claims and risks;
  and
- no universal task count is imposed.

Each obligation ends with one honest recorded result:

- `passed` — the named evidence or observation succeeded;
- `delegated` — the owner named an alternate decision-maker or accepted source
  and its result is recorded;
- `not applicable` — the claim does not require that obligation, with reason;
  or
- `waived` — the owner explicitly accepted proceeding without it.

After review passes, start with one concise combined overview of every
remaining acceptance ID. For each ID, include its claim, high-level relevant
evidence, expected result, and safe alternatives. The owner can answer all
remaining IDs together immediately or request a guided walkthrough.

The guided route handles one requirement at a time and brings forward its
full artifact-grounded evidence, requested observation or decision, expected
result, and safe alternatives before asking for its result. It must not
require the owner to open the proposal, evidence, or other artifacts to
understand the requirement.

After every requirement has an honest result, ask for overall satisfaction
and whether completion should proceed. A combined response may include those
decisions in the same answer. Do not require a separate confirmation at every
workflow boundary.

### 6. Define each shared rule once

Responsibility remains:

| Rule | Defined in | Used by |
| --- | --- | --- |
| Owner waivers and what one approval covers | `.openspec-kit/GOVERNANCE.md` | All governed skills and the managed root trigger |
| Edited-file and evidence overlap; checkpoint reporting | Operations standard | Initiation, execution, review, completion |
| Evidence-file placement and lifecycle record ownership | Operations standard | Execution, review, completion |
| When a correction needs a new decision | Change-boundary standard | Execution, Update, review |
| Acceptance size and recorded results | Testing/evidence standard | Initiation, review, completion |
| Delivery tasks versus supporting records | Operations standard | Propose planning, Apply execution, review records |
| Roadmap readiness, recovery, and successor classification | Roadmap standard | Initiation and completion |
| Observable behavior | Accepted OpenSpec specifications | Lifecycle skills |

Skills will link to these sources and say only when to apply them. The change
will remove or revise contradictory rules rather than copy the full shared rule
into every workflow.

The exact owner-waiver policy—including required wording, limits, and what
cannot be waived—will appear only in `.openspec-kit/GOVERNANCE.md`.
Specifications describe observable behavior but are not a second operational
policy. Standards and skills link to governance and state only their own
recording or workflow consequence.

### 7. Deliver the roadmap changes in order

This change executes first and establishes the accepted governance rules.
`add-documentation-management` then updates the same lifecycle skills while
preserving these rules and adding its documentation duties.
`add-change-fast-workflow` executes last and uses both accepted foundations.

No task in this change implements either later roadmap outcome.

### 8. Explain roadmap start and next-item rules as plain cases

The accepted `repair-roadmap-transition-recovery` behavior remains required,
but its implementation repeated long readiness and successor tests in
`change-initiate` and `change-complete`.

The roadmap standard will explain these cases directly:

- starting an item already marked Ready or Active;
- correcting a Proposed item when all prerequisites are complete and only its
  status or next-action pointer was missed;
- planning early while a named dependency remains incomplete;
- marking the one declared next item Ready after completion; and
- leaving that next item unchanged when it is already Ready or Active.

The standard will route missing, conflicting, or strategic facts to
`roadmap-develop`. `change-initiate` will then select the applicable entry
route and perform only its planning-specific status and pointer work.
`change-complete` will select the applicable successor result and perform only
its completion-specific Done, Ready, preservation, and pointer work. Neither
skill will repeat the complete shared test.

### 9. Make plain language an always-loaded rule

The documentation standard will own detailed writing rules because it already
governs durable instructions and human guidance. It will require familiar
words, concrete examples, expanded internal terms, direct sentences, and a
final owner-understanding review.

The distributed agents block and this repository's synchronized managed block
will contain one short reminder to use plain language and apply the
documentation writing rules. Governance will keep only its concise universal
communication rules. The README will explain what owners need to know:
governed actions have prerequisites, some transitions need approval, every
plan includes human judgment, an explicit override is available but should be
used judiciously after its risks are shown, and review walks the owner through
acceptance.

## Risks / Trade-offs

- **A blanket override could be inferred too casually** → require an exact
  target and effect plus explicit waiver wording; never infer it from “finish.”
- **Agents could hide defects behind `waived`** → record the known missing or
  failed check and what could go wrong before making the approved change.
- **Approval could expand silently** → list the permitted files, directly
  related rules, and important stop conditions before work begins.
- **Evidence dependencies could become an exhaustive inventory** → include
  only state whose change could invalidate a named claim.
- **Removing later-workflow checkboxes could lose status** → preserve review,
  acceptance, completion, and archive status in their workflow records and
  handoffs, not a second task system.
- **Acceptance matched to risk could under-test user experience** → anchor it
  in distinct owner-visible claims and risks, not a fixed maximum.
- **Later documentation work could overwrite these rules** → execute the
  roadmap changes in order and require the documentation change to preserve
  this accepted result.
- **A mandatory evidence file could become a transcript or second task list**
  → record claims, observations, results, relevant paths or commits, and
  limitations only; link tasks and findings instead of copying them.
- **Moving transition rules could blur workflow ownership** → the roadmap
  standard owns only shared classification; each skill still owns its
  phase-specific checks and mutations.

## Migration Plan

1. Confirm roadmap item 4, the accepted transition-recovery baseline, and the
   current lifecycle rules.
2. Update the delta specifications and shared standards first, including the
   durable evidence record and concise roadmap-transition classification.
3. Update lifecycle skills to link to shared rules, write their phase results
   to `evidence.md`, and remove repeated transition tests and contradictory
   rules that always stop.
4. Update concise orientation and managed triggers only where necessary.
5. Exercise focused examples for an exact waiver, a vague instruction, a
   correction needed for the same result, an important expansion, overlap that
   invalidates evidence, task separation, stable evidence-ID reconciliation,
   and all four recorded results.
6. Exercise normal, recovered, early-planning, Proposed-successor, and
   already-progressed-successor routes against the shorter shared rule.
7. Run strict OpenSpec, link, distribution, stale-rule, and Git validation.

No data migration or destructive rollback is required. On failure, retain the
last coherent checkpoint and revert only through a separately authorized
ordinary Git correction.

## Open Questions

None. The owner selected exact repository-governance waivers, the prior repair
history supplies the failure case, and the accepted framework already defines
where each shared rule belongs.
