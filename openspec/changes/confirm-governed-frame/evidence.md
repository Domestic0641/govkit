# Delivery evidence

## Current Review qualification

The external Stage 1 and local Stage 2 in `findings.md` supersede the broad
support conclusions below where contradicted. Automated Evidence 1 is
contradicted for public retry, revision binding and complete validation;
concurrent writer safety is unsupported by the existing implementation.
Automated Evidence 2 supports in-process assembly only; complete transport is
inconclusive and provenance/canonical consistency are contradicted. Automated
Evidence 4 is contradicted for incomplete input rejection and gated sequence
display. Automated Evidence 3's committed-blob observation remains narrower
than proof of the whole checkpoint procedure. Automated Evidence 5 is retained
as historical affected-suite evidence, not independently rerun or acceptance.

Local commands: `git status --short --branch`, `git log -2
--format='%H %P %s'`, `git worktree list --porcelain -z`, exact plan-path diff,
`node .openspec-kit/bin/openspec-preflight.mjs --change confirm-governed-frame`,
`openspec status --change confirm-governed-frame --json`, and `openspec
instructions apply --change confirm-governed-frame --json`. The bound worktree
was clean at `0828cc3`, parent `29ee889`; proposal/design/deltas are unchanged.
OpenSpec 1.8.0 reports healthy Doctor, the intended repo-local spec-driven
artifacts, and 21/21 checked tasks. These are applicability facts, not correctness.

An exploratory real `./osgk governance.confirm-frame retrieve` returned the
existing session candidate at revision 3. The tool output was truncated with
the caller's 1000-token output budget. This does not establish an inherent
Paseo limit, and does not prove complete model-context delivery. No permission
or sandbox setting was changed. The beginning-of-response rendered header
was not placed in this Review response; that is a failed invocation/placement
observation, not owner acceptance or evidence of automatic enforcement.

The Stage 2 record and handoff were rewritten for the owner and correcting
agent: the initial finding inventory was simplified into mechanism, exact
remedy and affected proof per finding. Stable labels, hashes, source limits,
authority, deferred acceptance and return routes were retained for precision.
Source-preservation rationale is in `findings.md`. No implementation tests or
concurrency experiment were run by this Review assessment.

## Automated Evidence 1: Structured contracts reject unsafe or stale input

**Result: supported within tested conditions.** `node --test
tests/agent-action-runtime.test.mjs` covers every versioned contract, unknown
and absent relationships, candidate and admitted actions, one authority
sequence owner, unsafe action configuration, stale revisions, wrong-session
inspection, malformed state, unsafe permissions, exact retry, and prior-record
preservation. This establishes mechanical behavior only, not semantic authority
or host message freshness.

## Automated Evidence 2: YAML drives bounded canonical context assembly

**Result: supported within tested conditions.** Focused tests load the YAML,
select only admitted facts, resolve the exact complete canonical Governance
source, and reject unknown or unsafe configuration. The replacement
`plan-review.preflight` consumer returned six structural facts under
`osgk-fact-consumer-result/v1` with `semanticAuthority: false`. This proves
complete transport into the supported agent context, not arbitrary model use.

## Automated Evidence 3: Governed commits contain their confirmed frame

**Result: supported within tested conditions.** A bounded temporary Git case
commits the root snapshot, compares its exact `HEAD` blob, preserves HEAD after
a failed commit, and demonstrates that an ordinary successor can inherit the
file without authenticating a governed event. The delivery checkpoint repeats
the real blob verification.

## Automated Evidence 4: Header and footer rendering preserve semantic boundaries

**Result: supported within tested conditions.** Identical resulting frames with
explicit `inherited` and `requalified` results produce different headers.
Footer rendering uses fresh branch and HEAD observations plus an agent-supplied
disposition and rejects authority/status contradiction. Rendering alone does
not prove visible client placement.

## Automated Evidence 5: Packaging and existing workflows remain compatible

**Result: supported within affected conditions.** `./osgk-test` passed all 19
fast tests. Focused agent-action, shared-catalog, updater, and release-bundle
groups passed after migrating launcher expectations. The distribution root
includes the new payload, and installer/updater tests establish projection
without creating session state, hooks, or global harness configuration. The old
fixed v1 qualification report, manifest, generator, projections, policy, and
tests were deliberately removed; Plan Review retains a named read-only fact
consumer rather than wire compatibility.

## Execution Observation 1: Supported temporary runtime and visible path

**Result: supported within this Codex-through-Paseo launch.** The launch exposes
`CODEX_THREAD_ID`, `PASEO_AGENT_ID`, and `XDG_RUNTIME_DIR`. Initial retrieval
reported missing state and reconstruction. Submission created revision 1;
retrieval returned a same-session candidate; explicit unchanged confirmation
created revision 2. Runtime directories were mode `0700` and the record `0600`,
owned by the current user. No raw prompt or transcript was stored and no
sandbox or permission setting changed.

The requalified header was rendered and placed in an actual assistant
commentary response. This supports visible placement for that response surface
in the current Paseo client. Automatic host invocation, newest-message
detection, compaction, fork recovery, and other harnesses remain inconclusive.
Non-authorizing owner feedback without a tracked write, owner perception of the
inherited header, and usability burden remain Human Acceptance observations.

## Evidence reuse and limitations

The fast suite was rerun because the managed kernel, documentation links,
roadmap pointer, and launcher changed. Updater and release groups were rerun for
dispatch and payload risk. Unaffected archive, Pi, evaluation-harness, and broad
OpenSpec transaction groups were not rerun because no behavior they own changed.

The Kit README, runtime guide, qualification migration, OpenSpec integration,
installation guidance, documentation map, testing guide, Governance, managed
kernel, affected skills, and checkpoint procedure received a same-context
rewrite for their owner or maintainer reader. Commands, paths, authority
boundaries, limitations, direct-entry fallback, and reconsideration route were
retained; no unresolved protected-meaning ambiguity was introduced.

Independent Change Review and both Human Acceptance items remain pending.
