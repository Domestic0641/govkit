# kit-self-governance Specification

## Purpose
Keep the kit that governs a change separate from the kit that a change edits, so the kit can be used to improve itself safely.

## Requirements

### Requirement: The published kit governs every change
In this repository the kit in the primary checkout SHALL govern every change, including a change to the kit; the `osgk` wrapper, the cards, the model-role kit layer, session admission and the Pi extension SHALL all come from the primary checkout.

#### Scenario: Session in a change worktree
- **WHEN** a session runs `./osgk` in a change's linked worktree
- **THEN** the primary checkout's kit answers, not the worktree's edited copy

### Requirement: Entry files stay equal to the default branch on a change branch
On a change branch, the `AGENTS.md` rule block, the root `osgk` wrapper and `.pi/extensions/osgk-session.js` SHALL equal the default branch's, and a check SHALL fail when any of them differs. The one exception SHALL be the change's completion, which regenerates these files from the branch's kit before its pre-integration check. The check SHALL be skipped while the default branch holds no v2 kit.

#### Scenario: Wrapper edited mid-change
- **WHEN** a change branch's `osgk` differs from the default branch's before the last step
- **THEN** the check fails and names the file

#### Scenario: A change that edits a rule completes
- **WHEN** a change edits a rule that the rule block renders, and its completion regenerates the block from the branch's kit right after archiving
- **THEN** the check passes on a tree that holds the change's archived folder, which the default branch lacks, and whose files equal the kit's output
- **AND** the integration check covers the regenerated files, with no guard exempting them
- **AND** the next change starts from the new block on the default branch

#### Scenario: The default branch is still v1
- **WHEN** the default branch's tree has no `.openspec-kit/framework.md`
- **THEN** the check reports that it was skipped and why

### Requirement: The edited kit is only tested
The edited kit in a worktree SHALL run only in no-model checks given `--kit <worktree kit>` and in throwaway projects built by the test-environment builder, never as the kit of a governed session.

#### Scenario: Testing an edit
- **WHEN** a change edits the kit
- **THEN** its evidence comes from those checks and throwaway projects

### Requirement: An unsafe governing checkout is reported
The kit's command entry (`bin/osgk.mjs`) SHALL report, without stopping, when the primary checkout is not on the default branch or has uncommitted changes under `.openspec-kit/`.

#### Scenario: Governing kit edited by hand
- **WHEN** the primary checkout has an uncommitted edit under `.openspec-kit/`
- **THEN** the command prints a warning naming the checkout before running the command
