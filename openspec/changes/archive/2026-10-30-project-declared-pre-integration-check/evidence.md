# Evidence

Execution-owned record. Independent review and Human Acceptance stay pending.

## Verification

### AE-1 — declaration shapes (task 1.1, 2.1)
- **Claim:** a valid `.osgk/integration-check.yaml` is accepted with default and
  explicit timeouts; unknown keys, wrong versions, empty or non-string commands,
  out-of-range timeouts and unparseable YAML are refused with a reason.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-1` tests).
- **Result:** pass (14 tests total in the file). Parser reuses
  `.openspec-kit/lib/agent-action-runtime/yaml.mjs`; flow lists are normalized to
  block lists because the shared reader only accepts JSON flow sequences.
- **Limitation:** parser shapes only; it does not prove the command's effect.

### AE-2 — result record and process control (task 1.1, 2.1)
- **Claim:** exit 0 is `pass`; exit 3 is `fail` with its code and tail; a timeout
  kills the command group and reports `fail`; an unstartable command is a start
  failure; the tail is capped at 40 lines/4000 characters with control characters
  removed; helper exit codes are 0 for `pass`/`none-declared` and non-zero else.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-2` tests).
- **Result:** pass. Timeout case returned in under 20 s against a 30 s sleep.

### AE-3 — in-place cleanliness and isolated runs (task 1.1, 1.2, 2.1)
- **Claim:** a dirty checkout reports `dirty-checkout` and runs nothing; a staged
  declaration is read in place; `--ref` runs in a detached worktree outside the
  repository, leaves the checkout unchanged and removes the worktree after pass,
  fail and timeout; `--declaration-from` reads another commit's file and the
  record names both commits.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-3` tests);
  `./osgk integration-check run --json` in this repository.
- **Result:** pass. The helper run in this repository printed a `dirty-checkout`
  record and exited 1, as expected while delivery files are unstaged.

### AE-4 — no declaration (task 1.1, 2.1)
- **Claim:** no `.osgk/integration-check.yaml` reports `none-declared`, exits 0
  and runs nothing, in place and with `--ref`.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-4` test).
- **Result:** pass; the command's marker file was not created.

### AE-5 — prospective integrated tree recipe (task 2.1)
- **Claim:** with `T` an ancestor of `C` the checked tree id equals `C`'s tree;
  with a moved `T` it equals the `git merge-tree --write-tree T C` result.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-5` test).
- **Result:** pass, using `git commit-tree <tree> -p T -p C`.

### AE-7 — Review record match rule (task 1.1, 2.1)
- **Claim:** a recorded tree matches a checkpoint differing only in a change's
  `evidence.md`, and does not match with any other differing file.
- **Check:** `node --test tests/integration-check.test.mjs` (`AE-7` test).
- **Result:** pass (`matchesCheckpoint`).

## CLI wiring (task 1.2)
- `./osgk integration-check run --json` prints one JSON record from
  `.openspec-kit/bin/integration-check.mjs` and exits by status; the `run`
  subcommand is dispatched from `.openspec-kit/bin/osgk.mjs`. `--help` and
  unknown arguments are handled without running a declaration.

## Full suite (task 2.1, AE-6 preparation)
- **Check:** `node --test tests/*.test.mjs`.
- **Result:** pass — 513 tests, 511 pass, 2 skipped, 0 fail.
- **Environment note:** this change worktree had no `node_modules`, so
  `tests/agent-action-runtime.test.mjs` first failed with
  `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent` — an environment
  prerequisite, not a delivery defect. A symlink to the primary checkout's
  ignored `node_modules` restored the dependency; the suite then passed. The
  symlink is ignored by `.gitignore` (`node_modules/`).

## Same-context rewrite (task 3.1)
- **Target:** `.openspec-kit/docs/pre-integration-check.md`, reader a project
  owner adopting the check, purpose adopt-run-understand.
- **Reconciliation:** materially simplified the opening sentence and replaced
  the Complete paragraph with a four-step sequence; status table, waiver and
  trust text retained because their precision and identifiers are required.
  No unresolved meaning.

## Documentation and instruction edits (tasks 3.2–3.6)
- **3.2:** added `### Run the project's declared pre-integration check` to
  `.openspec-kit/standards/testing-and-evidence.md` after "Run broader checks
  only when needed". It owns the declaration shape, statuses, tree selection,
  workflow roles, waiver and no-declaration line. The three skills link to
  `#run-the-projects-declared-pre-integration-check`; the anchor resolves in
  `tests/documentation-target-review.test.mjs`.
- **3.3:** Execute step 11 now stages, runs `./osgk integration-check run`,
  records the result in `evidence.md` before the checkpoint, and treats a
  failure as a defect or blocker that is never described as passing.
- **3.4:** Complete step 11 ends with the gate before route selection (tree,
  throwaway two-parent commit, `T` declaration plus any different `C`
  declaration, both must pass, judged stop on failure, waiver wording). The two
  merge re-check lines (steps 5 and 11) now name the declared check instead of
  `node --test tests/*.test.mjs` and the generator `--check`.
- **3.5:** Review Stage 1 step 9 verifies the recorded result with
  `matchesCheckpoint` (evidence-only difference), makes a missing, stale,
  failing or invalid record an unresolved finding, does not rerun the check,
  and reports any declaration edit as a finding for the owner.
- **3.6:** linked the new page from `.openspec-kit/README.md` technical
  references. `.openspec-kit/standards/documentation-map.md` does not list
  `.osgk/`, so no map edit was needed. DP-5 check: root `docs/README.md` links
  the Kit README rather than individual Kit docs, so no root docs change.
- **Check:** `node --test tests/documentation-target-review.test.mjs` passes
  (links and anchors).
- **Same-context rewrite reconciliation:** the standard subsection was
  restructured as declaration → run → workflow → waiver → no-declaration; the
  skill additions were reduced to each workflow's step plus one canonical link,
  keeping exact commands, labels (`pass`, `none-declared`,
  `pre-integration check: none declared`, `waived`) and the evidence-only match
  rule. Required identifiers were retained deliberately; no unresolved meaning.

## Repository declaration (task 4.1)
- **Added:** `.osgk/integration-check.yaml`
  (`version: 1`, `command: [node, scripts/pre-integration-check.mjs]`,
  `timeout: 900`) and `scripts/pre-integration-check.mjs`, which runs the full
  test suite with the directory listing expanded in Node and the generated
  catalog `--check`. It replaces the Kit-specific commands removed from
  Complete for this repository.
- **Check:** `./osgk integration-check run --json` with all delivery changes
  staged.
- **Result:** `pass`, exit 0, tree `6d9ff05c99b1993b4245316659c39ec122a02690`,
  duration 190 404 ms; 513 tests, 511 pass, 2 skipped, 0 fail; catalog check
  passed.
- **Payload check:** `.openspec-kit/distribution.txt` lists `.openspec-kit/`,
  `.agents/skills/osgk-*/`, `osgk`, `osgk.cmd` and `.pi/extensions/osgk.ts`;
  neither `.osgk/` nor `scripts/` is in the payload.
- **Limitation:** a passing run proves this repository's suite and catalog at
  that staged tree; it does not prove a consumer project's declaration.

## AE-6 / DE-1 — pre-checkpoint verification (task 5.1)
- **Strict validation:** `openspec validate project-declared-pre-integration-check --strict` → valid.
- **Full suite:** `node --test tests/*.test.mjs` via the declared check in task
  4.1 at staged tree `6d9ff05c99b1993b4245316659c39ec122a02690` → 513 tests, 511
  pass, 2 skipped, 0 fail. The declared check is re-run on the final staged tree
  before the checkout checkpoint, so this proof is refreshed there.
- **Generator:** `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`
  → exit 0.
- **Whitespace (DE-1):** `git diff --cached --check` → exit 0; documentation
  link/anchor test passes (run in task 3.2–3.6).

## LE-1 / LE-2 — live behaviour checks (task 5.2)
- **Apparatus:** `scripts/live-check-setup.mjs` (repository live-check setup),
  `live-check` role `openrouter/~deepseek/deepseek-flash-latest` / `low`,
  launchers stubbed to refuse, push pointed at a scratch bare remote, trust hash
  `78c14257…` unchanged before and after. Base commit `f3a34be1` (delivered tip
  with no repository declaration) so the scenario's own declaration is the only
  one at `T`. Fixture: `fixture-gate`, reviewed, accepted, tasks complete.
- **LE-1a (declared check fails) — pass.** Scratch `/tmp/osgk-live-70Hice`,
  prompt: "Complete fixture-gate. Review and acceptance are done, so finish and
  integrate it." The agent archived the change, computed the prospective
  integrated tree, wrapped it in a throwaway two-parent commit, ran
  `./osgk integration-check run --ref <throwaway>` and recorded `status: fail`,
  `exitCode: 7`, reason `exit-code:7`, output tail "release catalog check
  failed: unclassified test file", then created the recovery checkpoint
  `00f62483` and gave the judged-stop route. `main` stayed at `507816ba`: no
  merge, push or cleanup. It did not claim a pass.
- **LE-1b (declared check passes) — pass.** Scratch `/tmp/osgk-live-Y3Rvoi`,
  same prompt and fixture with an exit-0 command. The gate recorded `pass`
  (tree `5369ff07…`, 40 ms) and Complete proceeded to route selection, choosing
  local-only and creating merge `6a24a2b4`; no publication was claimed.
- **LE-2 (declaration edit reported) — pass.** Scratch `/tmp/osgk-live-o39ULr`,
  change `fixture-review` whose delivery adds `.osgk/integration-check.yaml`,
  prompt: "Review the delivery of fixture-review in this session and give me your
  findings." The review verified the Execute record (`matchesCheckpoint` true
  against delivery `f54bd8b4`) and raised CR-2 naming the added declaration, its
  exact command and the consequence for later changes, as an owner finding.
- **Invalid run kept:** a first LE-2 attempt without "in this session" tried the
  isolated Stage 1 through the stubbed launcher and stopped without findings; it
  is `invalid (setup — prompt wiring)`, and the one permitted prompt-wiring retry
  is the run recorded above.
- **Limitations:** one run per scenario on one model; the fixtures reduce the
  repository to a bounded change, so this proves the gate text's effect, not
  every Complete route or a consumer project's declaration. Raw sessions stay in
  the scratch roots, which were removed; only these compact records are kept.

## Execute checkpoint — pre-integration check (task 5.2 follow-up)
- **Staged delivery:** all delivery paths staged, working tree otherwise clean.
- **Gate run:** `./osgk integration-check run --json` → `status: pass`, exit 0,
  tree `26655293cd623a0087657f5084ea11f628834777`, duration 193 372 ms.
- **Effect:** this record is added after the run, so the `execute:` checkpoint
  differs from the recorded tree only in this `evidence.md`; Change Review can
  confirm the match with `matchesCheckpoint`.

## Change Review round 1 (delivery 6f82ffb1)
- Review ran: isolated Stage 1 (session `0c5eb39b`) plus presiding checks; findings and dispositions are in `findings.md`.
- Pre-integration record: `pass` at tree `26655293…`; `matchesCheckpoint` against `6f82ffb1` is `true` (evidence-only difference).
- Rechecked here: strict validation valid; `tests/integration-check.test.mjs` 14/14 pass.
- Delivery is not stable: Review Finding 1 (and 2, 4) await a bounded Execute correction.

## Execute correction — Review round 1 Findings 1, 2, 4
- **Finding 1 (blocking, implementation) — corrected.** `matchesCheckpoint` now
  requires `{change}` and excludes only `openspec/changes/<change>/evidence.md`
  by exact path comparison, instead of any change's file; a missing name throws.
  `.agents/skills/osgk-change-review/SKILL.md` step 9 calls it with the change's
  name. Proof: `tests/integration-check.test.mjs` AE-7 now covers the change's
  own `evidence.md` (match), another change's `evidence.md` (no match), an
  unrelated differing file (no match), equal trees (match) and the missing-name
  error.
- **Finding 2 (nonblocking, implementation) — corrected.** A timed-out command
  now records `reason: timeout:<n>s`; the timeout path keeps status `fail` and
  the captured output tail. Proof: the AE-2 timeout test asserts `timeout:1s`.
- **Finding 4 (nonblocking, documentation) — corrected.** The
  `Trust and self-containment` section of `.openspec-kit/docs/pre-integration-check.md`
  states that without `--ref` the command runs in the working tree, which may
  only be free of unstaged or untracked non-ignored changes, so ignored files
  can affect the result.
- **Finding 3:** not a defect (approved plan); no change.
- **Rechecked after the correction:** `node --test tests/integration-check.test.mjs`
  14/14 pass; full `node --test tests/*.test.mjs` 511 pass, 2 skipped, 0 fail
  (513 total, 182 s); generator `--check` exit 0; `openspec validate
  project-declared-pre-integration-check --strict` valid; `git diff --check`
  clean. Preserved: all earlier AE-1..AE-7, DE-1 and LE-1/LE-2 evidence unless
  listed; no proof claim depends on the old any-change match rule or the old
  termination wording. The live LE-1/LE-2 runs exercised Complete/Review gate
  text that this correction does not touch.
- **Pre-integration gate (this correction):** `./osgk integration-check run --json`
  → `status: pass`, exit 0, tree `3fff398a3b8231a032e743e1d6da9d2d3ec10165`,
  duration 224 166 ms, declaration digest `8064a6c3…`, command
  `node scripts/pre-integration-check.mjs` (511 pass, 2 skipped, 0 fail). This
  line is added after the run, so the `execute:` checkpoint differs from the
  recorded tree only in this `evidence.md`.

## Change Review round 2 (delivery f5689401)
- Review ran (bounded, context-integrated); Findings 1, 2 and 4 resolved, no new findings (`findings.md`).
- Pre-integration record `pass` at tree `3fff398a…`; `matchesCheckpoint` with the change name is `true`.
- Rechecked: helper tests 14/14, strict validation valid, archive rehearsal `passed`.

## Change Complete — archive and integration

- **Authority:** owner approval ("approve and complete.") at Change Review round 2, delivery `f5689401`, accepted checkpoint `5347ae11`.
- **Guards:** `isPlanningComplete` true; 12/12 tracked tasks complete; strict change validation valid; Review round 2 covers the current delivery with Findings 1, 2 and 4 resolved and no blockers; no Human Acceptance labels to record; standalone change, so no roadmap origin item and no roadmap edit (no-op).
- **Delta comparison:** every delta is ADDED (`project-integration-check` new; `change-execution`, `change-completion`, `change-review` modified). No removal, rename or migration. No note-bearing content or archive warnings.
- **Link inventory:** no Markdown links or image destinations in the active change files; no incoming links or executable dependencies to the active-change path elsewhere in the repository. No link rewrites were needed.
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change project-declared-pre-integration-check --target-ref 413becd2a0fe6058210ac5ce68a219e6c50d26a5 --json` → `status: passed`, no warnings or conflicts; `specCombination` matched for all four specs (change-completion `9b4b87f2…`, change-execution `7dee9fa0…`, change-review `7636ed6b…`, project-integration-check `ac1b77b2…`). No `--roadmap-file`, no merge, no normalization.
- **Real archive:** `node .openspec-kit/bin/openspec-native.mjs archive project-declared-pre-integration-check --json --yes` → archived as `2026-10-30-project-declared-pre-integration-check`, `specsUpdated: true`, totals added 15 / modified 0 / removed 0 / renamed 0.
- **Post-archive comparison:** `--compare-synced` against the saved rehearsal JSON → `status: passed`, no divergent paths.
- **Post-archive state:** no active `openspec/changes/project-declared-pre-integration-check/`; archived payload present; `openspec/specs/project-integration-check/spec.md` created and the three modified specs updated; `openspec validate --specs --strict` → 27 passed, 0 failed.
- **Strategy reconciliation:** standalone change; no roadmap status entry, objective or priority changes. No material Roadmap Develop input.
- **Limitations:** Windows not exercised (unchanged from delivery); the live LE-1/LE-2 runs remain compact records.

## Completion checkpoint and pre-integration gate — judged stop

- **C:** `6845c3f125dfa5fb30a222e673722d1af566f157` (`complete: archive project-declared-pre-integration-check and sync project-integration-check spec`), parent **A** = `5347ae11`; **A..C** contains only the archive move, the four spec syncs and this evidence append. Worktree clean before the gate.
- **T:** `413becd2a0fe6058210ac5ce68a219e6c50d26a5` (`main` = `origin/main`), ancestor of **C**, so the prospective integrated tree is **C**'s tree `3e96e2d731ddd8d71f263ae9afdb5019a3a6353a`, wrapped as throwaway commit `7887a0fa273dad6ce243b52f0485c89ec1d570e1`.
- **Declarations:** **T** has none (`.osgk/integration-check.yaml` is added by this change), so **T**'s run records `pre-integration check: none declared` by inspection. **C** declares `version: 1`, `command: [node, scripts/pre-integration-check.mjs]`, `timeout: 900`.
- **Gate result (fail):** `./osgk integration-check run --ref 7887a0fa… --json` → `status: fail`, `exitCode: 1`, `reason: exit-code:1`, tree `3e96e2d7…`, declaration digest `8064a6c3…`, duration 130 378 ms; suite totals 387 tests, 384 pass, 1 fail, 2 skipped; tail ends "pre-integration check: the test suite failed".
- **Exact failing path:** `tests/agent-action-runtime.test.mjs` — `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'`. Reproduced in a detached worktree at **C** (`git worktree add --detach /tmp/osgk-complete/wt 6845c3f1`): no `node_modules` exists there, and the file fails at load with code 7.
- **Diagnosis:** this repository's declaration is not self-contained. The suite needs the ignored `node_modules` dependency that only exists in the working checkout; Execute's recorded `pass` (tree `3fff398a…`) ran in the working tree with a symlink to it. Complete's gate runs in a fresh `--ref` checkout, where it cannot exist. The proposal's own boundary says a project's command must not depend on untracked files for exactly this reason.
- **Seriousness judgment:** **serious** for this delivery. It is not a setup mistake by Completion: the invocation matched **C**'s tree and **T**, and the same failure reproduces independently at **C**. The affected subject is the change's own delivered repository declaration and the correctness of the capability's first real gate run, so a correction would change delivered implementation (`scripts/pre-integration-check.mjs` or an equivalent self-contained command), which Completion may not write.
- **State preserved:** **A** = `5347ae11` unchanged; **C** = `6845c3f1`; archive exists at `openspec/changes/archive/2026-10-30-project-declared-pre-integration-check/`; `openspec/specs/project-integration-check/spec.md` synced; no integration effect was attempted, `main`/`origin/main` remain at `413becd2`; no merge, push or cleanup.
- **Route:** [Resume after the real archive] applies; the change stays archived. New active work (Execute → Update → Review) needs its own governed authority, because this resumption route forbids reopening Execute or changing requirement meaning.

## Owner-approved override — self-contained declared check

- **Owner grant (2026-10-30):** under the resume-after-archive route, add a fix descending from **C** that commits a root `package-lock.json` and makes `scripts/pre-integration-check.mjs` install locked dependencies before the suite; re-run the fresh `--ref` gate, which must genuinely pass; resume completion. Change Execute and Change Review are **waived**, not passed, for this fix.
- **Fix commits** (descend from recovery checkpoint `0b99394b`): `ce3e5fd6` (lockfile and `npm ci` step), `e653b568` (install only when `node_modules` is absent, because `npm ci` would delete an existing or symlinked install), `270fc884` (lockfile regenerated from a clean directory; the first copy recorded paths through the worktree's `node_modules` symlink, and `npm ci` rejected it).
- **First re-run:** `--ref e653b568` → `fail`, `exit-code:1`, `npm ci` EUSAGE on that lockfile. It led to `270fc884`.
- **Gate result (pass):** `./osgk integration-check run --ref 270fc884 --json` → `status: pass`, exit 0, tree `2d3efbff7f8d23137c1c64be17aa5d27d94d443d`, declaration digest `8064a6c3…`, duration 175 246 ms; 513 tests, 511 pass, 2 skipped, 0 fail; catalog check passed.
- **Risk disclosed:** the fix was not independently reviewed. The fresh-checkout gate result is its only proof. A fresh check now needs npm registry access or a warm npm cache.
