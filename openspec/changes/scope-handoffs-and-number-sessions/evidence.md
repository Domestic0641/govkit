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
