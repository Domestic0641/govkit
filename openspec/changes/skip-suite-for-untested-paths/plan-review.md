# Plan review: skip-suite-for-untested-paths

## Round 1 (automatic, from Change Initiate)

- **Entry provenance:** automatic, from the Change Initiate checkpoint
  `19b2ee6b` (base `974585e7`, branch `change/skip-suite-for-untested-paths`,
  worktree clean).
- **Readiness:** `isPlanningComplete: true`; strict validation passes;
  `skip_specs: true` with no delta files.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main`
  returned `passed`: no paths, no whitespace findings.
- **Coverage / rigor:** `new` / Focused, because the change alters this
  repository's release gate. Stage 1 isolated: `Review #1 [576c005b]`,
  session `544c8bdc-e3da-4d28-a624-8abfc6cab906`, `pi-reviewer`
  `claude-bridge/claude-opus-5-5` medium (requested = observed), contained,
  post-check completed.

### Stage 1 findings and Stage 2 dispositions

The reviewer found the outcome, baseline, `skip_specs` and authority sound.
Every finding below is accepted as a bounded correction inside the confirmed
meaning: the outcome, boundaries and effect envelope are unchanged, and each
correction either adds proof or makes the selector more conservative.

| # | Finding | Disposition | Correction |
| --- | --- | --- | --- |
| F1 | Proof misses Complete's real layouts: quarantine object store (`openspec-archive-rehearsal.mjs:456-465`) and the throwaway two-parent commit | Accepted | E2 adds a quarantine-store case and a two-parent-commit case; E3 observes the mode in a rehearsal-shaped run |
| F2 | E3's "own planning-only tip" option can't show a skip (old script in that tree) | Accepted | E3 uses only a temporary clone whose default branch already holds the new script, plus a roadmap-only commit on top |
| F3 | Saved output tail may drop the pre-run mode line; mode depends on the local default branch | Accepted | D4 adds a final summary line after the tests; design states the dependence; Execute's evidence records mode and base |
| F4 | Docs plan ignores `docs/testing.md` group table and duplicates the file list | Accepted | Add a `pre-integration-selection` group row; the section names the owning script and rule, not the file list or prefixes |
| F5 | Fallback to `main` conflicts with repository practice (`targets.mjs:143-144`) | Accepted | Drop the fallback; no `origin/HEAD` → full suite |
| F6 | Discovery claim lacks method; `openspec/changes/*/model-roles.yaml` changes kit behaviour | Accepted | Record the method; any changed `model-roles.yaml` runs the full suite |
| Minor | Header comment; `npm ci` time in fresh worktree | Accepted | Task 1.1 updates the header; E3 records measured time including install |

- **Minimum sufficiency:** unchanged. The baseline is still a fixed skip list
  with full-suite fallback; F5 and F6 make it more conservative; F1–F3 add
  proof and reporting only. Nothing is added that the outcome doesn't need.
- **Route:** Change Update in this session, expected coverage `bounded`.

## Round 2 (automatic, from Change Update)

- **Entry provenance:** automatic, from the Change Update checkpoint
  `fac0ef0d` (predecessor `19b2ee6b`, base `974585e7`, worktree clean).
- **Readiness:** `isPlanningComplete: true`; strict validation passes;
  `skip_specs: true` with no delta files.
- **Practice archive:** `passed`: no paths, no whitespace findings.
- **Coverage / rigor:** `bounded` / Focused, context-integrated in this
  session. Round 2 of the current count.

### Stage 1 findings

None blocking. Each round 1 correction is present and coherent:

- F1/F2: E2 (a)–(d) and the clone-based E3 cover Complete's layouts; E3 states
  a limitation route if the rehearsal layout can't be set up.
- F3: D4's final summary line, design note on local-default dependence, E6
  and task 4.4.
- F4: Documentation Plan adds the group row and forbids copying the list.
- F5: no guessed fallback; missing `origin/HEAD` → full suite.
- F6: discovery method and residual risk recorded; `model-roles.yaml` → full.
- Outcome, boundaries and effect envelope are unchanged from the confirmed
  meaning. `scripts/test-inventory.mjs` (named in round 1's plan) is a
  mechanical consequence of adding a test file.

### Stage 2

- No item requires correction. The plan is **stable**.
- **Acceptance preview (Automated Evidence):** E1–E6 as tabled in the design.
  No Human Acceptance labels.
- **Execution authority:** the owner's 2026-11-02 confirmation ("Approve")
  covers Change Execute once Plan Review returns stable.
