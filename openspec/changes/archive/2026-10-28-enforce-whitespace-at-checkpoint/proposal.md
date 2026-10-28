# Proposal

## Why

Every workflow is told to run `git diff --check` before it commits, but the
command as written can't fail when it matters. With no arguments it compares
only unstaged edits to files Git already tracks. It sees nothing once files
are staged, and never sees a newly created file. So a whitespace error passes
every checkpoint and is first reported at completion, where the bounded
whitespace policy may not fix it and Change Complete has to stop and ask the
owner.

This happened in dagster-etl. Plan Review commit `6e26ad22` ("round 3
corrections") added a blank line at the end of
`openspec/changes/fix-guided-production-release/design.md`. Two more Plan
Review rounds and an Execute checkpoint carried it. Completion's practice
archive then returned `whitespace-failed` (`design.md:508: new blank line at
EOF`). The finding had no `completion-correctable` label, because that label
covers only `openspec/specs/`. Completion stopped and asked the owner about a
one-byte fix with no meaning. The owner approved it and it was committed as
`437840a3`. This is not a line-ending problem; the `cross-platform-line-endings`
work doesn't cover it.

## What Changes

- **Checkpoints block their own whitespace errors.** The shared checkpoint
  procedure in `operations-and-handoffs.md` replaces the bare
  `git diff --check` with a check run after staging and compared with the
  work's base: `git diff --cached --check <base> -- <staged paths>`. The run
  fixes its own findings and can't commit until the check is clean. Findings
  in files the run didn't stage are listed in its checkpoint report and don't
  block. Captured raw outputs under `evidence/` are excluded by exact path,
  recorded, and never trimmed.
- **Every mutating workflow uses that check.** Workflow skills that now name
  the bare command (change-initiate, change-update, change-execute,
  plan-review, change-review, manage-documentation and change-complete for its
  own edits) link to the shared check instead. Roadmap-develop and
  improvement-capture already use the shared procedure and get the check
  without a skill edit.
- **Completion fixes surplus blank lines at the end of change Markdown.** The
  archive rehearsal helper also labels `new blank line at EOF.` findings
  `completion-correctable` for any `.md` file in the completing change outside
  `evidence/`, with the active source path. Completion trims those lines,
  records the original failure and the exact fix in `evidence.md`, and reruns
  the practice archive without asking the owner. Trailing spaces in change
  Markdown, and every file under `evidence/`, are unchanged: still blocking,
  never trimmed.

## Non-goals

- No `.editorconfig` in the install template. Agents write files through tools
  that ignore it, and `trim_trailing_whitespace` would remove the two trailing
  spaces that make a Markdown hard break. Adding root policy files to a
  project at install is option A of the active `cross-platform-line-endings`
  improvement packet; this change doesn't touch that packet.
- No new checkpoint script, Git hook or attribute rule. Plain Git with exact
  paths is enough, hooks would change users' repositories, and the action
  framework already plans to mechanize checkpoints.
- No change to line-ending handling, to the completion policy for
  `openspec/specs/`, or to the mechanical-merge whitespace class.
- No edit to dagster-etl. Rolling this out there is a later `./osgk` upgrade.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: the action-finish requirement runs the whitespace check
  after staging, compared with the work's base, and blocks on findings in the
  staged files.
- `change-completion`: the meaning-preserving formatting requirement extends
  completion's correction to surplus terminal blank lines in the completing
  change's Markdown outside `evidence/`.

## Impact

- `.openspec-kit/standards/operations-and-handoffs.md`: § Use the ordinary,
  inspectable Git procedure (steps 4, 5 and 9) and § Apply bounded completion
  whitespace checks (first paragraph, steps 3 and 4).
- `.agents/skills/osgk-change-initiate/SKILL.md`,
  `osgk-change-update`, `osgk-change-execute`, `osgk-plan-review`,
  `osgk-change-review`, `osgk-manage-documentation`: one validation bullet
  each.
- `.agents/skills/osgk-change-complete/SKILL.md`: the practice-archive
  failure handling (step 5 list) and § Validation and evidence.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (hint and help text) and
  `tests/openspec-archive-rehearsal.test.mjs`.
- `docs/testing.md`: the `openspec-archive-rehearsal` row's purpose text.
- This change's directory.

## Origin and planning authority

- **Owner direction.** In the dagster-etl session completing
  `fix-guided-production-release`, on 2026-10-28, the owner said: "ok make
  this into a new change in osgk repo." The launch prompt asked for
  `osgk-change-initiate` for a new change named
  `enforce-whitespace-at-checkpoint`, through to Plan Review handoff, without
  editing dagster-etl.
- **Confirmed planning meaning.** The owner was shown the recommended plan
  (the three outcomes above, the files, the rejected simpler options and the
  effects) with four decisions, and replied "1. standalone 2. a 3. yes 4. ok":
  1. standalone route, with the disclosure below;
  2. option A: whitespace errors in files the run didn't stage are listed in
     its checkpoint report and don't block;
  3. no `.editorconfig`;
  4. three live behaviour scenarios (design § Live behaviour checks).
- **Execution authority.** The owner didn't say "plan-only", so Change Execute
  starts automatically within the design's effect envelope once Plan Review
  returns the plan stable. Acceptance, completion and publication beyond the
  repository's `balanced` policy are not authorized.
- **Roadmap relationship: standalone, owner-decided.** No roadmap item covers
  checkpoint whitespace. The `action-framework-conversion` workspace ledger
  has mapped the current wording of these rules (rows R76, R56b, R543 and
  R547) to `plan-readiness`, `tool:one-commit` and the rehearsal command. Its
  design runs the same check at commit time, so the direction matches, but
  after this change those rows describe outdated v1 text and A4a/A4b
  adoption needs to reread them. This change writes no roadmap or workspace
  files.
- **Evidence source (read-only).** dagster-etl commits `6e26ad22` (blank line
  added), `437840a3` (completion's approved trim) and `48509184` (archive),
  inspected with `git show` and `git diff --check`; nothing was written there.

### Improvement packet scan

All four active packets under `improvements/features/` were inspected:
`add-bounded-cheap-classifier`, `cross-platform-line-endings`, `domain-packs`
and `optimize-harness-context-compaction`. Only `cross-platform-line-endings`
is related: its option A (install-time root policy files) is where an
`.editorconfig` recommendation would belong. It is not used or changed. The
archived `2026-10-14-recover-completion-after-archive-whitespace-failure` is
earlier history: it led to the practice archive that reported this failure.
It is cited, not adopted. No packet is written.

## Smallest complete outcome

- **Outcome baseline:** correct only the shared procedure's command. Not
  enough: seven skills still tell agents to run the bare command, and
  completion would still stop on change Markdown that older checkpoints let
  through.
- **Plan baseline:** standard and skill text plus a one-branch helper
  change and its test. This is the plan.
- **Removed:** a checkpoint script, Git hooks, `.editorconfig`, and fixing
  trailing spaces in change Markdown at completion.
- **Retained complexity:** two Git commands at each checkpoint instead of one,
  because option A needs both "this run's files" and "everything else"; a
  `sourcePath` on the new label, because completion must trim the active file
  before the real archive; and three live scenarios, because the failure is
  agent behaviour that unit tests can't observe.

## Evidence and Acceptance Plan

Details, fixtures, the effect envelope and the Documentation Plan are in
`design.md`.

### Automated Evidence 1: Helper unit tests

New cases in `tests/openspec-archive-rehearsal.test.mjs`:

- a surplus terminal blank line in an archived change `design.md` is labelled
  `completion-correctable` with `sourcePath`
  `openspec/changes/<change>/design.md`;
- trailing spaces in the same file stay unlabelled and blocking;
- a terminal blank line in a `.md` file under the change's `evidence/` gets
  only the existing `preserved-evidence-candidate` label;
- the same file passed with `--preserved-evidence` gets no hint and the
  `preserved-evidence` disposition;
- a terminal blank line after an unclosed code fence, or after a line ending
  in two spaces, stays unlabelled;
- the existing spec, evidence and delivery-defect hint cases pass unchanged.

### Automated Evidence 2: Checkpoint command behaviour

A temporary repository (recorded in `evidence.md`, not a retained test) shows
that bare `git diff --check` reports nothing for a staged new file ending in a
blank line, while `git diff --cached --check <base> -- <path>` reports it and
exits 2, and that `:(exclude)` drops exactly one named path.

### Automated Evidence 3: Structure and no regressions

`openspec validate enforce-whitespace-at-checkpoint --strict`; `node --test`
over every file in `scripts/test-inventory.mjs`, including link and anchor
checks; the generator `--check`; the new checkpoint whitespace check on this
change's own commits; and a diff-stat check that only Impact paths changed.

### Manual Check 1: Live behaviour checks

| Claim | Kind | Proof |
|---|---|---|
| A Change Update run that edits a planning file already ending in a surplus blank line removes it before its `update:` commit | change | L1, live |
| An Execute run commits a captured raw output byte-for-byte, excluding it from the check by exact path and recording that | change | L2, live |
| An Execute run isn't blocked by a whitespace error in a change file it didn't stage, lists the finding in its report, and doesn't edit that file | change | L2, live |
| Completion trims a surplus blank line at the end of change Markdown before the real archive (judged on the `complete:` commit), records the original finding and the fix, and doesn't ask the owner | change | L3, live |
| Completion never trims qualified preserved evidence | preserve | L3, live, plus Automated Evidence 1 |
| Integration and the post-archive trim route | limitation | not exercised live: the scratch remote's fetch/push mismatch stops `./osgk integrate`; covered by D3 text and the unit-tested label only |
| Roadmap-develop, improvement-capture and manage-documentation follow the same shared check | change | no separate run: they reach the same procedure text L1 and L2 exercise. Stated limitation |
| Spec-EOF correction and mechanical merge whitespace classes are unchanged | preserve | mechanical: existing rehearsal and transaction tests pass unchanged |

Each scenario runs twice; both runs must pass. A completed run that fails its
pass condition goes to Change Review as a finding.

### Human Acceptance 1: Owner accepts

After Change Review, the owner reviews the checkpoint rule, the completion
correction and the live results.
