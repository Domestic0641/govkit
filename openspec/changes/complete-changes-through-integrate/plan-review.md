# Plan Review: complete-changes-through-integrate

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this session.
- **Placement:** branch `change/complete-changes-through-integrate`, trusted
  base `791b4317` (= `main`), checkpoint `b473bd23`, clean worktree.
- **Plan readiness:** status `isPlanningComplete: true`; strict validation
  passes; four artifacts and three delta specs present.
- **Archive rehearsal:** `--target-ref main` at `b473bd23`: `passed`, no
  whitespace findings.
- **Coverage / rigor:** `new`; Focused (changes the most-used completion
  route); isolated Stage 1.
- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `ba00721c`; requested and observed `claude-bridge/claude-opus-5-5` medium
  (role `plan-reviewer`, default tier); post-check completed; limitation:
  cannot detect pushes or writes outside the worktree. Result validated, no
  format problems; usable.

### Stage 2 assessment

| Finding | Assessment | Disposition | Correction class |
| --- | --- | --- | --- |
| 1. D2 net paths fail on a real completion (blocking) | Confirmed in `integrate.mjs:98-114`: every commit in `rev-list C ^B ^T` is scope-checked against its default-side parent, so archive deletions of `openspec/changes/<name>/**` exceed net paths. | Accepted, blocking | Plan correction within the confirmed outcome |
| 2. Accepted publish-after-cleanup order conflicts | Confirmed at `change-completion` "Balanced and always policies…"; the command publishes, reads back, then cleans. | Accepted | Spec delta within the confirmed outcome |
| 3. Leftover command worktree not handled | Confirmed: `recoverableWorktree` is returned on stop. | Accepted | Design/task correction |
| 4. Fixture does not prove the skill's path command | Valid; this is the riskiest part after Finding 1. | Accepted | Evidence correction |

Proposed corrections (route: Change Update -> Plan Review):

1. D2 paths become the union of: the net diff from `merge-base(T, C)`
   to **C**, plus each commit's diff in `git rev-list C ^B ^T` against
   the parent `integrate` uses (its default-side parent for a merge,
   otherwise its parent). The skill gives one exact command for this. The
   `default-branch-integration` ADDED requirement states what the command
   already checks, so it adds no new behavior.
2. Add a MODIFIED delta for "Balanced and always policies publish and
   reconcile the integrated result" with the publishing-route order (the
   command publishes, reads back, then cleans up; the local route keeps
   its order). Scope "Accepted lineage integrates locally" to the
   local-only route.
3. D1 and task 2.2: report `recoverableWorktree`. No retry until that
   worktree is released under the existing recovery or cleanup rules.
4. Automated Evidence 2 uses an archive-style lineage: a change directory
   created after **B** and moved by **C**. It computes paths with the
   skill's exact command.

Baseline check: the outcome and the three points are unchanged. The
corrections make point 1 work and remove nothing. Retained complexity is the
per-commit path union, which is needed because the command checks each
commit.

**Status:** awaiting owner confirmation of the corrections; plan not stable.
