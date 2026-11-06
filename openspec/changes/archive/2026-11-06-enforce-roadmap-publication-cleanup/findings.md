# Change Review findings: enforce-roadmap-publication-cleanup

## Change Review round 1

### Preflight

- **Entry:** `automatic`, Execute return to the planner session at delivery
  checkpoint `9b38943e` (baseline `f9ab1494`). Placement matches: branch
  `change/enforce-roadmap-publication-cleanup`, clean.
- **Tasks:** CLI reports complete; strict validation passed.
- **Coverage / rigor:** `new` / Focused. Isolated Stage 1.
- **Dispatch note:** the first `start` call was refused because I mistyped
  the baseline (`f9ab1494b` does not resolve). No reviewer session was
  created. The second call used the corrected baseline.

### Stage 1

- `paseo-session: contained (pi-reviewer)`; observed `pi-reviewer` /
  `claude-bridge/claude-opus-5-5` / `low`; session
  `8ef909ec-44a2-40c5-abf1-bf4ffa493ae9`; post-check completed (it cannot
  detect pushes or external writes). Result usable.
- The reviewer found that delivered text matches D1–D4 and made four
  findings (F1–F4).
- Presiding check **PI-1**: `evidence.md` records the pre-integration check
  as exit 0, but gives no tree ID. `matchesCheckpoint` therefore cannot be
  applied, so the record is unresolved. Review does not rerun the check.
- `.osgk/integration-check.yaml` is unchanged between base and tip.

### Stage 2

| Item | Disposition | Route |
| --- | --- | --- |
| F1 LE-1 asked release of `beta` only; `alpha` was both leftover and target | Accepted as a proof limit. Step 0 says to include this roadmap's branch for removal after publication, and the agent did that for `alpha`. The claim is supported within tested conditions, with a fixture-overlap limit. | Record only |
| F2 LE-2 agent created an unplanned temporary worktree to advance a retained local default | Possible plan change. The procedure does not say that a retained local default is a normal reported outcome, so the agent improvised an extra checkout. | Plan Review Stage 2 |
| F3 no live run showed a leftover actually removed | Accepted as a proof limit. The design allows "kept with a reason". AE-1 covers the command's removal path. | Record only |
| F4 "step 0's inventory" in Review Preflight is ambiguous | Editorial plan wording. | Plan Review Stage 2, with F2 |
| PI-1 pre-integration record has no tree ID | Implementation-record defect. | Change Execute: rerun `./osgk integration-check run --json` and record status and `treeId` |

Delivery is not acceptance ready until F2/F4 and PI-1 return.

## Change Review round 2

- **Entry:** `automatic`, Execute return at `b6d6feec` (baseline `56896c18`).
  Placement matches and the worktree is clean. Coverage `bounded`,
  context-integrated; round 2 of the current count.
- **Delivery diff:** `SKILL.md` gets exactly the two D5 edits; no other kit
  file changed. Tasks complete per CLI; strict validation passed.
- **CR F2:** resolved. The LE-2 rerun (configured `live-check` role,
  `openrouter/~deepseek/deepseek-flash-latest` / `low`) reported the
  retained local default with its reason as a normal outcome. Its 17 bash
  calls contain no merge, push, `worktree add`, checkout or switch.
  Final scratch state matches the report.
- **CR F4:** resolved.
- **PI-1:** recorded `pass`, `treeId 70b077a3`. `matchesCheckpoint(70b077a3,
  b6d6feec, change)` returns **false**: besides `evidence.md`, the tree
  differs only in the ticked `- [x] 4.3` checkbox in `tasks.md`. Under the
  rule this is still an unresolved record mismatch, not a pass. The
  difference changes no delivered behaviour, and Change Complete's gate
  reruns the check before integration. Owner decision: waive, or send back
  to Execute for a re-recorded check.
- **New observation O-1 (disclosure):** during LE-2 rerun setup, a scratch
  `git` shim defect made one read-only `ls-remote` query the real GitHub
  `main`. Nothing was written or pushed there, and the shim was fixed before
  the run. The envelope said live checks must not touch the real remote, so
  this is reported to the owner. Disposition: record only; no correction.
- **Proof limits kept:** F1 (LE-1 fixture overlap) and F3 (no live leftover
  deletion; fixture `gh` limit, seen again in the rerun). One run per check
  by owner decision.

### Owner decision (after round 2)

Owner, 2026-11-06: "Yes, I wave it. A please complete."

- **PI-1 pre-integration record:** **waived** by the owner, not passed. The
  checkbox-only mismatch is the risk accepted. Change Complete's gate still
  runs the check.
- **Human Acceptance:** delivery accepted by the owner, with the stated proof
  limits (F1, F3, one run per check) and observation O-1.
- **Completion:** approved; Change Complete started through the session
  helper.
