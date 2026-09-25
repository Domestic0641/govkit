# Prevent Paseo change mutation in the Local checkout

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent Paseo change mutation in the Local checkout
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Under a Paseo outer harness, the rule that requires workspace admission before
change-relative mutation has no reliable trigger and no enforcement point
anywhere on the path it governs. The admission command itself also admits the
repository Local checkout for change mutation.

The observed consequence is that a governed Change Initiate performed all of
its change-relative work in the Local checkout, contrary to the accepted
requirement that the Local checkout remain on its qualified default branch.

A better result is that a Paseo-hosted governed run cannot begin or continue
change mutation in the Local checkout, and is stopped before its first
protected write rather than after the work is done.

## Current understanding and evidence

Direct observations, provenance, reproduction, and limitations are preserved in
[evidence.md](evidence.md). The main findings are:

- A governed Change Initiate under Paseo ran 59 shell commands in the repository
  Local checkout with no `paseo` command, no `PASEO_*` environment read, and no
  admission invocation. It fast-forward merged the default branch, scaffolded
  the change with `openspec new change`, created the change branch, archived the
  packet, and created the `initiate:` commit `2d5ce13d`.
- Paseo was in fact the active outer harness, at the tested baseline CLI and
  daemon `0.8.0`.
- The rule was already present in the tree the run used and was read four times
  as prose, and it was never acted on. The failure is not stale or vague
  wording.
- No enforcement point exists. Ordinary preflight has no Paseo reference at all.
  The failing run passed bootstrap admission, scaffold, ordinary preflight,
  strict OpenSpec validation, and the focused test suite with no Paseo step.
- The admission command ratifies the violation. For the observed state it
  returns `{"outcome":"admitted-here","route":"paseo"}` with
  `repository.localCheckout: true`, although
  `openspec/specs/governed-work/spec.md:2080` requires the Local checkout to
  remain on its qualified default branch.
- The admission command cannot serve as a cheap universal step today. With the
  `paseo` binary absent from `PATH`, `--live` exits `1` with a JavaScript
  `TypeError` instead of reporting that Paseo is absent, and the command
  requires `--client`, `--client-version`, and `--provider`.

## Exploration, ideas, and options

Four candidates were considered:

1. **Sharpen the kernel wording only.** This is the smallest candidate and is
   incomplete. The wording was already present, correct, and read; nothing fails
   when it is skipped; and the admission decision still admits Local, so even
   perfect compliance with the current sentence would not have prevented this
   violation.
2. **Add a probe but no gate.** Cheaper than the recommendation, but it leaves
   the trigger to agent memory and reproduces the same failure mode.
3. **Hook the probe into the host** through `paseo.json` setup or a workspace
   hook. This configures the host rather than the kit, and a workspace-start
   hook never fires for a session started in Local, which is the failing case.
4. **Remove Local isolation from the project** so every session starts in a
   worktree. This changes the owner's workspace topology, blocks Local work the
   standard permits, and fixes neither defect.

## Recommendation and likely value

Four parts, each retained for a named reason:

### 1. Refuse Local for change mutation

Reason: this closes the acceptance gap in the decision itself.
`decidePaseoWorkspaceAdmission` must not return an admitting outcome when a
Paseo-hosted change-relative mutation is requested from the current matching
Local workspace. For the observed state the correct result is a placement
correction onto the same branch and checkpoint, not a silent pass. Today
`localCheckout` is computed and then read by nothing, so the requirement is
recorded but not enforced.

### 2. Add a fail-safe applicability probe to the same CLI

Reason: applicability must be self-detectable without the Paseo binary. The
probe must require no Paseo binary, have no
side effects, always exit `0`, and return one of `not-paseo`, `paseo-active`, or
`paseo-present-unusable`, using evidence already available and recording why it
concluded that.

### 3. Gate at the step every mutating route already runs

Reason: the gate lands where agents already are. Every mutating route already
runs ordinary preflight (`openspec-preflight.mjs`), which today has no Paseo
reference. It should report the probe result and stop when Paseo is active and
no admission result is recorded for the exact change, branch, checkpoint, and
workspace. The kernel sentence should be reworded to an unconditional step so
the rule stops depending on the agent's reading of "outer harness".

### 4. Proof

Reason: the delivering change showed the command's effects but not that any
lifecycle run invokes it. Extend `tests/governed-publication-policy.test.mjs`
with the
Local current-match case, add fixtures for the three probe outcomes and for
preflight stopping and continuing, and run one real Paseo-hosted initiation in a
bounded disposable project where Local ends on the default branch and the
change lives in a Paseo-owned worktree.

The likely value is that the accepted Paseo placement contract becomes
enforceable rather than advisory, and the owner stops discovering
wrong-checkout change work after the fact.

## Related proposals and roadmap fit

This is a new packet rather than an enhancement of
[enforce-change-origins-and-preserve-workspaces-on-cleanup](../enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md).
That packet's subject is branch-origin selection and workspace cleanup and
restoration across harnesses, and it is deliberately still active for
native-harness and cross-platform scope. This defect is trigger applicability
and Local-mutation refusal in behavior delivered on 2026-09-18, and that
packet's recommendation is unaffected. If the owner prefers one residual home
for Paseo workspace governance, consolidating is available, but it would widen
that packet and mix two independent implementations.

The predecessors
[continue-in-existing-qualified-worktree](../../archive/2026-09-16-continue-in-existing-qualified-worktree/improvement.md)
and
[make-pi-paseo-resumption-bind-established-change-worktrees](../../archive/2026-09-16-make-pi-paseo-resumption-bind-established-change-worktrees/improvement.md)
were adopted by the delivering change and are already dispositioned.

No credible roadmap fit exists. The only active roadmap is bound to the Plan
Review CLI experiment, and the delivering change recorded that it excludes this
topology. This packet should remain standalone advisory input.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not reopen the accepted one-branch lifecycle, checkpoint,
integration, publication, or recovery architecture. It does not change the
compatibility baseline, provider qualification, archive semantics, or the
native Codex and Pi routes.

It rejects a registry, a marker file, or a universal session store: a marker can
be stale, and the failing case has none. It does not modify Paseo, force
worktree removal, rewrite `PATH` or environment variables, or claim Windows or
cross-platform support.

The evidence has limits. The transcript does not record why no probe happened.
Session coverage is bounded to Pi session directories on one host and matched by
command string. The permissive admission result reflects one host and one state.
Only Linux with Paseo CLI and daemon `0.8.0` was observed.

Capturing this packet grants no roadmap, change, implementation, acceptance,
release, or publication authority.
