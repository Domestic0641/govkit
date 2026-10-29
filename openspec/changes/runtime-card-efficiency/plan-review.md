# Plan Review: runtime-card-efficiency

## Round 1 (automatic entry from Change Initiate)

### Preflight

- **Entry provenance:** `automatic`. The first complete plan from Change
  Initiate, at checkpoint `a38ecde0`.
- **Placement:** branch `change/runtime-card-efficiency`; worktree
  `~/.paseo/worktrees/2zzjpg1o/runtime-card-efficiency` (Paseo workspace
  `wks_a4af85443fe85f89`; `--verify-session` returned `ready-for-scaffold`
  before the scaffold); trusted base `3aa1ca40` (equal to `main`); clean.
- **Review baseline:** none; first review of the plan.
- **Complete-plan readiness: `ready`.** `isPlanningComplete: true`;
  proposal, design and tasks done; specs skipped (`skip_specs: true`, no
  delta files, no accepted requirement owner affected). One Evidence and
  Acceptance Plan and one Documentation Plan, both in `proposal.md`. Task
  ledger: 13 tasks in four groups, each with its check. `openspec validate
  runtime-card-efficiency --strict` passes; staged whitespace clean.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  runtime-card-efficiency --target-ref main --json` → `passed`, no paths,
  no findings.
- **Round count:** 1 of the current count.
- **Coverage:** `new`.
- **Rigor: Focused.** Factors: scope is one change folder plus a scratch
  clone (reversible); risk is up to 7 paid run sessions and owner time,
  each gated by an owner stop; complexity is moderate (six card variants,
  setup files, per-run collection); uncertainty sits in the per-hypothesis
  card edits and verdict rules; one credible alternative (the 8-run literal
  plan) was compared at confirmation. No invalidated earlier claims; B1's
  evidence is reused as the comparison baseline.
- **Stage 1 mode:** isolated (automatic, `new`, Focused), role
  `stage-1-plan-review` → `claude-bridge/claude-opus-5-5` medium;
  `launch-approval: ask-on-escalation`, default tier.

### Stage 1 (isolated)

- **Reviewer:** Paseo agent `18ef9e8` ("Review #1 [4a81b2ec]"),
  `pi-reviewer` `claude-bridge/claude-opus-5-5` medium, read-only, at
  `cc2affba`. Dispatch: `session-handoff.mjs start --kind plan --coverage new
  --round 1`. The presiding shell timed out at 120 s while the helper
  waited; the reviewer had already started and was not re-dispatched. Its
  result was read with `paseo wait` and `paseo logs` once it was idle.
- **Result:** seven findings (four material, three minor) and limitations.
  The full return stays in the reviewer's Paseo log; each finding is
  summarized in Stage 2 below.

### Stage 2

| # | Finding (short) | Disposition | Correction |
|---|---|---|---|
| 1 | H3, H2 and H4 edits leave pointer sentences that become false, which confounds those runs | Accepted, material | D2 lists each pointer edit with its replacement text, so Automated Evidence 1 checks it |
| 2 | H4's test is weaker than report §7 ("same specs", row 3 "improves") | Accepted, material; restores the roadmap's named test, so no protected-meaning change | D6 H4 restored; row 3 and row 15 comparator is the fixed baseline's result |
| 3 | A fix revision after H1 is not carried into the later cards, evidence or report | Accepted, material | Baseline versioning, rebuilt later cards, Automated Evidence 1 rerun, version named in each run record and the D8 table |
| 4 | H3's "`AGENTS.md` loaded" check has no proven method | Accepted, resolved by a no-cost check: B1's own Pi session file (first `system` message, `sections.project_context`) lists each loaded `AGENTS.md` as `<project_instructions path="…">` | D2 H3 names that check; "could not observe" is separate from "did not load" |
| 5 | Per-run `base`/`date` edits break the card hash chain | Accepted | `cards/<h>.md` keep placeholders; the per-run card is `runs/<h>/card.md`, hashed at the owner stop and compared in Automated Evidence 2; run-block lines are excluded from the diff checks |
| 6 | H5 is narrower than the roadmap's "shorter how-to and step legend" | Accepted as a declared interpretation: the roadmap's pass rule names report §7's test, "Run without the legend". The how-to is 435 bytes against the legend's 1,773, so keeping it costs little. Declared in the proposal and in D8 limitations | Proposal divergence list; D2 H5; D8 |
| 7 | Combined card composition is undefined where edits overlap | Accepted | D7 states precedence (H3's move over H2's keep), the card-ref merge and the shared pointer wording |

- **Correction class:** within protected meaning. Outcome, sequence, run
  count, model, boundaries and effect envelope are unchanged. Finding 2
  restores the test the roadmap names, and Finding 6 records a reading of
  that same test.
- **Route:** Change Update in this session, expected coverage `bounded`,
  then Plan Review round 2 (context-integrated).
