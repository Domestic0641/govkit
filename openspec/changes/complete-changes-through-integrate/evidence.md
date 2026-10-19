# Execution evidence

## Automated Evidence 1: Spec-combination proof

Task 1.1: implemented the second disposable pinned archive onto T specs and
normalized-byte SHA-256 comparison for delta-touched spec paths. The smallest
complete implementation reuses the existing runtime, archive and quarantine;
no new command or persistent state was added. The three new cases in
`tests/openspec-archive-rehearsal.test.mjs` pass with
`node --test --test-name-pattern="spec combination:" tests/openspec-archive-rehearsal.test.mjs`
(3/3). Different requirements pass; same-requirement edits report a judgment
conflict; a clean textual merge with stale requirement content reports
`spec-combination-mismatch`, path and unequal digests. Each asserts repository
bytes, refs, index and objects unchanged. Existing rehearsal suite before adding
the cases: 34/34 passed, unmodified. These synthetic results support only the
fixture conditions, not agent judgment or live completion.

Task 1.2: the same three cases run against the unchanged HEAD helper: two
fail (missing successful comparison field and missing mismatch status), while
the pre-existing conflict behavior passes. Restored the implementation after
the comparison. No existing test was edited. This confirms sensitivity to the
new contract rather than merely reasserting old conflict behavior.

## Automated Evidence 2: Completion lineage through integration

Task 2.1: `node --test --test-name-pattern="completion lineage:"
tests/default-branch-integration.test.mjs`: 3/3 pass. The exact D2 shell
command computes the archive-created-and-deleted path union. Correct scope
publishes M with parents T/C and removes the released branch; net-only scope
stops before push; conflicting T stops with a recoverable worktree and
unchanged remote default. Real Git uses a disposable bare remote; only external
policy and workspace inventory are replaced. Initial cleanup assertion exposed
missing fixture release authority; supplied existing exact release evidence
and empty fixture workspace inventory, without changing production behavior.
The command accepts D2 unchanged. No live GitHub claim follows from this test.

## Procedure delivery and rewrite reconciliation

Task 2.2: Completion steps 10–13 retain effect checks, packet and roadmap
checks, policy stops, bounded mechanical reconciliation and recovery. Publishing
now uses the unchanged shared command with B/C/T and the path union; local-only
merge and cleanup remain. The path command matches the tested command (the
skill captures its output in `paths`). Structured result handling includes
verified publication, partial cleanup, moved-default retry limit and recoverable
worktree release. Post-archive overlapping spec movement gives a judged stop.

Same-context rewrite targets: step 11's new spec-change stop, step 12 route and
command sequence, step 13 result reporting; reader: completing agent. Rewrote
route selection before arguments and result handling, separating local and
publishing effects. Retained exact commands, identifiers and existing safeguards
for precision. The rewritten text is the delivered skill; no protected meaning
was changed beyond D1/D2/D4. No unresolved target.

Task 3.1: step 5 explicitly routes mismatch and unavailable comparison to judged
stops. The judged-stop section lists D3's three choices, preserves exact owner
grants for non-serious resolutions, and routes accepted-meaning changes to
Execute/Update/Review. Inspection against D3 found no omitted condition.
Same-context rewrite: targeted step 5's comparison explanation and judged-stop
item 3 for completing agent and decision owner. Replaced an open-ended menu
with the numbered fixed choices and placed their permission limits immediately
afterward; retained exact choice labels and seriousness meaning. Reconciled both
targets; no unresolved meaning. Help prose was shortened around the extra archive
while retaining statuses and CLI identifiers. Evidence entries are concise actual
observations; commands, counts and historical results retained unchanged.

Task 4.1: Operations' shared integration introduction now names Completion's
publishing route and preserved A/C/T/archive/reconciliation ownership, with the
local-only exception. `.openspec-kit/docs/` search found no text forbidding
Completion's use of integration; no change needed there. Existing project test
group guidance still describes these same archive/runtime/Git risks and
apparatus; no inventory or tier change is needed. Same-context rewrite target:
Operations integration introduction, for workflow agents. Replaced the obsolete
exception with the publishing/local split; retained command identifiers and
ownership boundaries. Comparison with D1/D2 found no unresolved meaning.

## Automated Evidence 3: Existing behavior unchanged

Task 4.2: full `node --test tests/*.test.mjs`: 415 tests, 413 passed,
0 failed, 2 platform skips (145 seconds). Initial run could not import the
project Pi dependency. Prepared the documented local declared dependencies with
`npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund`
(128 cached packages, no network, scripts or lockfile); full rerun passed.
Existing tests were not modified. `openspec validate
complete-changes-through-integrate --strict --json`,
`node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`, and
`git diff --check` pass. This covers the existing mechanical conflict,
roadmap fallback, divergence, setup, checkout preservation, moved-default,
already-integrated and cleanup fixtures; it does not prove skipped platforms.

## Automated Evidence 4: Consistency

Five successive runs of `node --test --test-name-pattern="spec combination:|completion lineage:"
tests/openspec-archive-rehearsal.test.mjs tests/default-branch-integration.test.mjs`
each pass 6/6. Each run asserts the same statuses, paths, digest relations and
T/C parents. No flake observed within these five runs; not a general reliability
estimate. Logs were temporary local diagnostics, not a new durable apparatus.

## Live Evidence 1: Real-repository rehearsal

Task 4.3: disposable `git clone --no-hardlinks --branch main <this-repository>
<temporary-directory>` at real main `1f19e8915365af5de44aaa5270e8b1d4aee59fed`.
No fetch beyond the local clone and no push. Created scratch
`completion-live-proof`, with a MODIFIED delta for the real “Guarded completion
qualification” requirement. Local main changed the same sentence for the overlap
case, and a different requirement (“Ordered specification and change archive”)
for the independent case. Invoked exported `rehearse(clone,
"completion-live-proof", "main")` using the delivered helper and real pinned
runtime, three times per case. Overlap: 3/3 `merge-conflict`, judgment class,
`mechanical: false`, naming `openspec/specs/change-completion/spec.md`.
Independent: 3/3 `passed`, `specCombination.status: passed`, matching digests.
Clone removed in `finally`, including after an initial scratch delta had a
surplus EOF blank line; removed that fixture-only blank line before the six
reported runs. No source or production behavior changed for the fixture fix.

Judged-stop report for the overlapping real-spec edits: both replace the same
accepted requirement sentence differently, so choosing either could affect
protected meaning. No resolution was applied. Fixed choices, verbatim:

1. **Keep the default branch's version** for the named paths.
2. **Keep the change's version** for the named paths.
3. **Route to Change Execute**, then Update and Review as required.

Recommendation: choice 3, because the competing requirement text changes
accepted meaning. Choices 1/2 require an exact owner grant and a finding that
accepted meaning is unaffected. This report is an execution observation, not
Human Acceptance or independent review. The six runs support consistency only
for these local real-spec conditions; real publication remains Live Evidence 2.

## Live Evidence 2: This change's own completion — pending

Task 4.4 prepares the observation only. Run during Change Complete after
independent review, Human Acceptance 1 and exact completion authority, under
balanced policy. Freeze A/C/B/T through the existing Completion guards first.
Use:

```sh
node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change complete-changes-through-integrate --target-ref "$T" --json
# Append the exact qualified --roadmap-file only when a Status edit is prepared.
# Compute paths with the exact step-12 shell command in the delivered skill.
./osgk integrate --branch change/complete-changes-through-integrate --tip "$C" --base "$B" --expected-default "$T" --path <each-exact-approved-path> --json
# Add release-file/operation-id only with qualified shared release evidence.
git show -s --format=%P "$M"
git ls-remote origin refs/heads/main refs/heads/change/complete-changes-through-integrate
```

Expected: spec-combination passes; command reports verified integration with
parents T/C and verified remote main M. Record A/C/T/M, exact expanded command,
result and branch removal or retention reason. Reconcile moved main only if it
actually moved; otherwise that path remains synthetic-only. A stop is recorded
honestly through the judged-stop route. No real GitHub publication occurred in
Execute. Do not create a post-merge evidence successor merely to record the
result; preserve the command/result in Completion's return as the skill requires.

## Frozen Execute scope packet

Completed tasks: 1.1, 1.2, 2.1, 2.2, 3.1, 4.1–4.4. Delivery paths:
`.openspec-kit/bin/openspec-archive-rehearsal.mjs`,
`tests/openspec-archive-rehearsal.test.mjs`,
`tests/default-branch-integration.test.mjs`,
`.agents/skills/osgk-change-complete/SKILL.md`,
`.openspec-kit/standards/operations-and-handoffs.md`, and this change's
`tasks.md`/`evidence.md`. Direct effects: independent combined-spec comparison,
three spec cases and three completion-lineage cases, publishing/local procedure
split, fixed choices, and evidence records. No accepted-spec, roadmap, generated
skill, integrate implementation, archive, acceptance or publication mutation.
Reviewed plan remains unchanged. Preserved proof: existing tests pass unmodified;
new claims are limited to the named fixtures and local clone observations.
Outstanding: independent Change Review, Human Acceptance 1 and completion-time
Live Evidence 2. No Execute task remains blocked. The retained second archive is
required by D4; retained path union is required by command history checks; no
additional framework or coordination was introduced.

Final writing reconciliation: evidence sections and completion-time instructions
were rewritten around observed results, commands and limitations, for reviewer
and owner. Retained evidence labels, counts, paths, grants and pending states;
removed attempt narration not needed to explain results. All delivered writing
targets are reconciled; no unresolved protected-meaning ambiguity identified.

## Review correction evidence

Review Findings 1 and 3 corrected under the existing execution grant; Finding 2
rejected with direct source reasoning in `findings.md`. Bash pipefail plus explicit
producer-command checks now expose failure; a real merge whose neither parent is
contained in T returns nonzero. The initial negative check also showed that
pipefail alone does not catch errors hidden inside command substitutions, so
those commands now check their statuses explicitly. No scope semantics changed.
Comparison archive failures retain existing statuses and attach
`specCombination: {status, phase: "comparison-archive"}`; a renamed target
requirement proves this failure path. No existing test was changed except the
new path-command fixture introduced in this delivery.

Affected complete suites: `node --test tests/openspec-archive-rehearsal.test.mjs
tests/default-branch-integration.test.mjs`: 47/47 pass. Five further focused runs
with pattern `spec combination:|completion lineage:|completion path union`:
each 8/8 pass. Strict OpenSpec validation, generator check and diff check pass.
Earlier full-suite 413-pass/2-skip result remains applicable outside the two
changed groups; these groups were rerun in full. Live clone observations remain
valid because comparison success semantics did not change. Real publication
and Human Acceptance remain pending.

Correction rewrite reconciliation: skill shell instructions now name Bash and
explain failure propagation; exact identifiers/command semantics retained. Help
text identifies the comparison phase marker without inventing a new status.
Findings and evidence were rewritten to separate accepted defects, rejected
claims, actual correction results and limitations. All targets reconciled with
the reviewed D1–D4; no protected-plan change or unresolved target.

Checkpoint action: preserve reviewed delivery 0823a9d4; one linked Execute
correction successor includes the exact Review-owned findings above and this
evidence, plus the four corrected delivery/test paths. Prefix/message remains
`execute: deliver complete-changes-through-integrate`. No unrelated dirt.

## Final review reference

Authoritative Change Review result and Human Acceptance status are in
`findings.md`, round 2, for delivery 40b4a410. Final rehearsal command:
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
complete-changes-through-integrate --target-ref main --json`: `passed`,
`specCombination.status: passed`; strict synchronized specs valid. This is an
independent archive-applicability check, not the real archive.

Final same-context rewrite targets: round-2 review and owner acceptance request.
Rewrote the assessment around resolved defects, preserved evidence and the exact
owner decision. Preserved task counts, tested limitations, pending live evidence,
acceptance label and completion authority boundary. No unresolved writing target.
