## Purpose

Keep the kit that governs a change separate from the kit that a change edits, so the kit can be used to improve itself safely.

## ADDED Requirements

### Requirement: The published kit governs every change
In this repository the kit in the primary checkout SHALL govern every change, including a change to the kit; the `osgk` wrapper, the cards, the model-role kit layer, session admission and the Pi extension SHALL all come from the primary checkout.

#### Scenario: Session in a change worktree
- **WHEN** a session runs `./osgk` in a change's linked worktree
- **THEN** the primary checkout's kit answers, not the worktree's edited copy

### Requirement: Entry files stay equal to the default branch on a change branch
On a change branch, the `AGENTS.md` rule block, the root `osgk` wrapper and `.pi/extensions/osgk-session.js` SHALL equal the default branch's until the change's last step, and a check SHALL fail when any of them differs.

#### Scenario: Wrapper edited mid-change
- **WHEN** a change branch's `osgk` differs from the default branch's before the last step
- **THEN** the check fails and names the file

### Requirement: The edited kit is only tested
The edited kit in a worktree SHALL run only in no-model checks given `--kit <worktree kit>` and in throwaway projects built by the test-environment builder, never as the kit of a governed session.

#### Scenario: Testing an edit
- **WHEN** a change edits the kit
- **THEN** its evidence comes from those checks and throwaway projects

### Requirement: An unsafe governing checkout is reported
The wrapper SHALL report, without stopping, when the primary checkout is not on the default branch or has uncommitted changes under `.openspec-kit/`.

#### Scenario: Governing kit edited by hand
- **WHEN** the primary checkout has an uncommitted edit under `.openspec-kit/`
- **THEN** the wrapper prints a warning naming the checkout before running the command

### Requirement: Kit fixes found mid-change land first
A defect in the governing kit found during a change SHALL be fixed in a separate small change integrated first; a merged kit change that breaks governance SHALL be reverted on the default branch.

#### Scenario: Defect found during execution
- **WHEN** a change finds that the governing kit misbehaves
- **THEN** the change stops that work until a separate fix is integrated, and does not patch the governing kit itself
