# Evidence

## 1.1 Helper D5 branch

- Command: `node --test tests/openspec-archive-rehearsal.test.mjs` after adding the D5 branch and help text to `checkTree`.
- Result: 45 tests, 45 pass, 0 fail; the existing case "blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects" passes unchanged.

## 1.2 Helper tests

- Added one case, "surplus terminal blank lines in change Markdown are correctable; evidence, trailing spaces, fences and hard breaks are not", covering all Automated Evidence 1 bullets: design.md label with `sourcePath`; trailing spaces unlabelled; `evidence/` file `preserved-evidence-candidate` only; the same file with `--preserved-evidence` gets no hint and disposition `preserved-evidence`; unclosed fence and hard-break files unlabelled. The existing spec/evidence/delivery hint case is untouched.
- With D5 restored: `node --test tests/openspec-archive-rehearsal.test.mjs` → 46 tests, 46 pass.
- With the D5 branch removed (file reset to HEAD, then restored): the new case fails (0 pass, 1 fail) at the `design.md` label assertion.
- Limitation: the negative assertions (trailing spaces, evidence, fence, hard break) pass with or without D5 by design; they guard against over-labelling, so only the positive assertion fails when D5 is removed.

## 1.3 Testing guide row

- `git diff docs/testing.md`: one line changed; the only difference is the added phrase "and terminal blank lines in change Markdown" after "bounded spec-EOF correction".

## 2.1 Shared checkpoint procedure (D1)

- Edited `operations-and-handoffs.md` steps 4, 5 and 9's last bullet and added § Check staged whitespace against the base after the "A governed skill invocation includes local checkpoint permission" paragraph, before § Hand off exact state; text is the D1 text.
- The heading slug is `check-staged-whitespace-against-the-base`, the anchor that step 5 links to; link-resolution tests run in 4.1.
- `node --test tests/governed-publication-policy.test.mjs` → 5 tests, 5 pass.

## 2.2 Bounded completion policy (D3)

- `git diff -U0` on § Apply bounded completion whitespace checks shows exactly three hunks: ¶1 replacement, step 3 replacement, and the step 4 insertion after its first sentence.

## 2.3 Automated Evidence 2: checkpoint command behaviour

Temporary repository under `/tmp` (deleted afterwards; confirmed gone). One base commit, then `new.md` (`new\n\n`) and `raw.log` (`raw  \n`) staged.

| Command | Output | Exit |
|---|---|---|
| `git diff --check` (bare, after staging) | nothing | 0 |
| `git diff --cached --check <base> -- new.md raw.log` | `new.md:2: new blank line at EOF.` and `raw.log:1: trailing whitespace.` | 2 |
| same with `':(exclude)raw.log'` | `new.md:2: new blank line at EOF.` only | 2 |
| same with both paths excluded | nothing | 0 |

Result: the bare command reports nothing for staged new files; the D1 step 4 command reports them and exits non-zero (2); each exclusion drops exactly the named path.

## 3.1 Six skill bullets (D2)

- Edited the validation bullet in `osgk-change-initiate`, `osgk-change-update`, `osgk-change-execute`, `osgk-plan-review`, `osgk-change-review` and `osgk-manage-documentation`.
- `grep -rn "git diff --check" .agents/skills/osgk-*/SKILL.md .openspec-kit/standards/` now shows `osgk-change-complete` lines 274, 408, 483 (mechanical-merge verification, unchanged), line 642 (replaced in task 3.2), and the new § Check staged whitespace against the base's opening sentence.
- Each new link's target file exists and the anchor matches the new section heading; link tests run in 4.1.

## 3.2 Change Complete (D4)

- Inserted the `completion-correctable` bullet in step 5's list directly after the "For that qualified spec-EOF retry only" bullet and before "On any non-passing retry"; replaced the § Validation and evidence phrase with the checkpoint-check link (target file and anchor exist).
- Final `grep -rn "git diff --check" .agents/skills/osgk-*/SKILL.md` shows only the three mechanical-merge mentions in `osgk-change-complete`, now at lines 281, 415 and 490 (the plan cited 274, 408 and 483; the 7-line shift is this task's insertion). Task 3.1's check is satisfied after this task.

## 4.1 Automated Evidence 3: structure and no regressions

- `openspec validate enforce-whitespace-at-checkpoint --strict` → valid.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0.
- `node --test` over every `ALL_TEST_FILES` entry in `scripts/test-inventory.mjs`: 347 tests, 344 pass, 1 fail. The one failure is file-level `tests/agent-action-runtime.test.mjs`, which stops at import with `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'` (this worktree has no installed dependency). It fails identically in a clean detached checkout of `84d9fe35` in `/tmp` (0 pass, same error; checkout removed). It is pre-existing and environmental, not caused by this change. Its coverage (Pi SDK runtime) isn't touched by this change's paths.
- Only `proposal.md` § Impact paths changed, plus this change's directory: see the changed-path list in the checkpoint entry below.
