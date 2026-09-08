# Execution Evidence

## Execution baseline and overlap

- **Target:** `make-external-advisory-handoffs-remotely-accessible`.
- **Plan checkpoint:** `d405c630d43435d00fd5fca03e38cba08f474b52`.
- **OpenSpec admission:** OpenSpec `1.8.0`; compatibility preflight passed with
  healthy Doctor status, complete schema artifacts, and no context ambiguity.
- **Dependency:** `replace-writing-evaluation-with-same-context-rewrite` has a
  stable Plan Review result at `5848a104e9f8a7e5e22de93a1fe8c81d20d9ddaa` and
  a committed execution checkpoint at
  `2e851ccd15bbb2aacbd505d325d2ce65291d38ab`. Its separate `main` worktree
  has no uncommitted source edits; only an unrelated generated archive and
  untracked local dependencies remain dirty. Those paths were not read into
  this delivery or staged into its checkpoint.
- **Scope boundary:** This run changes only the approved Operations,
  Governance, owner-guidance, five eligible-skill, root managed-block, focused
  test, evidence, task, and release-bundle surfaces. No prompt, remote ref,
  accepted specification, roadmap, or unrelated archive dirt is included.

## Checkpoint overlap recheck

- **Observed state:** The selected advisory worktree has its first execute
  working checkpoint at `b795ef26e4e3a09bad061f0ecf63c24432668bf5` with only
  this change's scoped edits. The dependent
  worktree's source changes are captured in its committed execution
  checkpoint `2e851ccd15bbb2aacbd505d325d2ce65291d38ab`.
- **Boundary:** The two changes share several protected source paths in their
  committed histories, so this delivery remains based on the trusted plan
  checkpoint `d405c630d43435d00fd5fca03e38cba08f474b52` and does not absorb the
  dependent commit. The current dirty paths in `main` are only the unrelated
  `dist/osgk-release.tar.gz` and untracked `node_modules/`; neither is in the
  selected source scope before the release-bundle task.
- **Result:** The dependency is sequenced at a committed checkpoint and the
  selected worktree has a separable, exact staging boundary. Task 3.5 is
  complete. No remote effect has been attempted.

## Documentation evaluation

The revised Operations procedure was read as the canonical owner, followed
through Governance, the managed root block, Getting Started, and each of the
five eligible skills. The result presents direction classification before
packet handling, places the six publication checks before handoff composition,
keeps inbound continuation separate, and names the exact failure stops. The
consumers retain only their local role and a reference to Operations; they do
not copy the publication procedure. Existing documentation and link checks
provide the proportional structural proof. No independent reader is inferred
from this same-context evaluation.

## Automated Evidence 1: outbound checkpoint publication contract

- **Command:** `node --test tests/external-governed-work.test.mjs`.
- **Observed result:** 7 tests passed, 0 failed.
- **Covered behavior:** The focused assertions require explicit outbound and
  inbound classification, one qualified owner Direction, no automatic retry,
  committed-only publication, `git merge-base --is-ancestor`, ordinary
  non-force `git push`, independent `git ls-remote` verification, and no
  handoff after an unsafe or unverifiable result.
- **Git fixture:** A temporary source repository and bare remote exercised one
  remote with matching fetch/push URLs, unpublished reachability inspection,
  exact branch push, exact-ref verification, a local inspector clone, a
  divergent remote update, failed non-fast-forward push, and mismatched local
  versus remote checkpoint identities.
- **Limitation:** The fixture uses local filesystem remotes. It cannot prove
  credentials, hosting-provider policy, network behavior, or a third party's
  independent access.

## Automated Evidence 2: direction and authority boundaries

- **Command:** `node --test tests/external-governed-work.test.mjs`.
- **Observed result:** The same 7-test run passed the conditional direction,
  five eligible consumer, read-only external role, prompt-as-transport, and
  excluded-effect assertions.
- **Result:** Clear routes remain confirmation-free; ambiguous wording requires
  outbound-versus-inbound direction; the workflow consumes owner publication
  authority and does not create external-agent, lifecycle, mutation,
  acceptance, force-push, merge, pull-request, release, or prompt-publication
  authority.

## Automated Evidence 3: guidance and release consistency

- **Commands:**
  `node --test tests/external-governed-work.test.mjs
  tests/documentation-consumer-references.test.mjs
  tests/simple-communication-ownership.test.mjs
  tests/distribution-boundary.test.mjs tests/osgk-release-bundle.test.mjs`,
  `openspec validate make-external-advisory-handoffs-remotely-accessible
  --type change --strict --json`, and `git diff --check`.
- **Observed results:** 24 tests passed, 0 failed; strict OpenSpec validation
  returned `valid: true` with no issues; diff checking passed.
- **Canonical bundle:**
  `node scripts/osgk-release-bundle.mjs v1.10.1 dist/osgk-release.tar.gz`
  passed from clean managed source checkpoint
  `b795ef26e4e3a09bad061f0ecf63c24432668bf5` and produced
  `bundleSha256=dd9a98c9e6e115c199588e2bc1877b5dbd11bda26d372d048302c533288776c6`,
  `manifestSha256=9e9faf93d4056d974da13a9aa787c70ea38d36647a44ae3ac5fa88ae04cd8604`,
  with 31 compatibility manifests. The archive is a package dependency on
  that immutable source checkpoint; it will be preserved with the final
  evidence successor rather than rebuilt from a changed source identity.
- **Result:** Revised guidance, ownership, distribution, release-bundle, and
  strict validation checks are complete. The local bundle uses only committed
  managed source and did not incorporate the unrelated `main` archive dirt.

## Primary real-use workflow and Human Acceptance 1

- **Prepared local workflow:** The fixture performs the safe publication and
  exact-checkpoint inspection that an explicit outbound request requires. The
  contract assertions cover the separate ambiguous-direction stop.
- **Human Acceptance 1:** Pending after independent Change Review. The owner
  must observe one real outbound handoff against an authorized remote, confirm
  that the external agent can inspect the exact published checkpoint, and
  confirm that an intentionally unclear request asks for direction. No owner
  acceptance or external credential result is inferred here.

## Limitations

No external remote push, hosted credential check, external-agent session, or
owner acceptance was performed during Execute. The local Git fixture proves
the representative Git mechanics and fail-closed conditions only; Change
Review must independently assess the delivered guidance and present Human
Acceptance 1.

## Change Review evidence

### External Stage 1 composition

- **Source:** Owner-supplied External Governed Work Packet for Change Review
  Stage 1, inspecting published checkpoint
  `ad2875cd6e85ded644424d4b9216b8055d1be5e8` against stable Plan Review
  checkpoint `d405c630d43435d00fd5fca03e38cba08f474b52`.
- **Applicability:** The published branch and the dedicated clean worktree both
  resolve to the inspected checkpoint. The packet identifies the correct
  repository, target, workflow, procedure, skill, eligible read-only work,
  evidence, limitations, unresolved matters, local checks, and unavailable
  authority. It is composed as human-entry, context-integrated Stage 1 work;
  it is not an internally isolated reviewer result.
- **Preserved limitation:** The external reviewer could inspect repository
  state but could not rerun local commands, inspect shell history or local
  authentication, or independently establish the owner-reported Luna xhigh
  identity. Its model assessment has no lifecycle or model-selection authority.

### Current local and runtime checks

- `node .openspec-kit/bin/openspec-preflight.mjs --change
  make-external-advisory-handoffs-remotely-accessible` passed with exact
  `@fission-ai/openspec@1.8.0`, healthy Doctor status, the `spec-driven`
  schema, and no context ambiguity.
- `openspec status --change
  make-external-advisory-handoffs-remotely-accessible --json` reported every
  planning artifact complete.
- `openspec instructions apply --change
  make-external-advisory-handoffs-remotely-accessible --json` reported 11 of
  11 tasks checked complete. Review found the Task 3.2, 3.4, and 3.5 evidence
  gaps recorded in `findings.md`; CLI task state is therefore not sufficient
  proof of completion.
- `git ls-remote origin
  refs/heads/change/make-external-advisory-handoffs-remotely-accessible`
  resolved the published ref to exact checkpoint `ad2875cd6e85ded644424d4b9216b8055d1be5e8`.
- The dedicated review worktree was clean before review-record mutation.

### Differing-endpoint reproduction

A temporary source repository used two different bare repositories as
`origin`'s fetch and push endpoints. The same checkpoint was first made
available in the fetch repository, then `git push origin` updated the separate
push repository. `git ls-remote origin refs/heads/review` returned the matching
checkpoint from the fetch repository. This demonstrates that the delivered
push-then-`ls-remote` sequence can report success without verifying the
repository that received the push. The reproduction used local filesystem
remotes and did not exercise credentials, provider policy, or network races.

**Result:** Automated Evidence 1 is supported within the original fixture's
matching-endpoint conditions and contradicted as proof of the complete
destination-safety boundary.

### Overlap recheck

- Compared `d405c630...ad2875cd` for this delivery with
  `5848a104...2e851ccd` for
  `replace-writing-evaluation-with-same-context-rewrite`.
- Nine paths overlap, including Governance, the managed block, five workflow
  skills, and this change's task ledger.
- `git merge-tree --write-tree ad2875cd 2e851ccd` produced combined tree
  `afb93beadecb55faa64b9e09291d4bafb10f2e02` without a textual conflict.
  Focused inspection found additive publication-authority and communication-
  rewrite changes in sampled shared passages.

**Result:** Current mechanical mergeability is supported, but the claim that
the approved pre-execution write-set and assumption-separability gate passed is
inconclusive. A clean staging boundary is not proof of that gate, and this
later check cannot establish its timing.

### Validation and archive applicability

- `node --test tests/external-governed-work.test.mjs
  tests/documentation-consumer-references.test.mjs
  tests/simple-communication-ownership.test.mjs
  tests/distribution-boundary.test.mjs tests/osgk-release-bundle.test.mjs`
  passed 24 tests with 0 failures.
- `openspec validate make-external-advisory-handoffs-remotely-accessible
  --type change --strict --json` returned `valid: true` with no issues.
- `openspec show make-external-advisory-handoffs-remotely-accessible --json
  --deltas-only` reported one `MODIFIED` `governed-work` requirement. Direct
  comparison confirmed that all 12 accepted scenarios remain in the delta and
  that three reviewed publication/direction scenarios are added.
- `git diff --check` passed before review-record mutation.

**Results:** Automated Evidence 2 is supported within its structural tested
conditions. Automated Evidence 3 and delta archive applicability are supported
within the rerun local conditions. Passing checks do not resolve the behavioral
and evidence-integrity findings.

### Human Acceptance 1

The returned external review supports one planned sub-observation: an external
agent inspected the exact published checkpoint. The intentionally ambiguous-
request observation and explicit owner acceptance remain absent. The supplied
successful outbound response also included narration before the handoff,
contrary to the complete-response contract. Human Acceptance 1 is therefore
pending and is not open until the blocking correction batch passes review.

## Correction execution

### CR-S1-001 and CR-S1-002 — destination guard and behavioral proof

The canonical outbound procedure now requires identical fetch and push
endpoints and explicitly treats differing endpoints as ambiguous even when
they are intended to identify the same repository. This matches the existing
conservative amendment-safety boundary and stops before publication rather
than trying to infer repository identity from different URL spellings.

The focused Git fixture now creates a second bare repository, assigns it as
`origin`'s push endpoint while retaining the first repository as the fetch
endpoint, pushes through `origin`, and observes that `git ls-remote origin`
still reads the unchanged fetch repository while the separate push repository
received the checkpoint. The push also updates the local `origin/<branch>`
tracking ref despite the fetch repository lacking that branch, so local
remote-tracking state cannot repair the ambiguity. The fixture then restores
matching endpoints and fetch-prunes that misleading ref before running the
existing fast-forward, divergence, mismatch, and external-clone cases.

**Result:** The previously missing differing-endpoint behavior is exercised,
and the canonical procedure fails that topology closed. Task 3.2 is supported
within the fixture's local-filesystem conditions. Task 3.4 is changed back to
incomplete because the intentionally ambiguous real-use request has not been
observed; external inspection remains later review evidence rather than
retroactive Execute evidence.

### CR-S1-003 — correction overlap qualification

Before correction mutation, the run compared this change's complete path set
from `d405c630d43435d00fd5fca03e38cba08f474b52` through
`0d7b5bae2a05291866183b0e64d82c39641963cb` with the writing change's exact
Execute write set `2e851ccd15bbb2aacbd505d325d2ce65291d38ab^..2e851ccd15bbb2aacbd505d325d2ce65291d38ab`.

Eight paths overlap: Governance, the managed root block, its template, and the
five eligible workflow skills. `git merge-tree
--write-tree 0d7b5bae b4dcd075` produced combined tree
`a5bb2d79655ae07d25d1850db68491ea9fc2d979` without a textual conflict.
Focused comparison found separable assumptions: this change adds outbound
publication authority and topology stops, while the writing change replaces
the communication-evaluation method and adds its supporting skill. Neither
changes the other's target, publication safety premise, response-only
exception, or authority boundary. The writing change's later review record
adds no shared source mutation beyond its Execute checkpoint; its other
successor paths are unrelated project records and `.gitignore`.

**Result:** Exact write sets and assumptions are separable for this correction
run. This supports current Task 3.5 qualification but does not retroactively
prove that the original execution performed the required comparison. A final
overlap check remains required immediately before checkpointing.

### Task 3.4 — in-context real-use review

The owner directed the remaining ambiguous-request observation to be performed
as an in-context review. The reviewed input was `Use external advisory for
this change.` It names external advisory but supplies neither an outbound
assignment nor a returned External Governed Work Packet. Under the delivered
classification rule, both directions remain plausible, so the agent pauses
before producing or consuming a packet and asks the owner to choose outbound
or inbound.

This observation composes with the actual preceding outbound run: that run
continued without redundant direction confirmation, published and verified
the exact checkpoint, and the external reviewer inspected it. The outbound
response's extra narration remains the separate CR-S1-004 conformance
limitation and is not treated as a passing presentation observation.

**Result:** Task 3.4 is complete through the owner-directed in-context review.
Human Acceptance 1 remains distinct and pending until Change Review presents
the final corrected result for explicit owner acceptance.

### Correction validation and release bundle

- The focused five-file test command passed 24 tests with 0 failures after the
  correction.
- Strict OpenSpec validation returned `valid: true` with no issues, and
  `git diff --check` passed.
- The final overlap recheck confirmed `main` remained at
  `b4dcd075dfa93b8eeb69de1c44daa683a5f9eeaf` and reproduced conflict-free
  combined tree `a5bb2d79655ae07d25d1850db68491ea9fc2d979` before the source checkpoint.
- The corrected managed source was frozen at
  `9a5dcaafe6c4fccdad71b427d80b2fea8af61334`. From that clean immutable source,
  `node scripts/osgk-release-bundle.mjs v1.10.1 dist/osgk-release.tar.gz`
  produced `bundleSha256=54c0eae44dff386dad21c6954c84fb8ca2e22b248e3bfcbca6dc55f1f233fd1d`,
  `manifestSha256=c1482c728739acc37f3fff02092e775a1a293b5ffbc57bc828a7d6ef86c4a24e`,
  with 31 compatibility manifests.

**Result:** Automated Evidence 1 is supported for the corrected destination
boundary within local-filesystem fixture conditions. Automated Evidence 2 and
Automated Evidence 3 remain supported within their tested conditions. External
credentials, provider policy, and network races remain limitations.

## Bounded Change Review evidence

- Automatic Preflight at correction checkpoint
  `086d55e1c86bbafde5e59bb3e3dffa432169123f` reported a healthy exact OpenSpec
  1.8.0 runtime, complete artifacts, and 11 of 11 tasks complete.
- The correction changes five delivery surfaces relative to review checkpoint
  `0d7b5bae2a05291866183b0e64d82c39641963cb`: Operations, the focused test,
  findings, evidence, and the distribution archive. The task ledger has no net
  content change because its intermediate truthful incomplete state returned
  to complete only after the owner-directed observation.
- The 24-test focused command, strict OpenSpec validation, bundle verification,
  and `git diff --check` passed on the corrected basis. These results are reused
  from immediately preceding correction validation because no tested source or
  assumption changed before bounded review.
- Direct review confirms the endpoint guard precedes publication; the fixture
  exercises distinct fetch/push repositories and restores its temporary state;
  the evidence separates original, external-review, correction, and owner-
  directed observations; and the archive was built from immutable corrected
  source checkpoint `9a5dcaafe6c4fccdad71b427d80b2fea8af61334`.

**Result:** CR-S1-001 through CR-S1-003 are resolved. CR-S1-004 remains a
nonblocking limitation of the earlier executor response. No new finding
invalidates the accepted plan, delta, evidence labels, or Human Acceptance 1.

### Human Acceptance 1 request

- **Evidence:** The corrected procedure rejects differing fetch/push endpoints;
  the focused fixture passes; the actual external reviewer inspected exact
  published checkpoint `ad2875cd6e85ded644424d4b9216b8055d1be5e8`; the
  explicit outbound route did not ask for redundant direction; and the
  owner-directed ambiguous input was classified as requiring an outbound-or-
  inbound choice before packet action.
- **Requested decision:** Explicitly accept or reject the corrected outcome.
- **Expected result:** Every outbound handoff safely publishes and verifies one
  exact checkpoint before returning only the canonical handoff, while unclear
  direction pauses and external authority remains read-only.
- **Safe alternative:** Reject or identify one concrete remaining concern;
  Change Review will assess it without inferring acceptance or completing the
  change.

## Post-correction outbound handoff audit

### Provenance and scope

- **Source:** Owner-requested read-only audit of Codex session
  `01a0817f-0382-7e80-8894-a325e070eeb0`.
- **Observed turn:** The owner accepted the prior recommendation to run one
  outbound handoff from corrected checkpoint
  `94e91f952bc4b2dcf770ac1bf295e5c91f91b7f0`.
- **Audit boundary:** The persisted session transcript supplies commands,
  outputs, and response ordering. Repository-local configuration was checked
  afterward in the same dedicated worktree. Git configuration is mutable, so
  the later inspection supports but does not independently prove its exact
  value at the earlier command time; the transcript itself records no required
  selector lookup or result.

### Publication observations

The session:

1. confirmed a clean attached branch named
   `change/make-external-advisory-handoffs-remotely-accessible`;
2. listed one remote, `origin`, identical fetch and push URLs, and the complete
   `+refs/heads/*:refs/remotes/origin/*` fetch mapping;
3. fetched `origin`, queried the target remote ref, checked that its current
   object was an ancestor of the intended checkpoint, inspected commits not
   reachable from mapped remote heads, and ran range and whitespace checks;
4. ran ordinary `git push origin <checkpoint>:<remote-ref>`, which reported
   `Everything up-to-date`; and
5. independently queried the exact remote ref and verified
   `94e91f952bc4b2dcf770ac1bf295e5c91f91b7f0`.

The same command sequence did not query or resolve the required publishing
remote precedence. It selected `origin` directly. Follow-up inspection found
no configured value for the branch's `pushRemote`, `remote.pushDefault`, or
the branch's `remote`. Therefore the observed action did not establish the
required publishing destination before attempting the push. The matching
remote result proves inspectability, not that the pre-push qualification gate
passed.

### Response observations

The assistant first sent a progress message stating that it was running the
outbound handoff and would stop on publication failure. It later returned a
well-formed canonical handoff naming the repository, remote ref, exact
checkpoint, Change Review Stage 1 workflow, target, required sources,
read-only scope, unavailable authority, and External Governed Work Packet.

The handoff body is substantively usable. The combined response is not
handoff-only because the progress message preceded it. This is a recurrence of
CR-S1-004 after the source correction.

### Evidence result and limitations

- **Remote inspectability:** Supported at the observed time for the exact ref
  and checkpoint.
- **Safe destination qualification:** Contradicted by the missing configured
  selector and the session's direct use of `origin`.
- **Handoff content:** Supported for the canonical body.
- **Complete-response presentation:** Contradicted by the preceding progress
  message.
- **Human Acceptance 1:** Reopened and not ready. A successful remote lookup
  cannot substitute for the failed qualification and response-envelope gates.
- **Limitations:** The transcript does not expose hidden reasoning, and the
  later configuration check cannot exclude an unrecorded out-of-band config
  change. No such change appears in the observed session. External Stage 1
  and presiding Stage 2 still own the final defect classification and route.

## External Stage 1 return and Stage 2 evidence

- **External source:** Owner-returned External Governed Work Packet inspecting
  exact published checkpoint
  `79d457c75862375110ede6dfd40a92c5b870e669`. The packet performed only
  substantive read-only Stage 1 and claimed no Stage 2, mutation, acceptance,
  checkpoint, or publication authority.
- **Applicability:** The local target branch and `origin` target ref both
  resolve to `79d457c…`; `git merge-base --is-ancestor 94e91f… 79d457c…`
  passed. The packet's repository, target, workflow, checkpoint, scope,
  limitations, and remaining-local-work fields agree with local evidence.
- **OpenSpec diagnostics:** `openspec status --change
  make-external-advisory-handoffs-remotely-accessible --json` reported complete
  planning artifacts. The supported Apply instructions reported all 11 tasks
  unchecked in the current `main` tree because `main` does not contain this
  branch's execution history; branch records and Git history remain the
  target-specific lifecycle evidence. The exact-version mutation preflight in
  the dedicated target worktree passed with `@fission-ai/openspec@1.8.0`,
  healthy Doctor status, and no context ambiguity.
- **Publishing selectors:** Current local configuration has no branch
  `pushRemote` and no `remote.pushDefault`; it has
  `branch.change/make-external-advisory-handoffs-remotely-accessible.remote =
  origin`. `.git/config` birth, modification, and change timestamps are
  `2026-09-08 15:49:08 +0000`. The branch commit occurred at `15:48:36`, and
  the remote-tracking reflog records the push update at `15:49:11`. This
  strongly supports creation of the binding between checkpoint and push, but
  does not itself reveal the command or authority that created it.
- **Remote result:** `git ls-remote --heads origin
  refs/heads/change/make-external-advisory-handoffs-remotely-accessible`
  returned exact `79d457c75862375110ede6dfd40a92c5b870e669`. This supports
  remote inspectability, not selector qualification or non-force command use.
- **Harness result:** The active Codex instruction requires a commentary update
  before tool calls and continuing progress updates during tool-using work.
  The repository's complete-response handoff-only rule cannot override that
  higher-priority requirement. CR-S1-004 is therefore contradicted as an
  attainable integrated-runtime claim, not merely repeated executor behavior.
- **Focused fixture inspection:** The test initializes one `origin`, configures
  no publishing selector, and invokes `git push origin` directly. Automated
  Evidence 1 is contradicted as proof of destination resolution and remains
  supported only for the downstream Git mechanics it actually exercises.
- **Acceptance consequence:** Human Acceptance 1 is not ready. A corrected
  checkpoint needs renewed focused validation and a fresh outbound observation
  that starts with a legitimately established selector, stops when none exists,
  verifies the exact remote ref, and conforms to the owner-approved runtime-
  feasible response contract. The earlier ambiguous-direction observation is
  unaffected and remains reusable.
- **Record validation:** `openspec validate
  make-external-advisory-handoffs-remotely-accessible --type change --strict
  --json` returned `valid: true`; `git diff --check` passed. Only
  `findings.md` and `evidence.md` changed in the clean dedicated target
  worktree. The unrelated modified release archive in the separate `main`
  worktree was excluded.
- **Checkpoint decision:** This owner-returned packet begins a human
  record-only review invocation after published review checkpoint `79d457c…`.
  The manual record-only exception permits one linked `review:` commit. It
  grants no push, correction, acceptance, or lifecycle-transition effect.

## Approved runtime-contract correction evidence

- **Correction source:** Owner instruction “ok approve this,” preserving the
  exact push-and-verify outcome while changing the presentation boundary from
  the complete interaction to the final response.
- **Corrected source checkpoint:**
  `c089eec7ac3bdebd4206ba5e412ea80fa7982bc2`.
- **Automated Evidence 1:** Supported within tested conditions. The focused
  fixture now resolves `branch.<name>.pushRemote`, then
  `remote.pushDefault`, then `branch.<name>.remote`; proves each precedence
  step; proves that a sole `origin` with all selectors unset resolves no
  publishing destination; and configures an allowed selector before the
  successful push path. Its existing differing-endpoint, ancestry,
  non-fast-forward, and exact-ref mismatch cases remain passing.
- **Automated Evidence 2:** Supported within tested conditions. The corrected
  canonical contract allows only higher-priority-required transient progress
  before a final response composed solely of the external-agent handoff. The
  external role and every excluded authority remain unchanged.
- **Focused validation:** `node --test
  tests/external-governed-work.test.mjs
  tests/documentation-consumer-references.test.mjs
  tests/simple-communication-ownership.test.mjs
  tests/distribution-boundary.test.mjs tests/osgk-release-bundle.test.mjs`
  passed 24 tests with 0 failures. Strict OpenSpec validation returned
  `valid: true`, and `git diff --check` passed.
- **Fresh representative outbound observation:** A temporary clone of the
  corrected source used an already configured branch remote and then the
  higher-precedence `branch.<name>.pushRemote=publish`. An ordinary non-force
  push sent exact checkpoint `c089eec…` to the same named branch in a
  temporary bare repository; independent `git ls-remote --exit-code --heads`
  returned the identical object ID. The temporary repositories were moved to
  trash after observation. This proves the configured-selector, push, and
  exact-ref path locally; it does not prove hosted credentials or provider
  policy.
- **Distribution archive:** Rebuilt from immutable corrected source checkpoint
  `c089eec…` with `bundleSha256=38020cfedee196582175b66cd781060584934071d384475158fb925d9651db92`,
  `manifestSha256=32695ea657e6414d68c611ca8c057ed97451e941731ba476996ce28c482dd581`,
  and 31 compatibility manifests.
- **Human Acceptance 1:** Still pending. Execution evidence does not infer the
  owner's acceptance or authorize publication to the project remote.

## Bounded correction review

- **Review checkpoint:** `c95af96fbd16146ef8cf83d4cef19f103bbf1d15`.
- **Preflight:** Exact-version admission passed with OpenSpec `1.8.0`, healthy
  Doctor status, complete schema artifacts, all 13 nested tasks complete, and
  no context ambiguity. Coverage is `bounded`; Stage 1 is context-integrated.
- **Independent checks:** The focused external-advisory, documentation,
  ownership, distribution, and release-bundle suite passed 24 tests with 0
  failures. Strict OpenSpec validation returned `valid: true`; `git diff
  --check` passed; the tracked archive SHA-256 is
  `38020cfedee196582175b66cd781060584934071d384475158fb925d9651db92`.
- **Archive applicability:** The `governed-work` delta retains the accepted
  requirement and scenarios while revising only the existing transferable-
  handoff scenario's presentation boundary. It remains applicable for later
  synchronization.
- **Evidence disposition:** Automated Evidence 1–3 are supported within their
  recorded conditions. The local temporary-remote observation proves the exact
  configured-selector push and ref verification path; hosted credentials and
  provider behavior remain outside that evidence.

### Human Acceptance 1 — corrected result

- **Evidence:** The final response contract is runtime-feasible; the selector
  precedence and absent-selector stop are directly tested; exact checkpoint
  `c089eec…` was pushed and independently verified through a configured
  temporary publishing remote; and the external reviewer previously proved
  that a correctly published exact checkpoint is inspectable.
- **Requested decision:** Accept or reject the corrected outcome.
- **Expected result:** For an explicit outbound handoff, the agent resolves an
  already configured publishing destination, safely pushes and verifies the
  exact commit named in the handoff, then returns a final response containing
  only the transferable handoff. Runtime-required progress may precede that
  final response. An unclear outbound-versus-inbound request still pauses for
  direction.
- **Safe alternative:** Reject with one concrete remaining concern; Change
  Review will assess it without inferring acceptance or completing the change.

### Human Acceptance observation — Codex session `01a081de-6fc4-79c1-a7e9-6391f40680be`

- **Owner request:** Inspect the named session to observe success.
- **Session start:** The working checkout reported local `HEAD` `748de8e…` on
  `main`; `origin/main` resolved to `423899dd9a5690d99387cc11138a17ec4870b967`.
- **Observed commands:** The session read Governance, Roadmap Develop, the
  external-advisory procedure, roadmap artifacts, packet template, current
  remote URLs, `origin/main`, local `HEAD`, status, and the roadmap diff. It ran
  no publishing-selector lookup, push command, `git ls-remote`, or exact-ref
  equality check.
- **Final response:** A correctly shaped external handoff named repository
  `https://github.com/Domestic0641/openspec-governance-kit`, ref `main`, and
  checkpoint `423899dd9a5690d99387cc11138a17ec4870b967`.
- **Current remote check:** Independent inspection after the session confirms
  `refs/heads/main` is still exact `423899d…`. This proves that the named commit
  is remotely inspectable, but it does not prove the required automatic push or
  verification occurred before the handoff.
- **Applicability limitation:** The session used the older `main` instructions,
  not corrected delivery `e4b55a7…`. It therefore cannot validate the corrected
  behavior.
- **Result:** Inconclusive for implementation correctness and failed as Human
  Acceptance 1 evidence of automatic publication. The usable handoff and remote
  availability are preserved as narrower supported observations. Human
  Acceptance 1 remains pending; no new correction is established.

### Human Acceptance 1 result — passed

- **Observation:** Codex session
  `01a081ed-3253-76d3-9ee0-92d93e39bcdc` resolved the attached `main` branch's
  configured publishing remote as `origin`, confirmed identical fetch and push
  URLs plus the complete head mapping, fetched the remote, established that
  existing `origin/main` was an ancestor of the exact checkpoint, and found no
  disallowed credential pattern in the committed publication range.
- **Publication:** Ordinary non-force `git push origin
  32802f94fd69c9d8aab1a8c99900a3ca223cf013:refs/heads/main` advanced the
  remote from `423899d…` to `32802f94…`.
- **Verification:** Independent `git ls-remote --exit-code origin
  refs/heads/main` returned exact
  `32802f94fd69c9d8aab1a8c99900a3ca223cf013`.
- **Final handoff:** The final response named the matching repository,
  `refs/heads/main`, and exact checkpoint `32802f94…`; higher-priority-required
  progress appeared only before that final response.
- **Owner decision:** “Ha pass. ocmplete.” Human Acceptance 1 is `passed` and
  the owner directs Change Complete. This acceptance does not itself authorize
  any later push, release, or successor work.

## Completion evidence

- **Guard:** Exact-version preflight passed with OpenSpec `1.8.0`; all planning
  artifacts and implementation tasks were complete; strict change validation
  passed; no blocking review finding remained; and the dated archive target was
  absent before the transaction.
- **Acceptance:** Human Acceptance 1 passed through the owner's explicit “Ha
  pass. ocmplete.” direction after inspection of the successful representative
  outbound session.
- **Transaction:** `openspec archive
  make-external-advisory-handoffs-remotely-accessible --json --yes` archived the
  change as `2026-09-08-make-external-advisory-handoffs-remotely-accessible` and
  synchronized one modified `governed-work` requirement into the accepted spec.
- **Roadmap effects:** None were authorized or required for this standalone
  change.
- **Publication boundary:** Completion creates a local checkpoint only. It does
  not authorize or perform another push, release, or publication.
