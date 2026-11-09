# Plan Review: session-handoff-work-return

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint
  `ac3f9572`).
- **Branch / base:** `change/session-handoff-work-return`, base `3fff00c5`
  (`main`).
- **Complete-plan readiness:** passed at Preflight (`isPlanningComplete:
  true`, strict validation valid, task ledger complete). Stage 1 later showed
  content gaps (RF3–RF5); readiness is re-run after correction (RF9).

### Preflight practice archive

- **First run** (`ac3f9572`, target `main`): `specs-invalid`. Three merged
  `governed-work` requirements exceeded 500 characters.
- **Bounded correction** (`update:` `042d62a7`): shortened the three
  requirement bodies. RF4 later found that this dropped accepted clauses; the
  RF4 correction restores them.
- **Re-run** (`042d62a7`): `passed`, no paths.

### Classification

- **Coverage:** `new` (first complete plan).
- **Rigor:** Focused. Helper behaviour that sends to existing sessions and
  launches sessions; agent-facing standard text. No permission expansion.
- **Stage 1 route:** isolated read-only (owner-confirmed; automatic `new`
  Focused). Role `plan-reviewer`, default tier, host layer:
  `claude-bridge/claude-opus-5-5` / medium, provider `pi-reviewer`.

### Isolated Stage 1 dispatch

- **Command:** `session-handoff.mjs start --kind plan --coverage new --round 1`
  from `042d62a7`, 700 s limit.
- **Session:** `42104d1d-226b-4a96-b65c-c85ad7bf8285`, contained
  (`pi-reviewer`); observed pair equals requested; `postCheck: completed`;
  validation found markers and limitations, no problems. Result usable.

### Stage 2 dispositions

Facts checked in Stage 2:

- Incident (dagster-etl source session `01a1c193`): the planner was running a
  60-second shell polling loop (`etl-change status` × 55) inside its turn, so
  it was busy. All `award-bio-1` sessions ran in `~/Dev/dagster-etl` (one
  worktree). dagster-etl's own fix removes polling: the planner ends its turn
  after launching and waits for the return.
- `paseo agent update --label` help: "Add/set label(s)" with `key=value`;
  replace-on-same-key is not documented.

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| RF1 return vs incident | Accept. Record the incident facts above and the consumer contract: the planner ends its turn after launching (no polling), so it is idle when the return arrives; a busy planner is a reported fallback, never a wait. | Within meaning (clarifies) | Change Update |
| RF2 fallback pile-up | Accept. Proposed: only `planner-not-found` may launch a fresh planner (with `--approval`); every other reason launches nothing and returns `fallback` with `manualHandoff`. | **Protected meaning** (narrows the confirmed fallback) | Owner decision, then Change Update |
| RF3 agent-facing text contradicts route | Accept. Add `.openspec-kit/templates/agents-block.md`, the `AGENTS.md` managed-block copy, `harness-workspaces.md` lines ~376 and ~604 to the Documentation Plan and E4. | Within meaning | Change Update |
| RF4 delta drops clauses | Accept. Restore every accepted clause verbatim; RENAME the operations requirement; D2 refuses any session carrying a change role label (executor or planner) with `mark-planner-role-conflict`. Keep bodies under 500 characters by moving detail into scenarios, not by deleting it. | Within meaning (restoration) | Change Update |
| RF5 E5 not runnable | Accept. Quote the owner's live-test words as `--approval`; use the `live-check` role or a pair confirmed installed in a SETUP-OK preflight; containment line in every task and returned result ("acknowledge only; make no changes"). | Within meaning | Change Update |
| RF6 live-check classification | Accept. E5 is reclassified as an integration check of helper behaviour (the owner's requested live test). The agent-facing change claim ("an agent uses `return` when instructed to report to its planner") has no live check yet. Proposed: owner waiver, because the consumer names the command explicitly in its task text; preserve claims are proven mechanically. The `live-check-design-lessons` packet applies to E5 design and is recorded as used (advisory, not adopted). | **Owner waiver needed** | Owner decision, then Change Update |
| RF7 fallback packet layout | Accept. The fresh planner receives the return packet itself plus one line naming the fallback reason and that it is a fresh planner for `<id>`; not wrapped in `composeWorkPacket`. Add a test. | Within meaning | Change Update |
| RF8 label semantics | Accept. Add an E5 step confirming that `mark-planner --work-id` leaves the session listed under `osgk-role=planner` and not under `osgk-role=worker`; if both remain, record it and stop E5 for planning. | Within meaning | Change Update |
| RF9 readiness claim | Accept. Re-run readiness after correction. | Within meaning | Change Update |

**Round status:** not stable. Waiting for the owner on RF2 and RF6; all
corrections then go to Change Update in this session (`bounded` coverage).

### Owner decisions (2026-11-09)

The owner restated the outcome ("returning a worker session to its
originating planner … for other types of work like the dagster etl table
change controller") and then answered: "Ok proceed as recommended".

- **RF2 / decision 1 (b):** only `planner-not-found` with `--approval` starts a
  fresh planner; every other reason starts nothing and returns the manual
  packet. E5 exercises the launching fallback live. Protected-meaning
  narrowing, owner-confirmed.
- **RF6 / decision 2:** the agent-behaviour live check for the change claim is
  **waived**; E5 stays as the owner's live integration test.

### Change Update (bounded)

All nine findings corrected in this session as dispositioned above: design
D2/D4/D4a/D6, E4/E5 and Documentation Plan; delta spec rewritten (one
rename, four modified with accepted clauses verbatim, three added); proposal
What Changes, Impact, packet scan and readiness; tasks 2.1, 2.2, 3.4, 4.3.
Practice archive on the corrected tree: `passed`. Strict validation: valid.
Next: Plan Review round 2, coverage `bounded`, context-integrated Stage 1.

## Round 2

- **Entry:** Change Update return (`update:` `5ff9ef30`).
- **Preflight:** clean at `5ff9ef30`; `isPlanningComplete: true`; strict
  validation valid; practice archive (`--target-ref main`) `passed`.
  Complete-plan readiness: passed.
- **Coverage / rigor / route:** `bounded`, Focused, context-integrated Stage 1
  in this session (no helper call). Round 2 of the current count.
- **Stage 1:** checked each RF correction against the plan and code:
  D4 step 5 matches decision 1b and the spec scenarios; RF7 packet layout is
  specified and tested; RF4 clauses are verbatim in the MODIFIED blocks and the
  rename is declared; RF3 targets and exact sentences are in D6, the
  Documentation Plan and task 3.4; E5 has quoted approval, `live-check` role,
  SETUP-OK preflight, containment, RF8 label check, a launching fallback step
  and an envelope (≤ 6 sessions, 45 min). The returning caller's own labels do
  not affect `return`; an archived planner is excluded, so E5 step 3 yields
  `planner-not-found`. No new findings.
- **Stage 2:** no item requires disposition. **Plan stable.**

### Acceptance preview

- Automated Evidence: E1 (new unit tests), E2 (existing tests unchanged), E3
  (full suite, strict validation), E4 (documentation diff and preserve-claim
  proof; change-claim live check **waived**), E5 (live integration on local
  Paseo).
- Human Acceptance: owner acceptance at Change Review; none inferred.
- Execution authority: the owner's protected-meaning confirmation (source
  session) plus round 1 decisions cover Change Execute of this stable plan.
