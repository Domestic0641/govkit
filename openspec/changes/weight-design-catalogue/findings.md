# Change Review: weight-design-catalogue

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, RM is `K/docs/rule-mechanics.md`, and CW
is `K/docs/card-weight.md`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Execute, returned to the change's
  planner session (Paseo agent `864c6f27-211c-4c05-a19d-dd62e6bda96c`) by
  the session-handoff helper. Round 1 of the current count.
- **Placement:** branch `change/weight-design-catalogue`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/weight-design-catalogue`. The
  delivery tip is `db58947ddfa7fae93c58fa3a61a422f892c13258` and the tree
  was clean. Review baseline: `f5b76c4a4`, the plan that Plan Review
  returned stable. Trusted base: `816f08697`.
- **Scope packet:** ten commits from the baseline; 23 files. K files:
  `framework.md`, `schema/action-schema.md`, `docs/rule-mechanics.md`,
  `docs/card-weight.md` (new), `README.md` and `runtime.md` (two sentences,
  found by task 7.3's search). The rest is in this change folder.
- **Checks run by the presiding session:** `openspec instructions apply`
  reports 35 of 35 tasks complete. `openspec validate --strict` is valid.
  From K, `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`.
- **`skip_specs`:** still holds. The delivery changed only K and this
  change folder; no accepted requirement describes K.
- **Coverage:** `new`, the first complete delivery. Stage 1 is isolated.
- **Isolated Stage 1:** `session-handoff.mjs start --kind change
  --coverage new --round 1 --baseline f5b76c4a4`.
  - Session `47a32d4e-2090-4fb6-9f22-523ac0f2e3d6`, "Review #1
    [7a1cdac7]", `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-fable-5-2`, medium; the
    role `change-reviewer` comes from the change overlay.
  - Status `completed` (`review-collected`). Validation found no problems
    (12,907 bytes). The result is not flagged, so it is usable.
  - The repository post-check completed. Its limit: it cannot detect
    pushes, writes outside the reviewed worktree, or changes to other
    branches, worktrees or the stash.
  - The result is copied whole, as captured output, to
    `evidence/change-review-round-1-stage-1.md`.

### Stage 1 result (isolated reviewer, advisory)

The reviewer found that the delivery matches the plan in structure: 18
rules now `pasted`, 37 command entries with the not-built paragraph, 36
new facts and 9 new helpers, the map's 18 and 39 rows, a budget table
that agrees with the projection, the held words not adopted, and changes
only in K and the change folder. It ran no command. It raised six
findings, RF1 to RF6, and an outcome note: the designed small change is
about 1.8 times the measured v1 run, which the delivery discloses and the
owner decides at acceptance.

### Stage 2

No Feedback Item came with this review. The presiding session checked
each finding's quoted text in the delivery. All six stand.

| Finding | Checked | Disposition and route |
|---|---|---|
| RF1. The default not-built sentence, "do by hand what this Definition says", contradicts several Definitions | 17 entries carry the sentence; `record-header` says the agent never composes the header by hand; `admission` is never agent-facing; `sessions.launches` forbids starting a session any other way | **Accepted.** The sentence is the plan's (design D6), so this is a possible plan change: continued in Plan Review Stage 2 (`plan-review.md`, round 3). The executor also under-applied D6's "name today's command" case; that part is an implementation correction |
| RF2. A moved sentence lost "as they were said"; Automated Evidence 5 proves presence, not equivalence; one Kit source clause is stale; one Effects sentence was narrowed | `grep` finds no "as they were said" in F; F:1794; F:1981 | **Accepted,** implementation correction: restore the clause in the rule, restore the narrowed wording, update the Kit source clause and the mapping row, and record the reading of the "already there" rows |
| RF3. RM and CW point into the change folder, which the archive moves | RM:102, RM:131, CW:172 | **Accepted,** implementation correction: cite the change by name and fix "the map above" |
| RF4. The first-paragraph rule is stated for every command but applied only to helpers a step cites; the lead rule and a cross-reference are off | S §8, S §8b line 618; `integrate-paths` reaches a card as a fact's observer | **Accepted.** The scope gap is the plan's (design D5 named only commands a step cites): continued in Plan Review Stage 2. The cross-reference is an implementation correction |
| RF5. The baseline counts the isolated reviewer's launch as 104 bytes, the marker message only | `evidence/session-weight.mjs` line 27: the pattern matches the marker, not the packet that follows it | **Accepted,** implementation correction: count the packet message, rerun, and carry the figures through. v1 is understated, so the direction of the comparison does not change |
| RF6. Four small inaccuracies in `evidence.md`, the acceptance prompts and CW | `evidence.md` lines 790 and 1058; CW line 6 | **Accepted,** implementation correction |

**Outcome so far.** The delivery achieves the structure the owner
confirmed. It is not acceptance ready: RF1 would put a contradictory
instruction on cards in the first live runs, and RF2 removed a duty from
a rule, which the confirmed limits forbid. The reviewer's outcome note
stands for acceptance: the designed small change is heavier than the
measured v1 run, and the delivery says so.

**Route.** The plan parts of RF1 and RF4 go to Plan Review Stage 2 in
this session, then Change Update. The corrections then run in a new
Change Execute session under the plan's confirmed execution authority,
and its delivery returns here for round 2. Human Acceptance is not
opened.
