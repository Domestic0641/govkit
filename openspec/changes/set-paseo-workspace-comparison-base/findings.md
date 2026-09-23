# Execution findings and dispositions

## Change Review Stage 2: default-checkout transfer and handoff

Source: owner-supplied External Governed Work Packet for Change Review Stage 1,
inspecting exact delivery checkpoint
`df09a4de7f4806b89ad856176ddaea5e1db566cf`. The packet's material reasoning
is preserved in the three dispositions below and the corresponding host and
test results in `evidence.md`; no separate permanent packet copy is needed.
The presiding review independently verified the exact canonical branch,
registered non-primary worktree, clean checkpoint, OpenSpec 1.8.0 status, and
12/12 reported task ledger before this record-only write.

### Review Finding CR-S1-01: transfer precedence is ambiguous

**Disposition: accept, blocking plan correction.** The later lifecycle
consumers order generic Git placement before the Harness provision-or-reuse
route, while Operations' direct-worktree exception names only new Paseo-hosted
Change Initiate. For a Paseo-bound agent entering an existing change from the
default workspace, that composition permits the agent to create an ordinary
Git worktree first, occupy the branch, and make the eligible Paseo
`checkout-branch` transfer ineligible. This contradicts the accepted
provision-or-reuse handoff outcome and shifts avoidable recovery work to the
owner.

Host validation resolves the packet's causal limitation. The preserved Codex
session `01a0cc32-d7ab-7cd1-b016-7ff6ccf1695c` records both startup in the
primary/default checkout and `PASEO_AGENT_CWD` pointing to that checkout. The
session was therefore Paseo-bound when it created the ordinary worktree. Its
later successful one-shot creation of workspace `wks_303691c71b855215` after
the clean competing worktree was released confirms that this incident is the
ordering defect's natural manifestation and does not establish a provisioning-
helper defect.

The minimum correction is shared sequencing, not new runtime architecture:
Harness owns the rule that qualified Paseo transfer precedes generic mutation
placement when the source session is outside the destination; Operations
broadens its no-substitution exception to every Harness-owned Paseo lifecycle
transfer; Update, Execute, Plan Review, Change Review, and Complete become thin
ordered consumers; affected delta clauses distinguish source-session transfer
from destination-session mutation qualification. Native non-Paseo placement,
helper route semantics, occupied-checkout preservation, one-shot recovery,
daemon-independent verification, and owner-started provider launch remain
unchanged.

### Review Finding CR-S1-02: the first handoff may omit its continuation prompt

**Disposition: accept, blocking plan correction.** The governed-work delta
requires verified workspace facts with one owner action and continuation
prompt, but Harness and later lifecycle consumers generally require only an
"owner-started handoff." The incident followed that weaker projection: the
first successful response told the owner to open the workspace and start
Codex, and the copyable receiving-agent continuation arrived only after a
second owner request. Because the fresh destination session inherits no
conversation, the omitted prompt is a functional handoff gap rather than an
optional presentation improvement.

Harness should own one concrete rule: when success requires an owner-started
destination, the same response must contain both the workspace/open action and
the complete copyable receiving-agent continuation. Operations may link to
that owner; lifecycle skills should request the canonical Harness handoff
without duplicating a new packet format or field registry. Change Initiate's
existing whole-response contract, manual provider start, and the prohibition
on automatic provider launch remain unchanged.

### Review Finding CR-S1-03: completion and Automated Evidence 4 are overstated

**Disposition: accept, blocking evidence and ledger correction within the
same plan correction.** Tasks 1.4, 2.4, 3.1, and 3.3 claim all-stage transfer,
consumer reconciliation, and evidence reconciliation, but the focused helper
tests begin after helper selection and do not prove that a Paseo-bound later
lifecycle chooses Harness transfer before generic worktree creation. The
owner-observed journey is direct counterevidence to those broader claims.

Preserve completed helper, comparison, transfer, Windows/Linux, and session-
verification proof within its tested conditions. Reopen those four task units
or add narrowly scoped successors for transfer precedence, immediate prompt,
one repository-shaped existing-unoccupied-branch/default-entry seam, one
bounded real default-checkout continuation, and final evidence reconciliation.
Automated Evidence 1-3 remain supported within their recorded limits.
Automated Evidence 4 is contradicted only for lifecycle entry consistency and
must be updated after correction. Human Acceptance 1 remains pending.

### Consolidated Stage 2 route

Response class: **plan correction**. Parent-relative value: **blocking now**.
The findings correct the same standalone outcome and have **no roadmap
change**. They do not reopen the settled comparison-base choices, introduce a
new executable, helper mode, registry, receipt, daemon admission, provider
automation, generalized controller, or platform/provider matrix.

The protected-plan correction requires explicit owner confirmation before
Change Update. If confirmed, the exact sequence is Change Update -> bounded
Plan Review -> Change Execute -> the originating Change Review. Update must
clarify the shared transfer precedence, immediate continuation-prompt
obligation, affected lifecycle deltas, task truthfulness, and Automated
Evidence 4. Execute then changes only the shared owners and thin consumers,
adds the focused seam, and records the bounded real-use journey. Review reuses
all proof whose code basis and claim remain unchanged.

Stage 2 grants no correction, execution, publication, Human Acceptance,
completion, archive, or cleanup authority. Until the owner confirms the
protected-plan correction and that sequence completes, the delivery is not
acceptance-ready.

## Owner Direction 1: Remove attachment-only work from the comparison change

Source: owner's Governed Continuation Handoff after incomplete execution and the read-only SDK observation recorded in `evidence.md`. Human Plan Review Stage 2 entry, not an isolated Stage 1 finding. Reviewed-plan baseline: `78331be5dc7ef85148b78bb18cab710e47ebef47`; provisional unfinished execution state: `f31fe078cbf1c3f4650c131c7495e22c8d94f66f`. The latter preserves 18 previously uncommitted, execution-owned paths and is not delivered work. Its parent is the former; the worktree was clean at review entry. No installation, fixture creation, checkout recovery, push or provider launch was performed.

**Disposition: accept, blocking plan correction.** The owner confirms that the principal outcome is an accurate Paseo comparison for a *new* governed branch. Existing-branch comparison is an upstream limitation; Git remains the authority for exact history and diff. Keep branch-off with explicit qualified local default, exact branch/checkpoint, read-only comparison verification, one create, bounded reconciliation, no retry or repair. Keep exact workspace reuse, native Git independence, outgoing/incoming checkpoint transfer, all-stage actual Paseo-bound session placement and ordinary workspace-retention safeguards. Allow an unoccupied existing branch to use the already-built checkout-branch route with an inaccurate-diff warning; do not claim that its comparison is accurate. Do not automatically attach a workspace to an occupied non-Paseo checkout. Preserve that checkout and use native Git, or stop the Paseo-bound mutation with an exact limitation. Do not delete/recreate refs/worktrees, substitute a suffix, write metadata, install an SDK, or patch Paseo. This supersedes Option B's attachment obligation, not its branch/history preservation and existing-branch comparison exception.

Evidence: inspected `getpaseo/paseo` GitHub issue #1873 and still-open, unmerged PR #1874 by read-only `gh api` on 2026-09-22; release API lists v0.9.0 and v0.9.1 published on 2026-09-22. The v0.9.1 tagged `packages/server/src/utils/worktree.ts` still assigns the checked-out branch as its `metadataBaseRefName` in the checkout-branch case. v0.9.0 release notes identify #4926 as a *restored-workspace* comparison fix, not the checkout-branch fix. Issue #1969 (New Workspace UI stale base) is closed, so no claim that it remains open or that it is this change's fix. These are external version-specific facts, not proof of live 0.9.1 operation on this host; installed CLI/daemon remain 0.8.0. The earlier installed public SDK read-only probe established field availability only, not attachment success. Prior Linux 20-pass focused result proves fixture conditions, not cross-platform or live ownership. Revisit existing-branch accuracy only when #1874 or an equivalent fix ships in a supported release and focused OSGK validation confirms it.

Correction packet for Change Update: change existing `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, and only directly affected clauses in the five lifecycle deltas; preserve every still-valid accepted scenario and explicit rename/modify operations. Reconcile this record, `evidence.md`, `planning-handoff.md` where necessary and the corrected plan's evidence/acceptance and documentation maps. No accepted spec, roadmap, code, generated workflow or package change belongs to Update. Remove the attachment-specific postcondition, manual route and proof requirements; narrow provision-when-absent to eligible routes, preserving native/Paseo boundaries. Make Git authoritative for existing-branch diff, with no new-version floor solely for the host's later validation. Existing `checkout-branch` support is cheaper to retain than remove because it is already implemented; its limitation must be explicit. Restore/archive testing solely for attachment and the fresh four-cell provider matrix are unnecessary to the confirmed outcome; reuse valid placement evidence. Keep focused Linux/Windows new-branch proof and a modest owner-visible Changes-pane acceptance action. Revise completed delivery checkboxes only to reflect the corrected task meaning; do not promote unproved results.

Invalidated: planned automatic attachment, attachment ownership and topology success predicates, related SDK/Windows/Linux/provider/archival proof, and any claim that existing-branch Paseo diff accuracy is guaranteed. Preserved: prior Linux branch-off reader observation within its recorded limits, Windows launcher fixture behavior on its original source basis, generic Git transfer/placement tests, no metadata repair, one-shot creation, exact reuse and honest human acceptance status. Current provisional implementation still contains attachment-only paths; Update does not remove them. After a stable reviewed correction, Execute must inspect and remove only inapplicable implementation, rerun invalidated proof, and determine whether existing execution authority still covers that revised scope. No SDK install, Paseo upgrade, 0.9.1 compatibility claim, publication or delivery is authorized by this packet.

Authority: the owner's exact confirmed simplification and explicit Update → Plan Review sequence. This is a plan correction, not an implementation-only fix: requirement/scenario meaning, tasks and acceptance scope change materially. No additional choice is needed for this scope. Change Update owns the qualified plan-only write from the clean provisional checkpoint and returns automatically to Plan Review. That review alone decides plan stability; execution does not resume on this disposition.

Writing reconciliation: for the owner and implementer, the initial finding “SDK ownership proof is unavailable” was rewritten to the concrete outcome “remove automatic foreign-checkout attachment; guarantee new-branch diff and tell existing-branch users to use Git.” The read-only SDK observation remains historically true, but no longer creates a production dependency task. Exact checkpoint, preserved transfer/session rules, external version limitations, authority and return route remain explicit; no wording choice changes the owner's confirmed meaning.
