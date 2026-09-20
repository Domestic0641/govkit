# Evidence for preventing Paseo change mutation in the Local checkout

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

### 1. The failing run

A governed Change Initiate under a Paseo outer harness ran 59 shell commands in
the repository Local checkout. None of them invoked `paseo`, read a `PASEO_*`
environment value, or invoked workspace admission. In that session it:

- fast-forward merged the default branch;
- scaffolded the change with `openspec new change`;
- created the change branch;
- archived the packet; and
- created the `initiate:` commit `2d5ce13d`.

Pi session `2026-09-18T23-32-42` recorded this work with its working directory
set to the Local checkout root.

### 2. The rule was read but not acted on

In the same session the kernel rule was read four times as prose, from
`GOVERNANCE.md`, from `.agents/skills/osgk-change-initiate/SKILL.md`, and from
`.openspec-kit/standards/operations-and-handoffs.md`. No command followed.

### 3. Paseo was the active outer harness

`paseo workspace ls --json` reported:

- workspace `wks_dc13e56e84ebc478`;
- project `openspec-governance-kit`;
- isolation `local`;
- cwd = the repository root;
- an agent `34435ea8-…` with provider `pi/…` and that cwd; and
- Paseo CLI and daemon `0.8.0`, the tested baseline.

### 4. Not a staleness problem

At the tree the run used, `a7bf4705`, the rule was already present in the root
`AGENTS.md` managed block, in `GOVERNANCE.md` section 7, and in the Change
Initiate skill's authority gate.

### 5. No enforcement point

`.openspec-kit/bin/openspec-preflight.mjs` contains no Paseo reference.
Outside documentation, the only Paseo code in the kit is the admission CLI (its
`bin/` entry point and its `lib/` decision module) and
`tests/governed-publication-policy.test.mjs`, which unit-tests the decision
functions. The failing run passed bootstrap admission, scaffold, ordinary
preflight, strict OpenSpec validation, and the `osgk-test` suite (36/36) without
any Paseo step.

### 6. Trigger compliance across sessions

Across all 39 Pi session directories on the host for 2026-09-16 to 2026-09-18,
the admission CLI was executed only from the `enforce-paseo-governed-workspaces`
worktree sessions, under
`<paseo-worktrees>/<pool>/enforce-paseo-governed-workspaces`, and from one
disposable-project observation:
`--live --apply --phase initiation --change paseo-naming-observation --base main
--provider codex`. No other governed run executed it.

Bounded claim: session coverage is per working directory, on this machine, and
matched by command string.

### 7. The delivering change proved effects, not invocation

The accepted change that delivered the rule proved the command's effects, not
that any lifecycle run invokes it.
`openspec/changes/archive/2026-09-18-enforce-paseo-governed-workspaces/evidence.md`
records a Change Review that found Automated Evidence 1-6 inconclusive for live
enforcement and requalified them with live-effect fixtures plus two real
disposable-project observations. It also records that the fixtures cover the
pure decision boundary.

### 8. The command ratifies the violation

For the observed state the current command returns
`{"outcome":"admitted-here","route":"paseo"}` with
`repository.localCheckout: true` and a workspace whose `matches` and `current`
are both true and whose cwd is the repository root. The accepted requirement at
`openspec/specs/governed-work/spec.md:2080` requires the Local checkout to
remain on its qualified default branch and Paseo-hosted active-change mutation
to use exactly one canonical Paseo-owned workspace.

Cause: `localCheckout` is computed at
`.openspec-kit/bin/paseo-workspace-admission.mjs:76` and read by nothing.
`decidePaseoWorkspaceAdmission` at
`.openspec-kit/lib/paseo-workspace-admission.mjs:52` never consults it, so it
admits whenever `workspace.matches` and `workspace.current` are true regardless
of Local isolation.

The guarding test at `tests/governed-publication-policy.test.mjs:228` is titled
"Paseo admission permits Local placement transitions without permitting Local
mutation", but it only covers `current: false` and no-match states. The
Local-mutation refusal its title asserts is absent for the current-match case.

### 9. No not-applicable mode

With the `paseo` CLI absent from `PATH`, `--live` exits `1` and prints `Cannot
read properties of undefined (reading 'trim')`, a `TypeError` from
`result.stderr.trim()` after a failed spawn, instead of reporting that Paseo is
absent. The command also requires `--client`, `--client-version`, and
`--provider`, and calls `openspec status` when given `--change`, so it cannot
serve as a cheap universal step.

## Provenance

Observed from 2026-09-16 to 2026-09-18 on one Linux host, using Paseo CLI and
daemon `0.8.0` and Pi session directories under `<paseo-sessions>`. The failing
run was a governed Change Initiate in the `openspec-governance-kit` project,
Paseo workspace `wks_dc13e56e84ebc478`, Pi session `2026-09-18T23-32-42`. Paseo
worktree paths are generalized as `<paseo-worktrees>/<pool>/<slug>`. Commit
SHAs, workspace and project IDs, session IDs, and command counts are retained so
the owner can re-inspect.

## Reproduction or comparison

Reproducible from the repository alone:

- the Local current-match admission, by calling the exported
  `decidePaseoWorkspaceAdmission` with `localCheckout: true` and
  `workspace: { matches: true, current: true }`;
- the missing not-applicable mode, by running the admission CLI with `--live`
  after removing `paseo` from `PATH`; and
- the coverage gap, by reading
  `tests/governed-publication-policy.test.mjs:228`.

Not safely reproducible: the exact failing governed session. Its transcript is
retained locally and is not published with this packet.

## Limitations

- The transcript does not record why no probe happened. The observations show
  that the rule was read and not acted on, not the agent's reason.
- Session coverage is bounded to Pi session directories on one host, matched by
  command string, for 2026-09-16 to 2026-09-18.
- The permissive admission result reflects one host and one repository state.
- Only Linux with Paseo CLI and daemon `0.8.0` was observed; no Windows or other
  version baseline was tested.
- The evidence does not prove that a probe plus gate would have prevented this
  exact failure. It shows that no enforcement point exists on the path and that
  the current decision admits the violating state.
