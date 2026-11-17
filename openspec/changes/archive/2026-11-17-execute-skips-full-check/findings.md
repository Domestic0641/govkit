# Change Review findings: execute-skips-full-check

## Change Review round 1

- **Provenance:** automatic, from Change Execute's delivery packet (working commit `4835a588c`, baseline `0ebb327c3`).
- **Coverage / Stage 1:** `new` (first complete delivery) / isolated read-only (`pi-reviewer`, `claude-bridge/claude-opus-5-5`, low; requested = observed), session `cc1034af-9228-4218-9172-2eb98505104c`, completed, post-check completed. Result usable.
- **Confirmed by Stage 1:** all edits match tasks 1.1–2.2 and the three deltas; scope matches E5; no dangling references; Complete skill still agrees; evidence honest (E3 recorded as plan compliance, E4 "waived").

### CR1-1: "rerun the failing part" vs "never run the full check" when the declared check is one command

- **Finding:** if Complete's record names only the whole declared command as the failing step, rerunning that step is the full check, and the text does not say which rule wins.
- **Disposition:** accepted; implementation-only. The `change-execution` delta already says Execute SHALL NOT run the full declared check, so the intended reading is settled; the delivered skill and standard text must say it. No plan change.
- **Correction:** in `.agents/skills/osgk-change-execute/SKILL.md` (Active-change-returned case and the archived-correction bullet) and in `.openspec-kit/standards/testing-and-evidence.md` "Which workflow runs it", add one clause: when the failing step the record names is the whole declared command, rerun only the failing tests its output names; if it names none, take the targeted-tests path and record that limitation. Re-run E1 and the affected targeted tests (E3 subset) and append to `evidence.md`.
- **Route:** Change Execute under the plan's confirmed execution authority; the delivery returns here for a bounded round.

### Non-findings (recorded, no action)

- `roadmaps/test-suite-standards/roadmap.md` problem statement and `roadmaps/action-framework-conversion/workspace/**` quotes still describe the old behaviour; strategy-owned, outside this change.
- Evidence 3.4 used `git diff --cached --stat`; same result as the planned command.

## Change Review round 2

- **Provenance:** automatic, from Change Execute's correction packet (working commit `d84d4caba`, prior reviewed delivery `4835a588c`).
- **Coverage / Stage 1:** `bounded` (CR1-1 correction) / context-integrated in the planner session.
- **CR1-1:** resolved. The clause appears in the Execute skill's Active-change-returned case and archived-correction bullet, and in the standard's "Which workflow runs it", matching the round 1 disposition and the `change-execution` delta. No other surface changed.
- **Evidence:** E1 rerun, E2 strict validation, E3 subset (`./osgk-test` and 182 targeted tests) recorded passing in `evidence.md`; strict validation and task completion re-confirmed here. E4 live check remains **waived** (owner). The full declared check was not run by Execute; Change Complete's gate runs it.
- **Result:** no open finding; delivery stable at `d84d4caba`. Human Acceptance pending.

## Human Acceptance

- **Result:** `passed` — the owner replied "Approve and complete" to the round 2 acceptance overview at `6873a74af` (delivery `d84d4caba`). This also approves Change Complete. E4 live behaviour check stays **waived**, not passed.
