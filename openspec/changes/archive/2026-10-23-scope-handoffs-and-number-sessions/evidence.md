# Evidence

## Execution notes

- **Writing rewrite reconciliation:** the three inserted sentences and the
  Bounded launch recovery edit follow design D1 and the Documentation Plan.
  Wording changed only for flow (line wrapping, `Don't`, link form). Meaning
  is unchanged. No possible meaning change.
- **Task 2.1 rule:** `buildTitle` also strips a leading `osgk-` from the label
  as D3 states.

## Automated Evidence 1: Titles are numbered and omit the change

- **Claim:** titles are `#<n> <workflow> [<marker>]`, count archived sessions
  for the workspace cwd only, omit the change name and handoff text, stay
  within the cap with the marker intact, and fall back to `<workflow> [<marker>]`
  when the listing fails or is unreadable.
- **Command:** `node --test tests/session-handoff.test.mjs`
- **Result:** pass, 42 of 42. New or replaced cases: "launch titles are
  numbered per workflow, omit the change and handoff text, and keep the
  marker"; "launch numbers the title from sessions listed for the workspace
  cwd, archived included" (two matching, one archived, one other cwd gives
  `#3`); "launch proceeds with an unnumbered title when the listing fails or is
  unreadable" (throw, non-array, unresolvable cwd). The marker-recovery and
  title-rejection retry tests pass with the `shorten-label` correction. Three
  call-sequence mocks gained the one pre-launch `ls`.
- **Limitation:** concurrent launches can share a number (accepted in D3).

## Automated Evidence 2: The wording is in place

- **Command:** `grep -n` for key phrases.
- **Result:** relevance rule at `harness-workspaces.md:377` (step 4, after the
  command block); authority rule at `osgk-change-complete/SKILL.md:99`;
  invocation-recovery rule at `:496`, linking to
  `workflow-rules.md#recover-proportionately`.

## Automated Evidence 3: The kit stays valid

- `openspec validate scope-handoffs-and-number-sessions --strict`: valid.
- `node --test tests/documentation-target-review.test.mjs`: pass 2 of 2
  (anchor resolution).
- `git diff --check`: clean.
- `node --test tests/*.test.mjs`: 313 tests, 310 pass, 2 skipped, 1 fail.
  The failure is `tests/agent-action-runtime.test.mjs`, which stops at import
  with `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`. That package
  is not installed in this worktree and the test does not touch any file this
  change edits.
- **Limitation:** that file's behaviour was not exercised here.
  `node --test tests/` (a bare directory) is not a valid invocation on this
  Node version, so the glob was used.

## Automated Evidence 4: A real handoff shows a numbered title

- **Command:** `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-change-review --approval-source plan-confirmation …`
  from this worktree at `execute:` commit `647723d8`, then
  `paseo ls --all --json`.
- **Result:** the helper reported `title: "#2 change-review [0df3527e]"` and
  `launched`. `paseo ls --all --json` lists session
  `f8319453-185e-499d-be63-1f2386d31560` as `#2 change-review [0df3527e]`,
  alongside the one earlier session for this workspace (the Execute session,
  named `execute this change.`). `n` is 2, one more than the one earlier
  session. The title has no change name.
- **Limitation:** the Execute session was not helper-launched, so its own name
  is unnumbered; only the helper's count matters here.

## Human Acceptance 1 preview (owner answer pending)

At Change Review, open Paseo on this change's workspace and look at the
session list: the Review session shows `#2 change-review [0df3527e]`, and any
later helper-launched session will show a higher number. The owner confirms
whether the latest session is identifiable at a glance. No answer is recorded
here.

## Change Review Round 1 verification

- Recorded once in `findings.md` (Round 1). Independent reruns at `0e342d2b`:
  `node --test tests/session-handoff.test.mjs` 42/42, `openspec validate
  --strict` valid, `git diff --check f7a4393d..HEAD` clean.
- Automated Evidence 4 confirmed: `paseo ls --all --json` lists
  `#2 change-review [0df3527e]`, and the later helper-launched reviewer
  `#3 review change [13c3177e]` in the same workspace.

## Change Review round 1 correction (tasks 2.2, 2.3, 3.1, 4.1)

- **Change:** `nextSessionNumber` in `launch.mjs` resolves each entry's `cwd`
  separately; an entry whose `cwd` is missing, null or unresolvable is not
  counted. Only a failed listing or non-array output removes the number.
  `harness-workspaces.md` Bounded launch recovery now says unresolvable
  sessions are not counted and that the title is `<workflow> [<marker>]` when
  the listing fails or can't be read. The "strictly shorter" sentence already
  read "shorter label", so it needed no edit.
- **Automated Evidence 1 (rerun):** `node --test tests/session-handoff.test.mjs`
  passes 43 of 43. The listing-failure test now covers throw and non-array
  only. New test "an entry with a missing or unresolvable cwd is not counted
  and does not remove the number" (one matching entry, a nonexistent path, a
  missing `cwd` and a null `cwd`) gives `#2`.
- **Automated Evidence 2 (rerun):** the D1 phrases are still present:
  `harness-workspaces.md:380`, `osgk-change-complete/SKILL.md:98` and `:496`.
- **Automated Evidence 3 (rerun):** `openspec validate
  scope-handoffs-and-number-sessions --strict` valid;
  `node --test tests/documentation-target-review.test.mjs` 2 of 2;
  `git diff --check` clean; `node --test tests/*.test.mjs` 314 tests, 311
  pass, 2 skipped, 1 fail. The failure is again
  `tests/agent-action-runtime.test.mjs` with `ERR_MODULE_NOT_FOUND:
  @earendil-works/pi-coding-agent`, unrelated to this change.
- **Reused:** Automated Evidence 4 and the Human Acceptance 1 preview. Neither
  depends on the fallback condition.
- **Writing rewrite reconciliation:** the revised Bounded launch recovery
  sentence keeps the plan's meaning; wording only for flow.

## Human Acceptance 1: Session order is visible — passed

- **Result:** `passed`. The owner's answer: "HA passes. complete." Recorded at
  checkpoint `b61c07b0` after Change Review round 2 (stable, no findings).
- **Source:** the owner's message in the Execute/Review session; not inferred.
- **Limitation:** judged on the numbered titles observed in Paseo
  (`#2 change-review [0df3527e]`, `#3 review change [13c3177e]`); the
  round 1 correction was covered by unit tests, not a new live launch.
- **Next:** the owner also directed Change Complete.

## Change Complete: practice archive stop (judged stop, change left active)

- **Qualified refs:** accepted checkpoint **A** `620552267c115877f67a6630a61f790a84876b47`;
  target **T** `origin/main` = `262e77afaccba3ad24d0eae9634c91f5a1d076b2`
  (merge base `dcd9b07b`). Policy `balanced`.
- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change scope-handoffs-and-number-sessions --target-ref origin/main --json`
- **Result:** `merge-conflict`, `mechanical: false`. Path
  `openspec/specs/governed-work/spec.md`, class `judgment`.
- **Cause:** `main` gained commit `d1eafaf7` (archive of `session-memory-admission`),
  which edits `governed-work/spec.md` in the same file this change's archive
  edits. Both sides append requirements at the end of the file, plus `main`
  modifies other requirements. This change's archive has not run; no
  specification, archive, link or roadmap write was made.
- **Judgment of protected meaning:** not affected by the textual conflict.
  This change's delta only adds two requirements and modifies one
  ("Session titles are helper-built and capped"), which `main`'s commit did
  not touch. The conflict is positional. It still needs a grant, because the
  classifier calls it `judgment`, not `whitespace` or `generated`.
- **Recommended resolution:** the owner grants one merge of `origin/main` into
  `change/scope-handoffs-and-number-sessions` before archive. This change's
  branch does not edit `openspec/specs/` directly, so the merge is expected to
  be clean and then the rehearsal can rerun against the new base. If the merge
  conflicts or the rehearsal still fails, stop again. Alternatives: (1) keep
  the default branch's version of the spec, or (2) keep the change's version
  for that path; neither fits an append-append conflict. (3) Route to Change
  Execute, Update and Review; not needed unless accepted meaning is affected.
- **Archive, Done Status, integration, cleanup:** not performed.

## Change Complete: archive and sync results

- **Judged stop resolved:** the practice archive first returned `merge-conflict`
  on `governed-work/spec.md` (recorded above). The owner approved ("approve.")
  one merge of `origin/main` (`262e77af`) into the change branch. The merge
  (`868ba5bd`) was clean; the branch did not edit `openspec/specs/`. Accepted
  checkpoint **A** `620552267c11` is unchanged.
- **After the merge:** `openspec validate --specs --strict` 25/25;
  `openspec validate scope-handoffs-and-number-sessions --strict` valid;
  generator `--check` clean; `node --test tests/*.test.mjs` 324 tests, 321
  pass, 2 skipped, 1 fail (`agent-action-runtime.test.mjs`,
  `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`, unrelated, as in
  earlier evidence). Rehearsal against `main` `262e77af`: `passed`.
- **Real archive:** `openspec-native.mjs archive ... --json --yes` ran once;
  archived as `2026-10-23-scope-handoffs-and-number-sessions`; specs updated
  (added 4, modified 2, removed 0, renamed 0): `governed-work` and
  `change-completion`. No warnings.
- **Compare-synced:** `--compare-synced` against the saved rehearsal: `passed`.
- **Links:** five repository-relative links in `proposal.md` and `design.md`
  gained one `../` for the archived position; all resolve. Fragment-only and
  external links unchanged.
- **Roadmap:** standalone change; no origin item, no Done Status edit, and
  no material roadmap consequence to hand to Roadmap Develop.
- **Integration and cleanup:** recorded in the final report; not in this file
  after the merge commit.
