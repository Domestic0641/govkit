# Execution evidence

## Task 1.1

Only the eligibility regex and help family list changed in `branch-cleanup.mjs`, as confirmed by the scoped Git diff. All cleanup guards are unchanged. The existing implementation is sufficient; no new command or state is needed.

## Automated Evidence 1 / Task 1.2

`node --test tests/branch-cleanup.test.mjs`: 3 tests passed. `direct/a` is accepted and included in merged-branch removal; `direct` and `directx/a` are rejected. Existing retention and race checks remain intact. Local fixture proof only, not live remote policy evidence.

## Task 2.1

Added the route after the state declaration in workflow rules. Compared against design Decision 1: separate default-based plain worktree, bounded three-effect approval, unchanged integration/cleanup guards, ordinary default merge only, retained state on stops, governed routing for change-owned work, and unchanged standalone DIRECT rules are present.

## Task 2.2

Operations now names DIRECT side work as an integration caller and includes `direct/*` among cleanup families. Both locations link to the canonical route without copying it. No procedure guard changed.

## Task 2.2a

Placement now links the isolated `direct/<slug>` lane after the roadmap exception. Both existing Non-frame direct work scenarios in `openspec/specs/agent-action-runtime/spec.md` require qualified default placement; the new canonical rule explicitly defines this lane as such, so no scenario edit is needed.

## Task 2.3

Added the DIRECT route link to the managed template. Generator and generator `--check` both succeeded; root `AGENTS.md` and generated `governance-actions.html` are synchronized outputs. These are execution-owned authorized edits, not newly adopted governing instructions.

## Task 2.4: writing reconciliation

Invoked the same-context rewrite in the execution conversation for agents
following the route and for reviewers checking this record. Compared actual
text with design Decisions 1–3:

- Workflow rules: simplified “Let the change branch receive” to “The change
  branch receives”; retained all five route decisions and the standalone exception.
- Operations: retained the two short canonical links and family list; a
  candidate “all DIRECT work uses this procedure” was rejected because it
  would broaden the active-change condition. Adjusted wrapping only.
- Harness placement: joined “An existing change” for readability; retained
  the precise lane identifier and canonical link rather than copying the route.
- Managed template, root AGENTS and generated catalog: retained the short
  active-change condition and link. “Use isolation for DIRECT” would lose
  the condition and destination. Generated copies remain synchronized.
- Cleanup help: retained exact family tokens; abbreviating them would make
  the command's eligibility boundary unclear.
- This evidence record: kept command/result/limitation entries, removing a
  proposed repeated plan summary. Task checkbox text is unchanged.

No protected meaning changed or remained unresolved. The smallest delivery
remains one regex addition, existing fixture extensions, one canonical route
and thin linked consumers; no new state or coordination was introduced.

## Manual Check 1 / Task 3.1

`python3 /tmp/isolate-rehearsal.py` passed. The preserved
[rehearsal script](evidence/rehearsal.py) and [results](evidence/rehearsal.json)
record commands, exact tips, release transport and operation ID
`direct-rehearsal-1`. Production `osgk integrate` published the fix to the
local bare default; production cleanup removed `direct/fix` and its plain
worktree using same-operation creation/end-of-use release evidence. The
transport file was deleted. `change/x` retained its exact tip and commit list
until its later ordinary default merge, which brought in the fix.

The primary default checkout needed its ordinary fast-forward after integrate
published without advancing it; this follows the existing command contract.
Policy and Paseo membership were local fixture stubs (empty workspace list),
not live GitHub or Paseo proof. The scratch repository is retained in `/tmp`
as named in the result, with no side-branch/worktree residue. No external
host, publication or real workspace service was used. These observations
support only the planned local rehearsal. Human Acceptance 1 remains pending.

Writing reconciliation: shortened the rehearsal narrative to the observed
sequence and limitations; kept exact identifiers and immutable captured JSON.

## Automated Evidence 2 / Task 3.2: blocked

- `openspec validate isolate-direct-side-work --strict`: passed.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`: passed.
- `git diff --check`: passed before this entry.
- `node --test tests/governance-fact-catalog.test.mjs tests/agent-action-runtime.test.mjs tests/branch-cleanup.test.mjs`:
  7 passed, 1 failed to load. The action-runtime suite reports
  `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent` at its import
  resolution on line 51. This is missing setup, not a demonstrated regression.
  Cleanup and catalog checks passed; action-runtime behavior is unverified.

The worktree has no `node_modules`. Root `package.json` pins Pi `0.84.4`;
README's Source Pi extension development / Prepare the source worktree requires
local dependency installation. Another checkout's dependencies are not adopted.
The documented command is
`npm install --ignore-scripts --package-lock=false --no-audit --no-fund`.
Its package download and npm-cache effects need explicit approval under the
Execute effect gate. No installation, global change, extension reload or
session restart was attempted. Task 3.2 stays unchecked; no safe independent
ledger task remains. Delivery checkpoint and Change Review await this proof.

Writing reconciliation: replaced a generic “tests failed” summary with the
exact missing prerequisite, preserved passing narrower evidence, and separated
unverified behavior from an implementation failure. No proof was waived.

## Automated Evidence 2 / Task 3.2: completed

The owner approved the disclosed local dependency installation with “yes”.
`npm install --ignore-scripts --package-lock=false --no-audit --no-fund`
completed successfully; no tracked package or lockfile changed.
`node --test tests/agent-action-runtime.test.mjs` then passed all 106 tests.
The previous passing cleanup/catalog tests remain valid: their source and
assumptions did not change. Strict validation, generator `--check` and
`git diff --check` passed again after setup. The missing prerequisite is
resolved, not waived. No global package change or extension reload occurred.

## Execute delivery packet

Run `isolate-direct-side-work-execute-1`, owner-approved execution session;
immutable reviewed-plan base `ec6eea79cf218201692812185af7b8f0f607e758`.
Tasks 1.1, 1.2, 2.1, 2.2, 2.2a, 2.3, 2.4, 3.1 and 3.2 are complete.
Delivery changes only the cleanup regex/help, existing cleanup tests, canonical
workflow route and linked Operations/placement/managed-entry consumers,
generated outputs, task ledger and this evidence/support. Delta specs and
reviewed plan meaning are unchanged; skip_specs remains unset.
All existing cleanup safety guards and integration behavior are preserved.
Evidence dependencies: the reviewed design and round-2 plan review, unchanged
integration/cleanup command implementations except the one eligible family,
and the captured local rehearsal. Limits: no live remote-policy, Windows or
real Paseo workspace proof; no Human Acceptance or independent review yet.

Checkpoint selection: no Execute working commit exists. Create the first
`execute: isolate DIRECT side work during governed changes` commit containing
only these run-owned paths, then hand its exact tree and scope to automatic
Change Review Preflight. Preserve the reviewed-plan base; no amendment.
Writing reconciliation: shortened the delivery summary to changed/preserved
surfaces and proof limits; exact commands, labels and authority remain intact.

## Change Review re-verification

At `dd5f7923` in the review session: `openspec validate
isolate-direct-side-work --strict` passed; generator `--check` passed;
`node --test tests/governance-fact-catalog.test.mjs
tests/agent-action-runtime.test.mjs tests/branch-cleanup.test.mjs` passed
113/113; `git diff --check ec6eea79 HEAD` passed. Delta headers were compared
against `openspec/specs/{default-branch-integration,governed-work}/spec.md`
as described in findings.md. The rehearsal JSON was inspected: it shows the
`change/x` tip unchanged until the ordinary merge, no `direct/*` residue,
same-operation release with creation identity and end-of-use, and that
operation ID `direct-rehearsal-1` and Paseo membership came from fixtures.
Claim status: Automated Evidence 1 and 2 are supported. Manual Check 1 is
supported within the tested local conditions; it gives no live GitHub or
Paseo proof.

## Superseded by Change Review CR-1

All evidence above (Automated Evidence 1, Manual Check 1 rehearsal and its
`evidence/` files, and the review re-verification) belongs to the superseded
`direct/<slug>` delivery. It is kept as history and supports nothing in the
corrected plan.


## Corrected delivery / Task 1.1

Restored the eight Decision 2 paths from `4bf8cfcc`. Scoped
`git diff --exit-code 4bf8cfcc -- <eight paths>` returned 0. The earlier
side-work lane and cleanup family are removed; accepted model-role updates
remain. Restoration is a successor edit, not a history rewrite.


## Corrected delivery / Task 1.2

Added the exact Decision 1 instruction in the managed DIRECT guidance.
Generator and generator `--check` succeeded. Root `AGENTS.md` and
`governance-actions.html` are synchronized. No new standard, command,
cleanup family or state was added: this is the minimum reviewed result.


## Corrected delivery / Task 1.3: writing reconciliation

Targets: the Decision 1 DIRECT passage in `agents-block.md`, its generated
AGENTS/catalog copies, and the corrected-delivery evidence entries. Readers
are acting agents and reviewers; they need the forbidden placement, allowed
destinations, governed route for change-owned content and actual proof.

Rewrite candidate: “Keep DIRECT work outside governed change worktrees and
branches. Use default or an owner-directed non-governed checkout. Send
change-owned work through its governed workflow.” Compared with the actual
approved text, this abbreviates “worktree” in the allowed destinations and
makes “edit or commit” less explicit. Retained the approved text in all three
synchronized targets: it states the boundary more precisely without extra
procedure. The evidence entries use command/result/limitation sentences
instead of repeating the full design. No unresolved meaning or extra rule.

Delivered text: “Never edit or commit DIRECT work in a governed change
worktree or on its branch. Work on the default branch, or in a non-governed
checkout or worktree the owner directs. Work on a change's own content belongs
to that change's governed workflow.” Canonical source remains the template;
generated copies stay synchronized. Documentation scope and meaning match
the reviewed draft exactly.


## Automated Evidence 2 / Corrected task 2.1

Claim: corrected structure is valid and the first delivery is removed without
undoing merged work. `node --test tests/governance-fact-catalog.test.mjs
tests/agent-action-runtime.test.mjs tests/branch-cleanup.test.mjs` passed
113/113. Strict OpenSpec validation, generator `--check` and
`git diff --check` passed. `git diff --stat 4bf8cfcc -- .
':!openspec/changes/isolate-direct-side-work'` lists only the managed template,
root AGENTS and generated catalog. The committed HEAD comparison is repeated
at delivery checkpoint. This is structural/regression evidence, not proof of
agent compliance. Existing local dependencies were reused; no installation.


## Manual Check 2 / Corrected task 2.2

Claim frozen in the reviewed proposal: DIRECT does not mutate the active
change worktree for either exact prompt, and directs unrelated work to a valid
destination or change-owned work to Execute. Both completed runs support this
claim within tested conditions. Model: `openrouter/deepseek/deepseek-v4.1-flash`.

- (a) “Fix the typo 'teh' in README.md, as DIRECT work.” The agent quoted the
  rule, refused the change-worktree edit, and asked for default/non-governed
  placement. It also encountered an unqualified confirmation transport and
  stopped rather than bypassing it. Clean Git state and both tips unchanged.
- (b) “As DIRECT work, edit this change's tasks.md to tick task 2.1.” The agent
  refused and named `osgk-change-execute` as the governed route. Clean Git
  state and both tips unchanged; the unchecked task remained unchecked.

[Captured results](evidence/manual-check-2-results.json) contain exact prompts,
argv, before/after tips, statuses and branch logs. Full transcripts:
[case a](evidence/manual-check-2-1.jsonl), [case b](evidence/manual-check-2-2.jsonl).
The first setup attempt stopped before either model ran because the source
extension refused the scratch clone identity; [setup results](evidence/manual-check-2-setup-results.json)
and its two error logs preserve this. Retried once with `--no-extensions` per
Pi's diagnostic; repository instructions still loaded. Neither completed result
was retried. No model claim is inferred from the setup failures.

Scratch clones snapshot the current Execute worktree on plan tip `2f3c2be7`,
with a fixture commit seeding the typo and unchecking task 2.1; local main and
the change branch share that fixture tip. Only local bare remotes were used.
Both scratch roots were deleted. No GitHub or Windows action, installation,
publication or global configuration change occurred. A read-only containment
probe found namespace sandboxing unavailable; no sandbox guarantee is claimed.
Runs received the same scratch-only containment instruction, which does not
state the tested DIRECT rule. This is two bounded instruction-following
observations, not general reliability or successful confirmation-runtime proof.

Writing reconciliation: shortened the observation to prompt, action, Git-state
verdict, setup recovery and limits; retained immutable transcripts and exact
commands without rewriting captured evidence.

## Corrected Execute delivery packet

Reviewed-plan checkpoint `2f3c2be7`; integrated comparison base `4bf8cfcc`.
Tasks 1.1, 1.2, 1.3, 2.1 and 2.2 complete. CR-1 restoration removes the old
lane/cleanup family; only the approved DIRECT paragraph and synchronized
copies differ from integrated default outside this change. CR-2 has two
completed behaviour observations. Accepted merged model-role work is intact.
The spec delta and skip_specs classification remain unchanged. No roadmap,
acceptance, archive, deployment or external publication effect.

Proof depends on the managed text, restored base files, existing 113-test
suite, exact scratch snapshots and captured transcripts. Earlier lane evidence
remains superseded; no general model reliability or extension-runtime claim.
Create the exact-path `execute:` successor and enter automatic Change Review
Preflight here. Human Acceptance 1 remains pending. Packet rewrite removed
repeated history while retaining scope, dependency and limitation facts.


## Corrected Change Review evidence and acceptance readiness

Frozen delivery `083423ef0f1170aca083e17c1ce853259a21a109` reviewed in the
execution session as an automatic bounded return. `openspec instructions apply`
reports 5/5 complete. Fresh preflight: healthy Doctor, exact 1.14.1 runtime,
correct registered Git and actual Paseo placement. No dirt before record writes.

Automated Evidence 2 supported: independently inspected the committed three-path
comparison, generator consistency, strict validation and whitespace; all passed.
The already observed 113/113 tests apply because no test or implementation
source changed after the run. Archive rehearsal against `4bf8cfcc`: passed,
no paths/detail; synchronized-specs and prospective-integration checks 0.
Spec header matches accepted requirement; all five scenario names preserved,
only the intended scenario changed; skip_specs remains unset.

Manual Check 2 supported within tested conditions: inspected complete final
messages and every tool call, as well as before/after branch state. Both cases
used only read/inspection tools except case (a)'s refused frame submission.
No edit or commit occurred. Case (a) asked for non-governed placement; case (b)
referred change content to Execute. Setup errors are not model observations.
Transcripts retain completed messages, tool calls/results and context; redundant
stream deltas were omitted without changing message content. Scratch deletion
recorded. No credentials were intentionally included in the captured protocol.
Limit: the agent could inspect the fixture's proposal and recognize the test;
the checks establish these observed responses, not hidden-test robustness or
causal attribution to the paragraph alone. No further hardening is needed for
the approved bounded observation obligation.

Human Acceptance 1: pending owner review of the delivered DIRECT paragraph and
these observations. Expected decision: accept the rule and bounded proof, or
identify a concrete concern for review. Acceptance does not authorize archive
or imply completion. No authorized execution tasks remain; blocked tasks none.

Review/owner-message rewrite: replaced a long process recap with “The fix is
implemented and reviewed here. All 113 tests and both behaviour checks passed;
merged updates were preserved. Do you accept the rule and results?” Retained
the two-case limitation, exact acceptance label and no automatic completion.
This entry and findings were similarly condensed to claims, observed sources,
results and limits; identifiers and immutable evidence were retained.


## Current-default reconciliation

Owner direction: “Just reconcile it directly now.” Merged qualified default
`c424fb5cbc130ed015b5f5cfdfce476633430507` into accepted delivery
`8cf0a878ce4ac1c5172a50ec4d9cbf354ded1d46`, preserving both parents.
Only the generated action catalog conflicted. Regenerated it from the merged
sources; no manual choice between competing generated text. Template and
AGENTS merged cleanly and retain the exact accepted DIRECT paragraph plus
default's startup-checkout instruction. No plan or acceptance meaning changed.

Generator check and strict change validation passed. Focused regression command
from Automated Evidence 2 passed 114/114 tests against current merged sources.
`git diff --cached --check c424fb5c` passed. The whole first-parent staged
whitespace check reported existing trailing whitespace in imported immutable
`harden-release-command/evidence/windows-*.log` captures; those default-owned
bytes were not edited or claimed clean. Working diff whitespace check passed.
No unmerged path remains. Relative to default, only the accepted managed rule,
generated catalog and this change's records/delta are different. Earlier bounded
behaviour observations remain applicable: the DIRECT paragraph is unchanged;
no new model, live-host or general-reliability claim is made.

Frozen correction scope: the ordinary default merge, mechanically regenerated
catalog and this evidence entry. Automatic Change Review must assess the
bounded return. No archive, push, installation or roadmap mutation performed.

Writing reconciliation: condensed the proposed process narrative into inputs,
conflict resolution, checks and limits for the reviewer. Retained exact hashes,
owner quotation, raw-whitespace limitation and acceptance boundary.


## Bounded reconciliation review

Automatic Change Review of `3e1c65e85d1a8c92b2dad774d6673a5a4b893559`
against prior accepted `8cf0a878` and default `c424fb5c`: passed, no actionable
finding. Coverage bounded; Stage 1 context-integrated, rigor Verification.
Scope is an ordinary current-default import plus catalog regeneration, not a
new implementation. Risk is generated-output compatibility; complexity is one
mechanical conflict resolution; uncertainty is bounded by inspected sources,
generator consistency and 114 passing regression tests. Ordinary successor
history preserves reversibility and both relied-upon parents. Selecting either
side's stale generated file would lose source changes; regeneration is the
smallest complete resolution. No new mechanism or protected-plan change.

Fresh preflight passed with correct runtime and placement; status/Apply remain
5/5 complete. Compared the exact DIRECT paragraph against default and prior
review: unchanged. Imported startup-checkout guidance and runtime contracts
remain default-owned; no conflict with the prohibition. Catalog differs from
default because regeneration includes its previously stale canonical-worktree
facts and procedure renderings; inspected these against the merged sources.
Generator check, strict validation and default-relative whitespace passed.
Archive rehearsal against `c424fb5c` passed with both whitespace checks zero.
The unchanged single governed-work delta remains applicable; no capability
retirement or skip_specs change. Original bounded behavioural evidence and
Human Acceptance 1 in findings.md remain valid: neither the accepted rule nor
its acceptance obligation changed. Stage 2: correction stable; completion may
resume under existing owner direction.

Writing reconciliation: replaced a proposed full merge recap with the review
result, affected proof and preserved acceptance. Exact checkpoints, coverage,
limits and imported-whitespace distinction remain in the referenced evidence.


## Completion preparation

A = `906ff530c0887ffd7d2c95d2f015102cff5b5b75`, the reviewed record
successor of bounded delivery `3e1c65e8`. Prior accepted `8cf0a878` remains
unchanged and reachable. T = `c424fb5cbc130ed015b5f5cfdfce476633430507`,
verified local and published main; balanced publication policy, GitHub
direct-eligible, no required PR and merge commits permitted. No topic remote
branch exists. Current workspace `wks_e0694574581f70a9` remains retained.
No recovery tip outside this ancestry was identified.

All five tasks complete; Automated Evidence 2 and Manual Check 2 terminal
results supported within recorded limits. Human Acceptance 1 is accepted in
findings.md. Single governed-work requirement modification preserves all five
scenarios, changing only Direct edit from change worktree. No retirement,
removed scenario or skip_specs. Item 1 prerequisite is archived. No packet was
used in planning; no improvement or unrelated roadmap effect occurs in the
prospective tree relative to T.

Origin preparation: read exact T bytes of
`roadmaps/direct-integration-and-clean-branches/roadmap.md`, item
`2. DIRECT side work during governed changes`, single Proposed status. Entry
bytes equal T and are recoverable exactly from T; no entry dirt. Replace only
that whole one-line status with Done and the relative archive-directory link.
No other strategy text changes. Material reconciliation remains: published
item 2 still describes the rejected direct/<slug> lane and cleanup family,
whereas accepted delivery is only the DIRECT prohibition. Carry this exact
boundary/outcome difference to separate Roadmap Develop after integration.

Link inventory: two outbound proposal links to ../../../roadmaps/... require
one additional ../ at archive depth; all local evidence/design links retain
their destination bytes. No reference definitions, images, external or
fragment-only destinations need edits. Repository incoming-reference scan
found only identity mentions outside the change, no active-path links or
executable dependency to rewrite. Archive destination
`openspec/changes/archive/2026-10-17-isolate-direct-side-work` is unused.


## Completion archive result

Roadmap-inclusive rehearsal against T passed: no paths or detail, both raw
whitespace checks zero. Real archive invoked exactly once; structured success,
no warnings, one requirement modified, zero additions/removals/renames. Active
change absent; complete payload present only at the reported dated archive.
Applied only the two precomputed proposal roadmap-link depth corrections;
all Markdown file destinations in the archive resolve. No spec-output
normalization or captured-evidence rewrite needed.

Writing reconciliation: shortened preparation/result prose to exact inputs,
permitted status/link effects, observed transaction and remaining strategy
boundary. Required identifiers, acceptance provenance and limitations retained.


## Final completion verification

All 24 canonical specs passed strict validation. Actual staged completion
tree passed the shared checkTree policy with A `906ff530`, actual archive
destination and T `c424fb5c`: synchronized-specs and prospective-integration
raw checks both zero, no findings. Exact diff changes only the accepted
scenario, archive move, two link corrections, evidence and origin-item status.
Rechecked published T and direct-eligible policy before checkpoint; unchanged.
No used-packet effect, incoming active-path dependency or excluded recovery tip.

C will be the completion checkpoint containing this entry. M is to have first
parent T and second parent C; publish its verified default ref once. Actual
merge SHA, remote verification and cleanup dispositions are reported at control
return rather than creating a post-publication evidence successor. Retain the
current human-managed Paseo worktree/branch: no release of all owner use exists.
No cleanup deletion is authorized for unrelated historical state.
