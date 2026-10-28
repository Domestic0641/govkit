# Change Review: runtime-hand-rendered-card-run

## Round 1 (automatic entry from Change Execute)

### Preflight

- **Entry provenance:** `automatic`. Change Execute (session
  `cf8bac19`) delivered all 13 tasks at `1dc585ec` and returned to this
  planner.
- **Baseline:** `241e379a` (Plan Review round 11, stable). Delivery diff:
  `evidence.md`, `tasks.md`, `report.md` and `run/` in this change folder
  only.
- **Placement:** branch `change/runtime-hand-rendered-card-run`, tip
  `1dc585ec`, clean.
- **Checks:** `openspec validate --strict` passes; practice archive
  (`--target-ref main`) at `1dc585ec` returned `passed`.
- **Round count:** round 1 (first delivery).
- **Coverage:** `new`. **Rigor:** Focused (a live experiment whose verdicts
  feed C1 and phase 2).
- **Stage 1:** isolated and read-only (automatic `new` delivery).

### Stage 1 (isolated, read-only)

- Contained `pi-reviewer` session `7314a32b`, `claude-bridge/claude-opus-5-5`
  at low thinking (observed), at `20a23058` against baseline `241e379a`.
  Validation: markers and Limitations found, no problems.
- Four findings (CF1–CF4). The reviewer could not check host-side claims
  and did not read `card.md` in full.

### Stage 2

- **CF1 (report omits D2/D4/D7 content): accepted, implementation
  correction.** Planner check: `report.md` has no mention of the
  linked-rules conflict (D2), of "Profile and Context kept internal" or
  "step rules by reference" (D7 §5 C1), or of the owner-directed Notes
  deviation (D4 step 3). Correction: add the linked-rules conflict and the
  two layout items to §2/§5 for C1, and the Notes deviation to §4
  Limitations. Within approved D7 scope; routed to a new Change Execute.
- **CF2 (Launch 2 used a changed command): accepted, owner decision.**
  Launch 2 removed the agent-scope variables (`env -u …`) and used an
  absolute `--cwd`; the card and model were unchanged. The envelope says to
  stop and ask on a launch change; no ask is recorded, and Launch 2 also
  created Paseo workspace `wks_57e4a10edb0020bc`. The owner is asked to
  accept the changed launch after the fact at Human Acceptance 3. Not a
  correction.
- **CF3 (4.2 proof command): resolved by review check.** The planner ran
  `git diff 84d9fe35 --stat 1dc585ec`: 14 files, 2665 insertions, all in
  this change folder, matching the recorded `--name-only` result.
- **CF4 (criterion 3 verdict): accepted, owner decision.** Human
  Acceptance 3 names the criterion 3 verdict ("Pass, with two limits") for
  the owner to confirm.
- **Result: not ready.** CF1 goes to a new executor; its delivery returns
  here as a `bounded` round 2. CF2 and CF4 are asked at Human
  Acceptance 3.
