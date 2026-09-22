## Context

OSGK intentionally keeps one provisional working commit for a governed workflow run and amends it while doing so remains safe. The architecture already distinguishes meaningful reliance from mechanical Git safety, but the later Operations table and procedure, three accepted contracts, and three lifecycle consumers do not apply that distinction consistently.

The accepted `governed-work` requirement already makes meaningful reliance an immutable boundary and allows a normal later linked batch after a successor becomes relied upon. The accepted `change-review` requirement likewise rejects artificial checkpoint exhaustion. Those contracts are the preserved baseline. The source improvement's `confirm-governed-frame` incident demonstrates the concrete failure class: substantive Change Review relied on an unpublished delivery identity, after which lower-level Git checks selected amendment and replaced it.

The active roadmap prepares a bounded Plan Review CLI experiment. This general checkpoint correctness repair neither implements nor changes that experiment and therefore proceeds as the confirmed standalone outcome.

## Goals / Non-Goals

**Goals:**

- Give every checkpoint decision one ordering: determine meaningful reliance, then evaluate remaining amendment-safety predicates, then amend or preserve and continue through a qualified successor.
- Preserve the one-working-commit optimization before reliance and coherent batches after reliance.
- Reconcile canonical mechanics, accepted behavioral owners, and thin lifecycle consumers without duplicating the shared procedure.
- Retain fail-closed treatment of ambiguous or unreliable non-reliance safety state.

**Non-Goals:**

- Redesign branches, worktrees, publication, review stages, or the one-run checkpoint model.
- Add a ledger, registry, helper, service, controller, hook, sidecar, daemon, runtime, CLI, automatic race recovery, or persistent state.
- Authorize arbitrary correction cycles or create commits per action, review, finding, or record.
- Change accepted `governed-work` or `change-review` behavior unless direct archive-applicability inspection exposes an actual current gap.

## Decisions

### 1. Meaningful reliance precedes amendment safety

At an existing checkpoint, the first question is whether substantive review, publication, evidence/reference dependency, acceptance, handoff, downstream use, an actual dependent commit, or another genuine dependency has relied on the identity. If so, amendment is unavailable even when the commit remains unpublished, dependency-free `HEAD`.

Only an unrelied-upon candidate proceeds through the existing parent, tree, ownership, validation, publication, dependency, and current-state checks. This prevents a lower-level Git predicate from overriding identity preservation.

The rejected smaller alternative was a precedence note beside otherwise conflicting rows. It would leave agents with incompatible operative commands. Reconciliation across the existing owners is the smallest complete repair.

### 2. Narration remains distinct from reliance

A hash carried in commentary, a mutation packet, or a pre-substantive-review handoff remains provisional when nobody has used that identity and no other dependency exists. Once Plan Review or Change Review substantively assesses that exact checkpoint as its baseline or result, the identity is preserved.

This keeps the current one-run optimization without allowing reviewed history to be rewritten.

### 3. Successors belong to coherent authorized batches

After reliance, the current separately authorized correction or explicit acceptance-record batch uses one linked successor. Corrections in the same batch amend that successor only while it remains provisional and all safety predicates pass. If it later becomes relied upon, it becomes immutable like its predecessor. A later independently authorized batch then uses the next linked successor.

This is one commit per coherent batch—not one per finding, action, review, or record, and not one successor for the lifetime of the lineage. Structural availability of another successor grants no correction, review, or lifecycle authority; existing gates and correction limits still control whether later work may occur.

### 4. Non-reliance safety failures still fail closed

This repair does not make any unsafe amendment state sufficient authority for a successor. If the candidate has no legitimate reliance boundary but its base or tree is unreliable, paths overlap, state is ambiguous, validation fails, publication evidence is unavailable, or another ordinary predicate cannot be established, the workflow preserves state and follows the existing stop or qualification rule.

The distinction is between legitimate immutable reliance, which permits ordinary later continuation when separately authorized, and unresolved unsafe state, which supplies no new authority.

### 5. Operations remains the single owner of checkpoint mechanics

`.openspec-kit/standards/operations-and-handoffs.md` continues to own the reliance rule, decision table, publication evidence, numbered Git procedure, and predecessor/successor mechanics. Plan Review and Change Review identify when their substantive work creates reliance. Change Update consumes that reliance state before checkpointing a correction. All three skills invoke Operations instead of repeating its amendment and successor instructions; each retains its local timing, authority, handoff, and stops.

Accepted specifications own observable behavior. `governed-review`, `plan-review`, and `change-update` receive complete `MODIFIED` deltas because their current requirements encode the contradiction. `governed-work` and `change-review` remain unchanged because direct comparison shows that they already own the intended preserved behavior.

The separate `change-update` requirement “Change Update corrects the same governed lineage” already preserves reviewed checkpoints and coherent linked batches. Leave it unchanged, along with every unaffected input, authority, roadmap, routing, and execution-resumption obligation in “Update interprets input and intended result.”

### 6. Evidence stays proportional to a normative repair

The defect is contradictory normative meaning, not missing runtime enforcement. Direct accepted/delta comparison, a cross-surface scenario matrix, strict OpenSpec validation, focused structural/distribution checks, and a reconstruction of the observed failure class are the cheapest faithful evidence.

A restored broad Git fixture, checkpoint interpreter, semantic classifier, or exact-prose test would add maintenance without proving the judgment the repair requires. Existing inexpensive checks are retained only where changed links, structure, or distribution boundaries actually trigger them.

### Worked examples

- **Safe pre-reliance amendment:** `P0` is unpublished, scope-clean, only provisionally narrated, and passes every predicate. Amend `P0` through the current batch.
- **Unpublished but reviewed:** Plan Review substantively uses `P1`. Preserve `P1`; route the authorized correction batch through `S1` even though `P1` remains unpublished `HEAD`.
- **Narration only:** A Preflight packet names `P2`, but no assessment or dependency uses it. Narration does not freeze it; apply the remaining safety checks.
- **Relied-upon successor:** `P3` receives `S1`; later substantive review relies on `S1`; another correction batch is independently authorized. Preserve both and create `S2`.
- **Several findings:** Three accepted findings belong to one correction generation. Use one coherent successor batch, not three commits.

## Risks / Trade-offs

- **“Multiple successors” could be mistaken for unlimited correction authority.** -> State explicitly that successor mechanics grant no authority and preserve all lifecycle gates and correction limits.
- **Lifecycle skills could duplicate Operations and drift again.** -> Keep their edits thin: name the local reliance event and invoke the canonical table.
- **Prose assertions could create false confidence.** -> Inspect artifact and scenario meaning directly; automate only stable structure, distribution, OpenSpec mechanics, and links.
- **Scope could expand into checkpoint runtime redesign.** -> Preserve explicit non-goals and reject machinery not required by an accepted behavior or observed risk.
- **A current accepted contract could differ from the advisory packet.** -> Directly compare the complete accepted requirement and scenario inventories and reopen only dependent material if they conflict.

## Migration Plan

1. Update the complete `governed-review`, `plan-review`, and `change-update` requirements through their delta operations, preserving every unaffected scenario.
2. Reconcile the Operations high-level rule, decision table, publication-check relationship, numbered procedure, and first-plan special case.
3. Update Plan Review, Change Review, and Change Update as thin consumers of the canonical decision.
4. Verify the already-correct `governed-work`, `change-review`, and governed Git lineage documentation without changing them unless delivery discovers a direct contradiction.
5. Validate archive applicability, focused structure/distribution behavior, links, and the six-case semantic matrix.

Rollback before acceptance is ordinary Git restoration to the reviewed-plan base. No data, runtime, configuration, or deployment migration exists.

## Documentation Plan

### Update

- `.openspec-kit/standards/operations-and-handoffs.md`: reconcile the canonical reliance rule, decision table, publication-check relationship, numbered procedure, and first-plan continuation language.
- `.agents/skills/osgk-plan-review/SKILL.md`: identify substantive Plan Review baseline/result use as reliance and consume coherent successor batches.
- `.agents/skills/osgk-change-review/SKILL.md`: condition automatic review-record amendment on the checkpoint still being unrelied-upon and selected for amendment by Operations.
- `.agents/skills/osgk-change-update/SKILL.md`: replace step 7 and the checkpoint section’s local amendment/successor commands with a short invocation of Operations. Preserve validation timing, correction limits, exact-path checkpointing, automatic Plan Review return, and all other authority and safety boundaries.

The audience is lifecycle agents and maintainers deciding how to checkpoint reviewed work. Operations owns the complete decision; skills retain only local duties and links. Automated Evidence 1–2 and tasks 1.6, 3.5, and 5.1 cover the added Change Update requirement and consumer.

### Verify without expected changes

- `.openspec-kit/docs/governed-git-lineage.md`: confirm its current explanation remains accurate.
- `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and Kit README/onboarding material: confirm internal amendment mechanics do not need entry-point duplication.
- `docs/testing.md`: no change unless delivery materially creates or changes a retained test group, which the current evidence design does not propose.

The changed documentation and skills remain within existing `.openspec-kit/` and `.agents/skills/osgk-*/` distribution roots. Documentation must lead with the actionable distinction between provisional narration and substantive reliance, preserve all safety and authority limits, and avoid duplicating canonical mechanics across consumers.
