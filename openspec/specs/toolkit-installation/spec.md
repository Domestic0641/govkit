# toolkit-installation Specification

## Purpose
Define a safe, approval-bound way to install one exact Governance Kit release and its supported OpenSpec integration into a demonstrably clean Git project.

## Requirements

### Requirement: Installation copies the manifest into the project's kit folder
Installing the kit into a project SHALL copy exactly the manifest's paths into the project's `.openspec-kit/`, write the root `osgk` wrapper, the Pi extension file `.pi/extensions/osgk-session.js` and the static rule block of `AGENTS.md`, add the ignore lines `/ideas/` and `/follow-ups/` when missing, and report every path written. It SHALL commit nothing.

#### Scenario: Clean project installed
- **WHEN** the installer runs on the root of a Git checkout that holds no kit
- **THEN** it writes those paths, lists them, and leaves the commit to the caller

### Requirement: Installation refuses unsafe targets
The installer SHALL refuse, writing nothing, a folder that is not the root of a Git checkout; a project holding the v1 kit, recognised by `.openspec-kit/distribution.txt` or any `.agents/skills/osgk-*` folder; and a project whose `.openspec-kit/` is the kit being copied, resolved by real path.

#### Scenario: v1 project
- **WHEN** the target has `.openspec-kit/distribution.txt`
- **THEN** the installer refuses and says the v1 kit must be removed first

#### Scenario: Installing over the source
- **WHEN** the target's `.openspec-kit/` is the kit the installer runs from
- **THEN** the installer refuses before removing anything

### Requirement: Installed entry files resolve the governing kit
The installed `osgk` wrapper and Pi extension file SHALL run the kit of the primary checkout when invoked from a linked worktree, and the kit beside them otherwise, so that a change to the kit made on a branch never governs its own change.

#### Scenario: Wrapper in a linked worktree
- **WHEN** `./osgk` runs in a linked worktree of a project whose primary checkout has `.openspec-kit/`
- **THEN** it runs the primary checkout's `.openspec-kit/bin/osgk.mjs`
