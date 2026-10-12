# Windows remote desktop task 7.3 — current result

Task 7.3 now has [complete fresh-session proof](fresh/report.md), following the [reviewed builder correction](builder-correction.md) and [renewed live run](renewed/report.md). The owner explicitly chose the remote-desktop fresh-session route. Persisted resume remains unproved, outer scratch cleanup remains partial, and combined review/acceptance/rollout are not established by host execution. The original failed preparation receipt follows unchanged as historical evidence.

---

# Windows remote desktop task 7.3 — candidate preparation blocked

Task 7.3 remains incomplete. The frozen candidate's ordinary release builder
failed before installation: this Windows Server 2016 host resolves GNU tar 1.35,
but the builder's Windows path passes `--uid`, which this executable rejects.
No compatible native tar was found in the designated installed locations.
Product bytes were not changed and no tar wrapper, dependency download or
alternative candidate was introduced.

No test session, SDK resource load, trust operation or real-model request ran.
The approved scratch root and private credential/catalogue copies were removed;
the five designated owner configuration hashes are unchanged. This is an
incomplete failure receipt, not host readiness, combined review stability,
acceptance or rollout permission.

## Received source, placement and authority

Repository: https://github.com/Domestic0641/openspec-governance-kit.git.
Branch: `change/project-scoped-version-pinned-pi-extension`.
Received laptop checkpoint: `ee006c3944cc495b2706595adc0f4aef0fe54461`.
Frozen product: `7ee42364becfd57f290ea3d96a7f59808ff8c18a`.
Stable corrected plan: `b704f18df2af901a5b9c58505efd4257c38754fa`.

The owner-started governing session is in the canonical registered non-primary
worktree at
`C:\Users\pbimillard1\.paseo\worktrees\2155m18e\project-scoped-version-pinned-pi-extension`.
Canonical origin fetch/push endpoints and complete tracking mapping were
qualified. The fetched same-named remote tip equalled the receive checkpoint;
it contains the product, corrected plan and clean local predecessor
`8a3b094e0e3bf7c338162622645533850d14a6ce`. NUL-delimited registered worktree
inventory, branch occupancy, settings ownership, clean state and absence of
active Git operations were inspected before `git merge --ff-only` adoption.
The actual-session helper passed before and after adoption. Main and the
unrelated improvement worktree were retained. No reset, force, squash or
amendment occurred. [Receive state](captures/receive-state.json) preserves the
binding; publication rechecks apply independently before this receipt is pushed.

The owner requested task 7.3 only and explicit-path non-force successor
publication, then replied **“Approve”** to the concrete host scope: disposable
`C:\Users\pbimillard1\Dev\temp\osgk-task-7-3-ee006c39`, ordinary frozen-candidate
installation, existing dependencies only, isolated Pi configuration, private
copy of existing OpenAI authentication/model catalogue, scratch-only trust,
test Paseo workspace/sessions and close/reopen, sanitized evidence and test-only
cleanup. Selected parent and contained reviewer were
`openai-codex / gpt-6.1-sol / low`; limits were 45 minutes, at most 12 parent
requests and one reviewer call. Native availability was not reached; no model
substitution occurred. Downloads, global administration, product edits and
production-session effects were excluded. No fresh-session choice was supplied
for this host.

Fresh OpenSpec 1.8.0 preflight reported healthy Doctor and correct placement.
Supported Status/Apply reported the repo-local `spec-driven` change and 32/33
complete, with only 7.3 open. Root AGENTS, receiving Execute, the remote-desktop
handoff, full design host procedure, schema context and relevant predecessor
reports/captures supplied the admission and method. The design's seven expected
observations and failure/inconclusive criteria were retained before effects;
no deterministic matrix or new legacy transition was planned.

## Actual host and failed preparation

[Host inventory](captures/host-inventory.json) records Windows Server 2016
Datacenter 10.0.14393, Node 24.13.0, Git 2.52.0.windows.1, Pi 0.84.4 and
Paseo CLI/daemon 0.11.2. Pi resolves through
`C:\Users\pbimillard1\.local\node.js\pi.cmd`; its installed public SDK is under
that runtime's `node_modules`. The desktop-bundled Paseo launcher was inspected.
Read-only daemon status reported running/reachable, but its details request
timed out after 1500ms; no daemon restart or retry was performed.

Designated owner Pi settings retain global OSGK v1.12.1 and
`openai-codex/gpt-5.6-sol/low`. Source settings retain the matching v1.12.1
suppression filter, empty direct extension list and `gpt-6.1-sol/low`.
The global extension directory contains `web.ts.disabled`. These file facts do
not qualify actual global loading, inheritance, the legacy clone or unknown
project dependents. No unrelated private repository scan or global removal ran.

[Preparation script](scripts/prepare.mjs) mechanically adapts the laptop's
existing apparatus to this scratch root and installed paths. It wrote scratch
settings with empty package selectors, fixture README/facts and a private copy
of only existing OpenAI authentication plus the model catalogue. A disposable
Git baseline was committed. It then invoked unchanged `buildReleaseBundle` for
product `7ee42364` with fixture tag `v99.7.3`, which is not a published release.

The actual invocation failed with code `bundle-build-failed`:

```text
tar: unrecognized option '--uid'
Try 'tar --help' or 'tar --usage' for more information.
```

[Failure record](captures/preparation-failure.json) transcribes those actual
error fields from the tool result; it is not a raw stderr file or a recreated
passing run. `where.exe tar` resolves
`C:\Users\pbimillard1\.local\PortableGit\usr\bin\tar.exe`, GNU tar 1.35.
`where.exe bsdtar` found none; the six named native/Git locations in the inventory
were absent. This is a bounded installed-tool observation, not an exhaustive
machine search. Inspection of unchanged `scripts/osgk-release-bundle.mjs` confirms
its Windows ownership arguments are `--uid 0 --gid 0 --uname root --gname root`.
The failure is specific to this builder/tool combination, not a claim that the
extension itself cannot run on Server 2016.

No archive or install receipt existed afterward. `runUpgradeCli`, source
recognition, trust setting, model availability check and resource factories were
never reached. There is no installed candidate hash, SDK cardinality, actual
Paseo sourceInfo, Governance journey, Bash correlation, reviewer output or
reopen proof for this host. [Source hashes](captures/source-hashes.json) compare
five current source files byte-for-byte with frozen product Git blobs, including
the entry, implementation, protocol, helper and builder; all match. Source
integrity is not installed-consumer or loading proof.

## Cleanup and preserved evidence

[Pre-state](captures/pre-state.json), [approved budget](captures/budget.json) and
[cleanup](captures/cleanup.json) record the scoped effects and results.
The fixture had one registered worktree, a clean committed baseline and no
prepared updater worktree. [Stop-preservation script](scripts/preserve-stop.mjs)
verified expected governing state, no candidate/install/launch receipt, exact
fixture topology and unchanged owner hashes before copying sanitized evidence
and removing only the approved scratch root. Its absence was verified.
Authentication and model catalogue copies were removed with it; their contents
are not in evidence. No test agent/workspace, native session or child was
created, and no daemon or unrelated process was signalled.

The active preparation/diagnosis/cleanup interval was 176.416 seconds, with zero
parent provider requests and zero reviewer calls. Governing conversation and
receipt-writing time are separate from that test interval. The builder's
`finally` awaits staging removal, but its staging path was not captured; this
receipt does not independently certify that path's absence. Existing owner
sessions, global legacy settings and unrelated resources remain untouched.

Both prior hosts' reports, captures and history remain unchanged. Linux is
qualified for its owner-selected fresh-session route; its live runtime-source
reuse and separate final metadata/install repeat retain their original source
identities. The laptop has successful native/live observations and an expressly
disclosed byte-preserving reconstruction for its final matched SDK inventory,
not another live launch. Laptop persisted resume remains unproved. Neither
host's fresh-session decision supplies authority or proof for this host.

## Checkpoint and continuation

Checkpoint action: preserve the published, relied-upon laptop predecessor and
create one evidence-only recovery successor, message
`execute: preserve blocked remote-desktop candidate preparation`, containing
only this remote-desktop evidence subtree. No amendment or substantive review
is performed. Task 7.3 is not marked complete. Product, plans, shared summaries,
acceptance and both predecessor hosts' evidence are excluded. The exact local
and verified remote SHA are returned by the presiding agent rather than embedded
self-referentially here. [Validation](captures/validation.json) records strict
OpenSpec, JSON/script/link, credential-disclosure, exact-scope and whitespace
results. Validation of the receipt does not turn the failed preparation into a
pass.

Next action is originating Review assessment of this exact builder/tar
incompatibility before choosing an authorized same-plan correction or separately
approved compatible dependency provisioning. Do not silently patch product,
construct a replacement archive or reuse another host's candidate identity.
Any authorized product correction must preserve all predecessors and reconcile
which previous host claims it affects before qualification resumes. Dependency
acquisition is outside this run's no-download approval.

Whole-change Change Review is not automatically entered: task 7.3's required
host proof is absent. After the blocker is resolved, receiving Execute must
requalify the exact successor, placement, effects and remaining budget before a
fresh bounded observation. Only when all required host proof exists does the
combined packet automatically return to originating Change Review, which owns
stability and acceptance. No rollout is authorized.
