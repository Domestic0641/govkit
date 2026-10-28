# For the owner: Change Initiate conversion, card `change-initiate.frame-objective`

## Conflicts

- **C1. Overlap at framing time.** The kit's overlap rule ("Resolve overlap proportionally") needs the exact files the action may change and the state its evidence depends on, which exist only once a plan exists. Section 5 of the brief gives "check duplication and overlap" to `frame-objective`. Options: (a) `frame-objective` checks overlap at the level of the areas and evidence an objective would touch and records the boundary or the need to sequence, and `author` applies the file-level rule to the plan; (b) overlap is checked only by `author`. Recommendation: (a), as drafted in step 4; it is the earliest point where the owner can be told two pieces of work collide.
- **C2. Where the publication-policy conversation belongs.** The kit asks the owner to choose `manual`, `balanced` or `always` (and whether to remember it) during Initiate, before provisioning the branch. With the worktree created at the start (D9) and the objective settled before any plan, no action in the new sequence naturally owns this owner dialogue. Rows R70, R129, R210, R211, R212 carry its content. Options: (a) `intake.start`, when the matter is created; (b) `change-initiate.author`, before the first commit, which is the first time a policy is needed; (c) a one-time repository setup outside the change lifecycle. Recommendation: (b), with the standing policy reused silently once recorded, as the kit says.

## Material drops

- The authorization summary with its fixed fields (Scope, Authority, Intended mutation surfaces, Excluded authority, Requested or Authorized sequence) is classified `superseded:D1` (R322, R323). Its contents survive in plain words in `rule.confirm-before-durable-write`; the fixed form does not. Keep the form if the owner wants a recognisable block at every approval.
- Item-by-item artifact authoring with owner review between artifacts (`openspec-continue-change`, R33, R71, R99, R159, R182) is `superseded:D1`. Approval 2 replaces it. If an owner ever wants to see one artifact before the rest are written, that is a new owner stop inside `author`.
- The owner-readability pass over finished planning artifacts (R120, R196, R339, R347, R348) is `superseded:D8` with the rewrite. The plan's own understandability requirement (R346, R348's proportionality sentence) is kept on `author`. If the rewrite is dropped for good, something still has to make a finished plan readable.
- Explore's offers to capture a decision into `design.md`, `proposal.md` or a spec during the conversation (R400, R401, R409) are `superseded:D1`: nothing is written mid-dialogue. The same decisions reach the artifacts through `author`.
- The External Advisory route (24 rows) is dropped by D7. Two general duties it carried are kept on `author`: tasks must not make the executor rediscover settled decisions, and the repository-only fresh-agent test (R18, R194, R363).
- The Paseo continuation envelope and presentation exception (R68, R227, R228, R229) are kept as `mechanics:record`, not as agent duties.

## Self-audit corrections (pass 5)

- Step 2 had dropped "the material premise" from the research standard's framing sentence (R433); added "the premise the request rests on".
- Step 4 had dropped "later integration risks" from "Initiation qualifies bounded outcomes without roadmap writes" (R236); added it to the overlap check.
- Step 6 had dropped the leave to omit categories with no material result from the skill's preview rule (R52); added it.
- The checker counts a `##` line inside an Explore example code block as a heading; added an out-of-scope row for it (R415) rather than leave a gap.
- Re-read every section listed in `sources.txt` against its rows after writing the card; no other condition, exception or limit was found missing. Rows R12 to R17 (the External Advisory sections) were checked for duties that survive D7; the task-fidelity sentence (R18) is the only one, and it is on `author`.

## Assumptions

- **A1. Order of steps.** The brief's section 5 lists the objective first and the relationships second; the kit qualifies the roadmap first. The card frames the objective (step 2) before settling the roadmap relationship (step 3) because the Explore rule says to resolve the owner's outcome before dependent details, and the item is read at step 1 either way. Steps 2 to 5 are expected to iterate.
- **A2. `strategy.needed` stays in the same session.** Principle 13 gives no reason for a break: same role, and the conversation is the input. The kit's "roadmap-only workspace" is read as a workspace choice the runtime makes, not a session change. Listed as an open question on the card.
- **A3. Routing of a request to its owning workflow** (an existing change, a revision of an approved plan, implementation, a question) is classified to `intake.start` (R96), since the brief leaves how intake works open and that is where a request becomes a matter.
- **A4. Facts.** The brief says every fact must be used by a step; the card lists the worktree as a fact used at step 7 because `objective.md` is written there (D9 row R445). If the owner prefers, it can be stated under On invocation only.
- **A5. The duplication check runs at worktree creation.** With the worktree created at the start (D9), the kit's creation-time duplication scan happens before `frame-objective`; the card keeps the judgment on a collision (stop for the owner's reuse decision) at step 4 and treats the scan itself as a helper.
- **A6. Decision rows.** Requirements that stem from the two approvals and from `objective.md`'s existence are traced to `decision:D1`, `D2`, `D5`, `D6` and `D9` rows (R441 to R445).
- **A7. Rule names.** No rule ids were given. Sixteen candidates are proposed; `rule.preserve-confirmed-outcome` is only a pointer because its owning text is outside this source set.

## Counts

From `node bin/check-ledger.mjs change-initiate change-initiate.frame-objective`:

```
445 rows
  card:change-execute.run: 1
  card:change-initiate.author: 86
  card:change-initiate.frame-objective: 35
  card:change-initiate.propose-meaning: 16
  card:change-update.revise: 2
  card:improvement.capture: 1
  card:intake.start: 1
  card:plan-review.preflight: 2
  card:plan-review.review: 2
  card:research.plan: 6
  card:roadmap.frame: 1
  card:roadmap.propose: 1
  conflict: 5
  mechanics: 57
  out-of-scope: 9
  rule: 165
  superseded: 55
0 problems
```
