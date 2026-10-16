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
