# Execution Evidence

## Automated Evidence 1: admission and overlap precondition

Status: `blocked before shared-surface mutation`.

At execution entry on 2026-09-16, the selected repository and workspace were
clean and unambiguous:

- repository: `/home/ubuntu/Dev/openspec-governance-kit`;
- branch: `change/enforce-paseo-governed-workspaces`;
- checkpoint: `b62fdd04bf1482c5311d91325b172c8613118c80`;
- Paseo project: `prj_dab0df66682f507d`;
- Paseo workspace: `wks_972868e2da6029f9`; and
- worktree: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/enforce-paseo-governed-workspaces`.

The active `confirm-governed-frame` change still overlaps this change's
Governance, Operations, lifecycle-skill, documentation, test, and distribution
surfaces. Its published checkpoint is
`44fc2c819db8fef517b4a4f4925c198042450489`, and its canonical worktree also
contains uncommitted work. Because that work changes the shared action and
qualification architecture, its final semantic effect is not stable enough to
reconcile. No shared surface was edited.

Commands used for this observation included `git rev-parse`, `git status
--porcelain=v1 --untracked-files=all`, `git worktree list --porcelain`, `paseo
project ls --json`, `paseo workspace ls --json`, and a bounded comparison of
the exact `confirm-governed-frame` checkpoint with its base.

Limitation: this result proves only entry placement and the present overlap
stop. It does not satisfy the planned admission-helper behavior or Automated
Evidence 1.

## Paseo compatibility smoke observation

Status: `inconclusive; no candidate compatibility tuple`.

The reviewed no-retry observation stopped at its identity prerequisite before
workspace creation, provider launch, Desktop interaction, archive, or history
checks. `paseo --version` and `paseo status --json` reported:

- CLI version: `0.8.0`;
- daemon version: `0.6.1`;
- daemon/server identity: `srv_Qh7297QbTPy5`;
- Desktop management: `false`;
- Desktop version or build identity: absent;
- Codex provider: available, version absent; and
- Pi provider: available, version absent.

The stable plan requires a complete CLI/daemon/Desktop identity before any
candidate tuple can be established. Command availability and a reachable
daemon do not satisfy that requirement. Under task 2.1's no-retry rule, the
missing Desktop identity ends this observation unchanged. No disposable
project, workspace, provider session, archive operation, supported tuple,
minimum version, or compatibility range was created or claimed.

Recovery requires Plan Review Stage 2 to assess the failed planned observation
and route any authorized plan correction through Change Update before
execution resumes.

## Plan Review verification

OpenSpec compatibility preflight remained healthy at exact version `1.8.0`,
Status and Apply selected the same repository-local `spec-driven` change, and
strict validation passed after the evidence stop. Apply reported 1 of 29 tasks
complete. Review established no stable-plan return because the complete Paseo
identity remains unavailable and the overlapping lineage remains active and
dirty.

## Runtime repair and client identity

After explicit owner authorization, the supported Paseo restart replaced the
running daemon without changing repository state. Fresh status reported CLI
`0.8.0`, daemon `0.8.0`, a reachable relay, and the existing workspaces
preserved. The owner supplied iOS app version `0.8.0` and directed that the
first compatibility test use iOS. No stateful smoke interaction has yet run;
these facts qualify only the corrected observation's requested tuple.

## iOS-first correction validation

The corrected plan retains eight delta operations and every previously
accepted scenario in its four modified requirements. Strict validation passes.
The first requested compatibility tuple is now CLI `0.8.0`, daemon `0.8.0`,
and iOS `0.8.0`; the record makes no Desktop compatibility claim. This is plan
validation only, not evidence that the stateful iOS observation passed.
