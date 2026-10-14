## Context

OSGK's planning guidance already has the right ideas, such as minimum sufficiency, coherent tasks and early checks. But the delivery-task rule is one dense paragraph, and it says nothing about ordering work for fast feedback. OpenSpec 1.14.1, adopted in Item 3, now supplies native numbered groups, verification inside each checkbox, and tests and docs inside each group. `openspec/config.yaml` has no `rules`, and the old V5 bridge was never installed.

The owner's original requests and feedback are in the roadmap's owner ledger (sections 2–5 and 10) and the temporary supplemental instructions. The V5 originals and the Item 4 candidate wording stay unchanged in `roadmaps/openspec-and-governed-workflows/references/initial-advisory/` as advisory sources.

## Goals / Non-Goals

**Goals**

- State the owner's planning preferences plainly at the points where agents use them.
- Replace overlapping text rather than add to it.

**Non-Goals**

- Execute or Apply supervision, pause handling, or ordinary-correction authority. These belong to Item 5.
- Roadmap Develop changes.
- Edits to generated `openspec-*` skills or AGENTS.md.
- Consumer config synchronization.
- A new gate, checklist, parser, schema or interview.
- Host-specific remote-access guidance in the kit.

## Decisions

1. **Edit in place.** Each new passage replaces an existing one. The Planning section replaces the task-ledger paragraph in "Complete a governed plan" and becomes a sibling subsection. "Preserve settled realization in delivery tasks" stays, but its sentence "Split materially independent work." is removed because the new section now says it. *Alternative rejected:* appending V5's longer sections. That would grow the standard and duplicate OpenSpec 1.14.1's native task rules.
2. **One owner per rule.**
   - Planning owns how work is ordered and how tasks are written.
   - Testing and Evidence owns the loop used while checking.
   - Change Boundaries owns the OBJECTIVE step.
   - The skill and config only point to these.
3. **Cross-host steps are generic.** The kit says "another host or environment" and "any available remote access". Host names, MCP servers and staging folders stay in each host's own environment guidance, such as the VPS-level AGENTS.md.
4. **Native config pointer.** `openspec/config.yaml` gets one `rules.tasks` entry, because the owner asked for native task-authoring guidance. It is project-owned and is not in `.openspec-kit/distribution.txt`.
5. **Readiness wording follows the new section.** The complete-plan readiness result keeps its "delivery-task coherence result". The new section is what that result checks. No new field or artifact is added.

## Replacement text

Execution may make small editorial corrections, such as link targets or line wrapping, without changing meaning.

### R1. `.openspec-kit/standards/change-boundaries.md`: replace step 1

> 1. **OBJECTIVE:** Identify the underlying need, the governing roadmap or
>    standalone objective, the current change boundary, and the first useful
>    complete outcome for this change. Say how to show it works and what counts as done. When these are
>    unclear, help the owner settle them from what is already known. Ask only
>    questions that would change the plan.

### R2. `.openspec-kit/standards/planning-and-exploration.md`: replace the paragraph beginning "Reconcile every CLI-reported tracked checkbox"

This becomes a new `### Structure delivery tasks` subsection, placed before "Preserve settled realization in delivery tasks". In "Complete a governed plan", the remaining text keeps one sentence: "Check the full CLI-reported task ledger, including nested tasks, against Structure delivery tasks", linked to `#structure-delivery-tasks`.

> ### Structure delivery tasks
>
> Use OpenSpec's numbered task groups for multi-step work. Name each group for
> a working result someone can check, not an activity such as "Testing". Put
> the tests and documentation for that result in the same group.
>
> Each checkbox, including a subtask, is one small piece of work an agent can
> finish and check on its own. For each one, state what it produces, the
> simplest check that proves it, and what a pass looks like, or link the design
> or evidence that says so. Split work that has separate results or separate
> checks. Don't split by file or command. Use a parent checkbox only for real
> integration work. A small change can stay one group or one task.
>
> **Order the work for fast feedback.** Get a thin working path running first.
> Then build in short build–check–fix loops using the cheapest useful checks,
> such as a focused test, a build or a quick run. Run full suites, end-to-end
> tests and other slow or costly checks once the parts they cover are ready.
> Run an expensive check early only when its result could change the design or
> expose a safety or permission problem.
>
> State what must be proven, not how to prove it. Leave test, fixture and
> debugging methods to the executor unless they matter for correctness.
>
> If delivery will need downloads, paid model calls, private data,
> publication or other external effects, list each one with its purpose,
> targets and limits. Do the same for any step that must run on another host
> or environment, such as tests that need a different operating system. The
> owner can then approve them once at Execute entry. During execution, ask the
> owner before using any available remote access for those steps. Planning
> proposes these effects; it grants no permission.
>
> Task groups are not gates. Keep independent review, finding decisions,
> Human Acceptance, completion, archive and roadmap steps out of the task
> list. Execution may prepare the evidence Change Review will present, but it
> must not request, infer or record the owner's Human Acceptance.

### R3. `.openspec-kit/standards/testing-and-evidence.md`: replace the "Run the narrowest useful check first" bullet in "Automated checks"

> - Work in short loops: make one small change, run the cheapest check that
>   could catch a mistake, fix it, and repeat. Use broader suites and
>   end-to-end runs once the integrated behaviour is ready and its risk needs
>   them.

### R4. `.agents/skills/osgk-change-initiate/SKILL.md`: extend the existing task-authoring line

At the existing line "Use Planning's settled-realization task rule when authoring `tasks.md`…", link Planning's Structure delivery tasks (`../../../.openspec-kit/standards/planning-and-exploration.md#structure-delivery-tasks`) alongside the existing settled-realization link. Add no other instruction.

### R5. `openspec/config.yaml`: add

```yaml
rules:
  tasks:
    - >-
      Follow .openspec-kit/standards/planning-and-exploration.md section
      "Structure delivery tasks" when writing the task ledger.
```

## Accepted-spec reconciliation

- `change-initiation`:
  - "Initiation compares the objective, proposed outcome, and plan" is modified (OBJECTIVE wording).
  - Three requirements are added for groups and tasks, feedback order, and effects including cross-host steps.
  - "Delivery-only tasks and evidence dependencies", "Initiation splits hidden independent work and keeps parent checkboxes real" and "Lifecycle work stays outside tasks and hierarchy is not required" remain compatible. Numbered groups are native headings, not required hierarchy, and "small" sets no fixed size.
- `plan-review` (composite-task and readiness checks) and `governed-work` ("Delivery tasks and review or acceptance results", the shared readiness check): compatible unchanged. They check the same ledger against the rewritten rule.
- `change-execution`: compatible unchanged. The testing loop bullet clarifies the existing "narrowest first" meaning. Execute behaviour changes are Item 5.

## Bounded execution authorization (A1, proposed for approval at Execute entry)

- **Purpose:** produce three representative plans for Automated Evidence 4.
- **Effect:** at most three fresh local Pi sessions, plus one retry each, on this Linux host. Each uses the owner's configured model provider and therefore makes paid model calls.
- **Targets:** three disposable scratch copies of the delivered source under `/tmp`, one per scenario. Each session starts with a fixed prompt that states the scenario and a pre-confirmed planning meaning, and authorizes planning artifacts only in that scratch copy.
- **Limits:** no writes to this repository except `evidence.md` notes. No push, publication, package download, remote host or Windows action.
- **Stop:** stop if a session needs a permission outside these limits, or if the retry is exhausted. Record the gap; do not count it as passed.

## Risks / Trade-offs

- Short wording can lose nuance from V5. *Mitigation:* the V5 originals stay linked as advisory sources, and the representative plans test the behaviour.
- Agents may ignore the config pointer. *Mitigation:* the Change Initiate skill also links the section, and Evidence 4 checks the actual plans.

## Documentation Plan

The edited standards and skill are the documentation, listed in R1–R5. Group 1 covers R1. Group 2 covers R2 and R3. Group 3 covers R4 and R5. Also in group 3, `.openspec-kit/docs/openspec-integration.md`, at "Project-specific artifact context and rules belong in `openspec/config.yaml`", gets one sentence saying that this source repository's `rules.tasks` entry is project-owned and not distributed to consumers. No other documents change.

## Open Questions

None.
