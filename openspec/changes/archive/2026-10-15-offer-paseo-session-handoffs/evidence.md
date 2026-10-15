# Execution evidence

## Entry authority and limits

The owner requested execution, then approved the entry effect set and selected
GPT-6.1 Sol for local sessions. The approved seven-launch cap, staging-only
Windows checks, settings/probe writes, project-create-once limit and recovery
terms remain those in design.md. No launch has occurred. No Windows tool is
available in this session; neither host has been contacted.

## Task 0.1 — reviewed base remains current

- Reviewed plan: `955f32b2`, Plan Review Round 6; integrated base `a7e9eb33`.
- `git ls-remote origin refs/heads/main`: `a7e9eb339708972f0c269aefb6ea8715168d8f6b`.
- `git log --oneline a7e9eb33..origin/main`: empty.
- `git diff a7e9eb33 origin/main -- openspec/specs/<twelve targeted capabilities>`: empty.
- `./osgk runtime exec -- validate offer-paseo-session-handoffs --strict`: passed.
- OpenSpec preflight: 1.14.1, healthy; generic and actual-session placement passed.
- Limitation: these observations establish this base check, not delivery.

## Task 1.1 — model inventory conflicts with H10

- Installed Paseo: 0.11.2; `npm view @getpaseo/cli version`: 0.11.2.
  No upgrade or restart was needed. Public run/send/wait/inspect/logs/stop/archive,
  project/workspace and detach help was inspected.
- Installed the exact reviewed `pi-reviewer` snippet in the host Paseo config,
  using the same Pi binary as `pi`, no env override and Paseo tools disabled.
  `paseo reload --json` applied agents.providers without restart.
- `paseo provider diagnostic pi-reviewer --json`: Pi 1.2.0, configured flags
  match the snippet, ready. This is preparation, not containment proof.
- `paseo provider models pi --json`: 25 models, including Claude bridge.
- `paseo provider models pi-reviewer --json`: 11 models, no Claude bridge.
  Both include `openai-codex/gpt-6.1-sol`.
- The installed `pi-claude-bridge@0.9.2` registers its provider through
  `src/index.ts` using `pi.registerProvider`; disabling extension discovery
  removes that provider from the reviewer inventory.
- H10 is contradicted on this host. H9 was not launched and no probe record
  was written. Task 1.1 remains incomplete. No containment claim is made.
- Change workspace uniquely resolves to `wks_af8c994c45773d59` in project
  `prj_dab0df66682f507d`. Two primary-checkout workspace records exist and
  remain untouched; no project or workspace was created.

## Execution pause and review transfer

The fixed no-extension profile and H10 same-models/Claude obligation cannot
both be met with the observed host setup. This is plan-changing input for
Plan Review Stage 2, not permission to weaken containment or omit H10.
The review owns the correction decision before implementation resumes.

## Writing reconciliation

The entry, base-check, inventory and pause passages were rewritten from a
chronological account into result-first evidence sections. Commands, authority,
limits, failure and unobserved checks are retained; no claim was broadened.

## Claude bridge planning correction

The owner approved the one explicit Claude bridge allowlist exception and
Update → Review → Execute sequence. The plan now preserves local Claude
support, keeps extension discovery disabled, and requires bridge source and
configuration identity plus inspection and effective-tool/context proof.
No implementation task was marked complete by this planning correction.

Reconciled writing targets: proposal's local-review summary and correction
provenance; design's Goals, H9/H10, profile, bridge exception, probe identity,
recovery and Documentation Plan; tasks 1.1, 4.1 and 4.3.2; the two affected
deltas; and the findings/evidence correction records. Rewrote ambiguous
"extensions disabled" to "discovery disabled; one explicit verified bridge"
and separated the exception's procedure from its non-sandbox limitation.
Retained exact tool names, flags, safety stops, approval and probe obligations.
No unresolved writing ambiguity remains.

The short-checkpoint session-verification invocation was refused because its
input was abbreviated; rerunning with full `1eecc0ceb8d6ad6f52acdab425be86b743f50177`
passed. No placement state changed. Strict validation initially warned about
the added profile requirement's length; shortening it without losing its
scenarios removed the warning. Strict validation then passed on OpenSpec 1.14.1.

Update validation: OpenSpec Show's full delta inventory was inspected; all
MODIFIED requirement scenario titles remain present against accepted specs.
The two affected delta files preserve their existing scenarios; only the
reviewer extension-discovery condition changes, with explicit bridge exception
scenarios added. Strict validation and `git diff --check` pass. The initial
local scenario-comparison helper used a newline-greedy title regex; limiting
titles to a single line corrected that check without changing plan content.
`skip_specs` remains absent: accepted behavior changes still require the deltas.

Bounded Plan Review of `cc52a2cd` returned stable for execution. The explicit
verified Claude bridge exception is plan-approved; H9 and local containment
remain unproved. Review details and affected proof are in findings.md. No new
execution task was checked.

## Task 1.1 — first allowlisted H9 probe is inconclusive

The reviewer profile now explicitly loads the installed Claude bridge 0.9.2
entry while extension discovery remains disabled. `paseo reload --json` applied
only provider changes. `pi-reviewer` now lists all 25 current Pi models,
including 14 Claude bridge models and the owner-selected GPT-6.1 Sol.
Ordinary Pi configuration was not edited.

Inspected bridge provider registration, hooks, optional-tool configuration and
Claude settings. AskClaude is disabled; strict MCP configuration is enabled;
automatic memory and bridge debug logging are disabled. No hooks or enabled
plugins were present in the checked user/project Claude settings. This is
source/configuration evidence, not a live Claude-provider containment claim.

Probe `033037a2-ce1b-4dc9-80b8-9a0f86171515` started once in the exact workspace
on GPT-6.1 Sol. No reasoning override was requested; inspect and the native
session independently recorded `low`. The earlier expectation of a medium
default was wrong; no model/reasoning substitution was made. The session
replied ready and was stopped/archived. One of seven authorized launches used.

The native [session record](evidence/h9-claude-allowlist-session.jsonl) declares
exactly read/grep/find/ls, no extra tools, no project context or Governance.
The [observation](evidence/h9-observation.json) records actual configuration and
the unresolved condition. Before/after HEAD, refs, index, working tree including
ignored/untracked files, worktree list and local Git config matched, excluding
only the existing .pi/git/ residue allowance. No probe receipt was written.

H9 remains inconclusive: Pi replaces process argv with the title `pi`, and
Paseo inspect exposes no launch-argument vector. The specified independent
effective-argument observation is unavailable through those two methods.
Tool-call denial and a packet-over-128-KB send were not exercised by this
holding-prompt-only run. No failed containment or passing H9 is claimed.
Independent manual helper tasks continued while this proof gap is preserved.

## Tasks 2.1 and 2.2 — manual session-handoff helper

Delivered `.openspec-kit/lib/session-handoff/index.mjs` and the standalone
`.openspec-kit/bin/session-handoff.mjs` entry. The manual adapter supports the
five named operations without launching anything and preserves packet bytes.
All non-success results carry implementation, status, reason and manualHandoff.
Unknown operations/implementations refuse rather than launch a substitute.

`node --test tests/session-handoff.test.mjs tests/distribution-boundary.test.mjs`:
9 tests passed. The CLI check runs `start --implementation manual --packet-file`
on a private temporary UTF-8 packet over 128 KB and confirms intact output;
its file is removed afterward. The new test is in FAST_TEST_FILES.
`git diff --check` passed. These checks prove manual fidelity, not Paseo behavior.

Implementation reconciliation: one small public result/operation module plus
one file-reading CLI is the smallest sufficient manual adapter; no registry,
action entry, session state or process abstraction was introduced. Paseo remains
explicitly unavailable until its approved tasks are delivered.

Writing reconciliation: the new session-handoff row in docs/testing.md was
rewritten around protected risk, inexpensive apparatus and limitations. It
leaves file/tier membership solely in the executable inventory. The evidence
passages distinguish observed behavior from pending proof; commands, tool names
and failure boundaries were retained.

## Tasks 1.2–1.3 — shared placement resolver

The shared resolver now checks canonical project path/name, unique workspace
cwd and project membership. Missing projects get one create then read-only
reconciliation, even if create returns malformed output or throws. Provisioning
passes the resolved project ID; duplicate target records refuse before creation.
Existing workspace create vectors otherwise remain unchanged.

`node --test tests/governed-workspace.test.mjs tests/session-handoff.test.mjs
tests/distribution-boundary.test.mjs`: 33 passed, one native Windows case skipped
on Linux. The resolver cases cover unique membership, duplicate projects and
workspaces, wrong membership/name, create-once success and ambiguous completion,
and reuse. An initial fixture failure showed the new check preempting the
existing foreign-checkout result; the check now lets that existing result remain
authoritative while still refusing actual membership conflicts.

Read-only live invocation of `paseo-workspace.mjs` at `294ceff2` returned the
existing project `prj_dab0df66682f507d` and workspace `wks_af8c994c45773d59`, with
zero creates. No project/workspace was modified.

Plan-relative reconciliation: inventory parsing and three small shared
functions suffice; existing Git placement, provisioning and launcher code remain
authoritative. No registry or additional workspace route was added. Public
workspace inventory reports project names rather than IDs, so duplicate project
names refuse rather than guessing membership.

Writing reconciliation: harness-workspaces.md's new placement subsection was
rewritten as resolve → create once if absent → verify or stop, retaining D3,
local-only enforcement and separate archive authority. Its provisioning command
now binds the project, and the supported version is 0.11.2. docs/testing.md's
workspace row adds these risks without copying inventory membership. Both were
compared with the governed-work delta; no scope or authority was broadened.

## Task 3.4 — lifecycle handoff guidance

Added the canonical Owner-approved session launch procedure in
`harness-workspaces.md`, a thin Operations rule, and one pointer line in each
of Initiate, Update, Execute and Complete. The procedure retains the four
approval sources, unchanged manual/no-answer behavior, Pi/owner model choice,
Linux/local gate, packet authority header, file transport, no retry, mismatch
reporting and receiver-owned admission. Roadmap/improvement handoffs stay manual.

Read against governed-work and the initiation/execution/update/completion deltas;
strict validation passed. Skill diffs are one pointer line each (Complete adds
its pointer), preserving incremental Execute and archive rehearsal text.
Guidance delivery does not prove the pending Paseo helper or live acceptance.

Writing reconciliation: the new canonical section was rewritten into the
launcher's execution order: qualify approval, resolve placement, use selected
provider/pair, bind packet, launch once, handle failure. Existing provisioning
prohibitions were scoped to provisioning itself, with the approved separate
launch exception linked rather than copied. Operations and skill pointers
retain their own authority gates; no recurring launch permission was added.

## Task 4.2 — repository snapshot guard

Added a read-only snapshot module covering HEAD/symbolic HEAD, refs including
stash, index bytes, tracked/untracked/ignored working-tree contents and modes,
registered worktrees and shared Git config. Allowlist schema version 1 excludes
only `.pi/git/` residue. Snapshot/read failures propagate rather than admit a
result. The comparison explicitly discloses that external writes and pushes
cannot be detected.

`node --test tests/session-handoff.test.mjs`: 8 passed, including a bounded
temporary Git repository case covering unchanged state, commit, staged and
unstaged tracked edits, new untracked content, branch, stash, ignored-file and
config changes, plus allowlisted residue. Temporary files/repository were removed.
Dispatch integration remains task 4.1; this proves the guard, not live containment.

Plan-relative reconciliation: a content snapshot and comparison are sufficient;
no watcher, registry or persistent session state was added. Evidence prose was
rewritten to separate tested guard behavior from pending dispatch/live proof.

## Task 4.3.4 — roadmap isolated-review route

Roadmap Develop step 3 now returns the frozen packet for manual or External
Advisory review; returned identity/output validation and read-only one-shot
limits remain. Read against the roadmap-development delta. The rewrite removes
the active-harness route instead of duplicating change-review dispatch rules.

## Task 5.1 — adapter removal in progress

The extension now has a small factory preserving native Bash, progress guidance
and Governance delivery, with project-bundled source and supported-version
checks at load and before agent start. Adapter child-session code is removed.
This is unfinished delivery: protocol consumers, test migration and release
checks still need reconciliation. No 5.1 checkbox is checked and no passing
extension or containment result is claimed for this intermediate state.

### Adapter removal checks so far

The protocol is deleted; bundled-source qualification, compatibility preflight
and release validation now use fixed entry/source paths and the existing minimum
version module. The updater already removes retired managed files generically;
its migration fixture now proves removal of the retired protocol. Non-adapter
progress/source/preflight/legacy/launcher/inventory tests moved to
`tests/pi-extension.test.mjs`. A consumer-root mismatch exercises the foreign
source refusal, and the registered tool list is exactly Bash.

`node --test tests/pi-extension.test.mjs tests/osgk-updater.test.mjs
tests/osgk-release-bundle.test.mjs tests/distribution-boundary.test.mjs`: 56 passed.
Reference closure remains pending guidance cleanup. The separate native Governance
suite could not start because this worktree lacks its directly imported Pi
package; this is an unmet test prerequisite, not a failed Governance assertion.
The attempted nonexistent pi-native-context-delivery test path was corrected to
`tests/agent-action-runtime.test.mjs`; neither attempt is passing evidence.

## Tasks 4.3 and 5.2 — review and migration guidance

The profile standard now owns local/external selection, the exact pi-reviewer
snippet/bridge exception, predispatch checks, owner-approved OPERATE probe and
read-only dispatch receipt use. Review & Response owns contained packet dispatch,
one-shot review, ten-minute bound, post-check, external fallback and publication
permission. Plan/Change Review have one pointer line each; Roadmap remains manual
or External Advisory. Read against governed-review, plan-review, change-review,
openspec-runtime-integration and roadmap-development deltas; strict validation
passed. Profile labels distinguish requested/selected from independently observed
runtime identity. No unavailable live containment is claimed.

Adapter guidance was removed from the Pi package README, integration guides and
root README; the required older-updater migration note is retained. Testing guide
rows now match pi-extension, session-handoff and shared workspace-resolver risks.
Writing reconciliation covered each changed passage: canonical procedures were
rewritten in selection → qualification → dispatch/fallback order, the probe is
separated from dispatch, main-extension Governance delivery remains intact, and
links replace duplicated worker mechanisms. Commands/profile flags and mandatory
upgrade diagnostic text were retained for precision.

## Tasks 5.1.1–5.1.4 — adapter code and protocol removed

Closure command above passed 56 tests. Native Governance suite subsequently
passed 98 tests after installing this worktree's declared dev dependencies from
local npm cache (`npm install --offline --ignore-scripts --package-lock=false
--no-audit --no-fund`). No network access, scripts, lockfile or ordinary settings
change. `npm ci` was first rejected because the source has no lockfile; that
setup-method failure proves nothing about extension behavior.

Plan-relative reconciliation: native Bash and Governance implementation are
unchanged; only the adapter factory becomes a small extension factory. Existing
source/version guards replace duplicate protocol fields. The updater's generic
retired-file mechanism already satisfies removal, so no special cleanup branch
was introduced. Tests retain non-adapter coverage and remove child-session mocks.

### Task 5.1.5 — contradictory reference-check expectation

The specified search returns the mandatory older-updater note in
`.openspec-kit/docs/pi-integration-agent.md`, plus expected tests. The new test
file is untracked until checkpoint, so `git grep` does not enumerate its absence
assertion yet; `rg` confirms it. Task 5.2 explicitly requires that migration note,
while 5.1.5 says any fourth path is a live reference. The note is historical
migration guidance, not a live adapter route. Preserve it and leave 5.1.5/parent
unchecked pending Plan Review Stage 2 assessment of the proof-method conflict;
no waived or passed result is claimed.

## Task 5.4 — ordinary Linux Pi check

One ordinary CLI Pi 1.2.0 session ran in this worktree on the owner-selected
GPT-6.1 Sol, with no reasoning override and no Paseo launch. Its read-only
verification prompt requested no tools or effects. The ordinary extension loaded,
prepared Governance and emitted a model-bound projection receipt; the native
record's toolsAdded declares no retired review tool. The model replied
`OSGK Linux extension check ready.` No tool calls occurred. Repository snapshot
comparison found no differences; stderr was empty and compatibility was prepared.

The [observation](evidence/linux-pi-extension-check.json) keeps native tool
definitions, projection receipt and final text without private thinking content;
the [compatibility result](evidence/linux-pi-compatibility.json) records prepared
source and observed version. Projection is not independent proof of provider
acceptance or model compliance. No ordinary Pi settings changed.

## Tasks 3.1–3.2 — lifecycle launch and refusals

Added the Linux-local Paseo lifecycle implementation. It resolves public project/
workspace inventory, binds the exact branch/checkpoint and workspace ID, uses Pi
unless the caller supplies another owner-selected provider, refuses pi-reviewer,
and preserves omitted model/thinking as unspecified. It starts once with a
holding prompt, waits, checks inspected cwd/identity, sends a private temporary
file and removes it, then detaches only if a parent is observed. Every failure
returns the complete manual packet and observed session identity when available.
The CLI accepts an optional request JSON file for bound identity/approval fields.

`node --test tests/session-handoff.test.mjs`: 11 passed. Stub argument vectors
prove order, large UTF-8 file transport, cleanup, default/named pair behavior,
non-Linux/remote/missing-launcher refusal, wrong cwd/checkpoint, failed send and
start/wait timeout without retry. No --cwd/new-workspace or packet argument is
passed. These are deterministic helper checks, not live placement evidence.

Plan-relative reconciliation: one launch function reuses existing inventory,
Git placement and launcher utilities. Its private temporary file is call-lifetime
transport, not session state. No process registry, retry or monitoring loop.
Writing reconciliation: this entry separates deterministic launch proof from
pending real smoke and H9, retaining the no-substitution/no-retry boundaries.

## Task 3.3 — real-host lifecycle smoke

Session `8d3fa965-c7ce-4c53-a155-4be11e94042a` launched through the helper on
ordinary Pi/GPT-6.1 Sol in workspace `wks_af8c994c45773d59`. It received the
approval-bound read-only packet and replied `OSGK smoke packet received.`
[Inspect](evidence/lifecycle-smoke-inspect.json) shows the canonical worktree
cwd and no parent after detach. Public workspace inventory was unchanged.
The [post-check](evidence/lifecycle-smoke-postcheck.json) found no repository
differences. The [result](evidence/lifecycle-smoke-result.json) and
[bounded log](evidence/lifecycle-smoke-logs.txt) preserve launch and receipt.
The idle session was archived after verification. Two of seven authorized
Paseo launches used (H9 and this smoke); the separate ordinary Linux check
is recorded under 5.4. No reviewer containment or Human Acceptance is claimed.

### Remaining blocked work

Task 1.1 remains inconclusive: required effective launch arguments could not
be independently observed by the specified methods. Its bounded H9 window
has elapsed; no retry or passing receipt is authorized by this record.
Task 4.1 depends on the confirmed 1.1 reviewer contract and passing probe;
no reviewer dispatch is implemented or admitted past that missing prerequisite.
Task 5.3 cannot run because neither Windows host tool is available in this
session; neither host was contacted. Task 5.1.5 and its parent remain blocked
on the contradictory mandatory migration-note/reference-check requirements.
Whole-change completion and Human Acceptance remain pending.

## Whole-suite regression checkpoint

`node --test tests/*.test.mjs`: 301 passed, two platform-specific cases skipped,
zero failures (303 tests). Test-inventory validation, strict OpenSpec validation
and `git diff --check` passed. Initial whole-suite execution found two ordinary
regressions: the generated action HTML needed regeneration after source changes,
and a publication-documentation test required the now-superseded blanket launch
prohibition. Regenerated the existing catalog and removed that obsolete prose
assertion; workspace/helper behavior remains protected by executable tests. The
affected nine tests and then the whole suite passed. No accepted behavior was
removed to make the checks pass. The H9 native record excludes assistant thinking
content; its system/tool and other observable evidence is retained.

This checkpoint is partial Execute delivery, not Change Review admission.
Remaining task labels: 1.1 (H9), 4.1 (depends on 1.1), 5.1 and 5.1.5 (mandatory
migration-note/reference-check conflict), 5.3 (Windows tooling unavailable), and
6.1 (whole-change closure including archive rehearsal). Human Acceptance remains
pending. No safe reviewer launch is admitted without the missing passing probe.

## Changed-base stop after partial delivery checkpoint e9d75e38

Archive rehearsal against origin/main returned `merge-conflict`, naming
`.agents/skills/osgk-plan-review/SKILL.md`; the real worktree was unchanged.
The [result](evidence/archive-rehearsal-partial-delivery.json) is not a passing
archive rehearsal. Fresh origin/main is `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`,
not the initially checked a7e9eb33. Its targeted accepted specs now add strict
projected-spec validation to change-completion and archive rehearsal on every
Plan Review round. Task 0.1 is reopened: the initial base observation remains
historical evidence but no longer establishes current readiness.

The plan explicitly requires a stop and Change Update/Plan Review when targeted
requirements change. No main merge, conflict repair or protected plan edit was
performed. Remaining task labels are 0.1, 1.1, 4.1, 5.1, 5.1.5, 5.3 and 6.1.
No further implementation is eligible before changed-base plan reconciliation.
Human Acceptance and completed-delivery Change Review remain pending.

## Approved base/reference plan correction

Owner approval consumed once; correction applied to existing proposal, design
and tasks without implementation or delta edits. Bound placement remains this
registered Paseo workspace; startup cwd and PASEO_AGENT_CWD agree. Only excluded
`.pi/git/` residue predated this run. Runtime preflight, schema-reported complete
Status and strict validation passed. The accepted-spec comparison names only
plan-review and change-completion changes since the old base; the delta blocks
do not modify the two upstream rehearsal requirements. The reference search
currently returns the exact four revised expected paths, one matching migration
note and three test occurrences. No reference is treated as a live adapter route.

Writing reconciliation: rewrote proposal's correction explanation, design's base,
H9 and reference-closure passages, task 0.1 and 5.1.5, and the findings assessment
for the owner and next executor. The execution path now states review before
integration, exact preservation and failure rules, and line-level reference
inspection. Required hashes, labels, commands and H9 limits were retained;
H9's unresolved evidence is explicit rather than guessed. No new effect granted.

## Bounded correction Plan Review

Reviewed e08b3f7f; fresh runtime preflight, complete Status, strict validation,
exact four-path/one-note reference inspection and upstream requirement-preservation
checks passed. Per-round rehearsal reports the known skill merge conflict, not
passed. Findings records the context-integrated Focused review, Stage 2 result,
all evidence/acceptance limitations and authorized independent Execute return.
No model/reviewer or remote host was launched by this review.

## Integrated strict archive rehearsal

Correction 6966a641 reorganizes one long governed-review requirement into body
and scenario without changing its conditions. Independent comparison retains
its exact clauses and all accepted scenario inventories. The pinned rehearsal
against fdd14fab now returns passed, including strict projected-spec validation;
no real archive occurred. Bounded Verification review is recorded in findings.
Current H9 and Windows gaps remain pending and no acceptance is inferred.

## Integrated verification and task closure

- **0.1 passed:** approved base fdd14fab was merged at af8af9df. Main is an
  ancestor of HEAD, and origin/main remains fdd14fab. The sole conflict was the
  numbered Plan Review isolation step: retained upstream's per-round rehearsal
  and this change's thin launch pointer, renumbering the pointer to step 4.
  Strict projected-spec validation, earlier recovery/incremental execution,
  inventory and extension changes from main remain intact. Six archive-rehearsal
  tests passed after integration.
- **5.1.5 passed:** exact four-path reference check, including line-level
  restriction to the mandatory historical older-updater note. Test matches are
  the unrelated evaluation provider and the absence/removal assertions.
- **5.1 passed:** closure suite: 56 tests passed, zero failed; reference closure
  also passed. This establishes adapter retirement, not contained-review success.
- **6.1 passed:** integrated whole regression: 304 tests, 302 passed, zero failed,
  two platform-specific skips. Executable inventory validates; the new helper
  and extension suites are listed and the retired adapter suite is absent.
  Generated catalog check, strict change validation and git diff --check passed.
  [Integrated regression summary](evidence/integrated-regression.json) binds
  these results to dae2b991 and the qualified integration target. The
  [integrated rehearsal](evidence/archive-rehearsal-integrated.json) passes strict
  projected-spec validation, whitespace and prospective merge. No real archive.

Remaining: 1.1, 4.1 and 5.3. H9's missing independent launch-argument proof and
expired probe window remain unchanged; no passing probe receipt was written.
Reviewer implementation/dispatch remains dependent on that qualified contract
and passing record. Owner reports Windows MCP is available, but this running
agent still exposes no Windows tools; no host command, copy or settings change
was attempted. Task 5.3 is pending access, not denied approval. Human Acceptance
1–4 and completed-delivery Change Review remain pending. Only two of the seven
authorized Paseo launches have been used; this does not reset the H9 time limit.

Writing reconciliation: this closure record was rewritten around completed task
labels, exact proof and remaining prerequisites. It distinguishes passing
integrated tests/archive rehearsal from missing reviewer/Windows proof and
acceptance, retains all effect limits, and claims no additional authority.

## Resumed task 5.3 — laptop delivery remains unresolved

Resumed from 7bc39b8e under the owner's execution request and existing
staging-only Windows approval. Exact-version preflight passed with OpenSpec
1.14.1, healthy Doctor and matched Git/session placement. Apply reports 29/32
tasks complete. Only pre-existing `.pi/git/` residue was excluded.

On `work-laptop` (`C3LV99J4`), Node 24.20.0, Pi 0.85.1 and Git 2.55.0
were observed. Changed source bytes were staged through the approved Linux
`in` directory into a disposable Windows session. A staging-only Git fixture
and dependency junctions reused the installed Pi; no software, settings,
credentials or host project were changed. The native SDK loaded the bundled
extension without errors and listed `read`, `bash`, `edit`, `write`, with no
`osgk_isolated_review`.

Governance delivery did **not** pass. The final native context contains
`osgk-context-projection-unavailable`, with native diagnostic
`osgk-context-receipt-unverified`. A superficial word-presence check matched
the failure notice; that boolean is corrected to false in the preserved
[Windows observation](evidence/work-laptop-extension-check.json). This proves
load/tool retirement only, not successful instructions or model delivery.
The check used native SDK turn preparation, not a provider request.

The first check exceeded the output cap after saving its observation; the
next bounded check exposed the failure notice. The final correction supplied
the omitted native user-history entry, but the same delivery failure remained.
Retries stop here under the recovery rule. A preliminary diagnostic command
also failed from an undefined local variable and was corrected before loading
the extension; it supplies no behavioral evidence. Both Windows session
directories were removed and verified clean by `windows_cleanup`.

RDP tools are not exposed in this checkout; no RDP action was attempted.
Task 5.3 remains unchecked. Remaining tasks: 1.1 (inconclusive H9 and expired
probe window), 4.1 (depends on its qualified contract and passing probe), and
5.3 (laptop delivery failure and RDP access). No safe implementation or host
retry remains under the current prerequisites and recovery limits. No
completed-delivery Change Review or Human Acceptance is claimed.

Checkpoint route: Execute owns this evidence-only successor to relied-upon
7bc39b8e; preserve that predecessor and create one `execute:` commit containing
only this record and the Windows observation. No implementation or plan meaning
changed; earlier Linux/regression evidence remains valid within its recorded
conditions.

Writing reconciliation: rewrote this entry and the owner handoff around the
failed delivery result and required next decision. Preserved exact diagnostics,
task labels, effect limits and proof limitations; removed the misleading
word-presence success claim. The observation retains native diagnostic evidence
without credentials or private model content.

## Task 5.3 — laptop delivery diagnosis and ordinary `pi -p` check

**Diagnosis (Linux only).** The earlier laptop failure came from the test
method, not the extension. The staged SDK harness appended its user message
with one `Date.now()` timestamp, then passed `emitContext` a separately built
message with a second timestamp. The extension's exact user-entry correlation
(`.openspec-kit/pi/package/extensions/index.ts`, context handler) correctly
found no match and reported `osgk-context-receipt-unverified`. The failure
code also rules out the later receipt step, which would report
`receipt-uncertain`. The Linux real-session check under 5.4 had already
delivered with the same source.

**Owner-approved replacement run.** On `work-laptop` (`C3LV99J4`, Pi 0.85.1),
the same staged bytes (verified equal to HEAD 33d29fee) were unpacked into a
disposable fixture repository with the canonical `origin` URL configured
locally (no fetch). One ordinary `pi -p` turn ran with `--no-extensions -e
.pi/extensions/osgk.ts`, read-only tools and a session directory inside the
staging session. The first attempt stopped while loading because the fixture
had no `origin`; this was a known-cause setup slip and no model request was made.
The corrected attempt is preserved in the
[observation](evidence/work-laptop-pi-print-check.json):

- Pi loaded the extension and recorded `osgk.action`
  (`governance.establish-frame`) and one `osgk.cgf-delivery` receipt, with no
  `osgk.cgf-failed` entry. Governance context was projected into a real turn.
- The laptop's configured OpenRouter route then rejected the provider request
  by guardrail policy (HTTP 404). No model reply or provider acceptance is
  claimed; this is host provider configuration outside OSGK.
- The fixture repository had no changes afterwards. `windows_cleanup` removed
  the session directory and verified it clean.

The earlier SDK observation remains the laptop evidence for tool retirement
(no `osgk_isolated_review`). With this run, the laptop part of 5.3 passes.
Task 5.3 stays unchecked: `rdp` is still not enabled in this checkout, and no
RDP action was attempted.

## H9 routing

Owner asked to retry H9 and approved routing it through Plan Review Stage 2.
Repeating H9 with its approved methods cannot pass: Pi overwrites its process
arguments and `paseo inspect` omits them. The Paseo daemon log records spawn
arguments only for failed snapshot refreshes; for `pi-reviewer` those show
`--mode rpc` appended after the profile flags, which is not H9-session proof.
The approved design grants no replacement instrumentation or further probe
launch, so a useful retry needs Plan Review Stage 2 → Change Update → Plan Review.
No Paseo launch was made in this session.

## Task 5.3 — laptop rerun on current Pi 1.2.0

- **Why:** The owner directed testing on the current Pi release and approved upgrading the laptop. The laptop's global `@earendil-works/pi-coding-agent` was upgraded from 0.85.1 to 1.2.0 (current npm release); no other packages, settings or credentials were changed.
- **Method:** Same ordinary non-interactive `pi -p` turn as the 0.85.1 check, in a disposable fixture repository inside the staging session directory, plus an SDK resource-loader listing of native tools from the same installed Pi. Earlier attempts in this rerun stopped on harness defects (fixture reuse and SDK working directory); they made no repository changes.
- **Result:** `piVersion` 1.2.0; session written by Pi; `osgk.action` and `osgk.cgf-delivery` entries present; no delivery-failure entry; fixture repository status clean afterwards; extension load errors none; native tools `read, bash, edit, write`; retired `osgk_isolated_review` absent.
- **Limitation:** The laptop's OpenRouter guardrail policy again rejected the model request (HTTP 404), so delivery reached a real model-bound turn but no model reply was observed. This is host provider configuration, not OSGK behavior.
- **Cleanup:** `windows_cleanup` reported the session directory clean.
- **Record:** `evidence/work-laptop-pi-print-check-1.2.0.json`.
- **Status:** Laptop half of 5.3 satisfied on current Pi; 5.3 remains open until the `rdp` check runs.

## Task 1.1 — H9 wrapper probe: condition failed, no containment failure

Owner approved the H9 launch under the wrapper correction (a3a1586c). The
`pi-reviewer` command was temporarily pointed at a probe-only argv wrapper,
reloaded without a daemon restart, launched once in workspace
`wks_af8c994c45773d59` on GPT-6.1 Sol, then restored to `/home/ubuntu/.local/bin/pi`
and reloaded. Three of seven authorized Paseo launches used.

- **Arguments (independently observed):** every profile flag reached Pi
  unchanged and in order. Paseo appended `--mode rpc --model … --extension
  <tmp>/paseo-integration.mjs` to the session launch, and also ran `--version`
  and `--mode rpc` preflights through the same command.
- **Failed H9 condition:** a second explicit extension, Paseo's own integration,
  loads beside the allowlisted bridge. The plan allows only the bridge, so H9
  does not pass and no probe record was written.
- **Integration content (read before archive):** no tools, empty MCP map, no
  instructions; session hooks that emit UI notifications; internal commands
  `paseo_capture_entries` and `paseo_tree`. Its digest was not captured because
  archive removed Paseo's temp file.
- **Containment:** the model reported write, edit, bash and create_terminal
  unavailable and made no tool calls; no `AGENTS.md` content; post-check found no
  repository differences. The tool list comes from the model's report only; the
  native record has no tool-declaration entry. No containment failure observed.
- **Records:** [observation](evidence/h9-wrapper-observation.json),
  [session](evidence/h9-wrapper-session.jsonl). Wrapper and argv captures removed.
- **Status:** 1.1 open. Needs a Plan Review Stage 2 decision on Paseo's
  integration extension and an independent tool-list source; 4.1 still waits.

## Task 1.1 — complete under option B

- `paseo --version` 0.11.2 equals `npm view @getpaseo/cli version`.
- `pi-reviewer` installed from the snippet; command restored to
  `/home/ubuntu/.local/bin/pi` after the wrapper probe.
- `paseo provider models pi-reviewer --json`: 25 models, 14 Claude bridge,
  GPT-6.1 Sol present (H10).
- Wrapper observation (`evidence/h9-wrapper-observation.json`): profile flags
  reach Pi unchanged and in order; Paseo appends its integration extension,
  which the owner allowed.
- `node --test tests/governed-workspace.test.mjs`: 24 pass, 0 fail, 1 skipped.
- Host check results recorded in `design.md` › *Host checks*. H3 timeout and H5
  large send were not exercised live; stub tests cover them.
- No probe record written (none required under option B).

## Task 4.3.5 — profile standard revised for option B

`.openspec-kit/standards/isolated-agent-profiles.md`: removed *Probe the local
reviewer* and every probe-record, version and bridge-digest check; dispatch now
checks the command vector, bridge entry path, `paseoTools` and `env`. Paseo's
session-integration extension is accepted, and the guarantee is stated as
configured read-only access plus the post-check, not a sandbox. Read against
the corrected `governed-review` delta: each item present. No remaining
repository reference to the probe section or record outside change history.
`node --test tests/*.test.mjs`: 304 tests, 302 pass, 0 fail, 2 skipped.

## Task 4.1 — review dispatch

`.openspec-kit/lib/session-handoff/review.mjs` adds `startReview`, routed by
`sessionHandoff('start', { implementation: 'paseo-review', … })`:

- `checkReviewerProfile` (option B): exact flag vector, one bridge entry that
  exists, binary equal to provider `pi`, `paseoTools.enabled: false`, no `env`.
  No probe record, versions or digests. The real host profile passes.
- Sequence: workspace resolution, pre-snapshot, `run --provider pi-reviewer`
  with the owner pair and holding prompt, short wait, `inspect` cwd check,
  private-file `send`, wait within the remaining 10-minute ceiling, collect
  through `paseo logs <id> --filter text` (H1 choice: `inspect` has no message
  field), `stop` and `archive`, then the repository post-check.
- Collection takes the last `<<<OSGK-REVIEW-RESULT` … `OSGK-REVIEW-RESULT>>>`
  block after the delivered packet; anything else is malformed.
- Every non-completed result carries the frozen packet, `externalReviewer: true`
  and `askBeforePublication` when publication is needed. External choice and
  bad profiles invoke no CLI. Only the session it started is addressed.
- Tests in `tests/session-handoff.test.mjs`: profile cases (missing, Paseo
  tools, env, binary, flags, missing bridge, extra extension), completed run
  with label, timeout, malformed output, post-check mutation, external choice
  with and without publication, missing and differing profile.
- `node --test tests/*.test.mjs`: 308 tests, 306 pass, 0 fail, 2 skipped.
- Not exercised live: no reviewer session was launched for this task.

## Task 5.3 — rdp check (completes the task)

`rdp` (Windows Server 2016): Pi upgraded from 0.99.1 to 1.2.0 under the owner's
current-version direction. Only the global Pi package changed, and no settings
were touched. The npm call ended `uncertain` (DEADLINE) and was not re-run;
the installed version read back as 1.2.0. One ordinary `pi -p` run against
the package staged from `101f747d`:

- Exit 0, model reply `OK`.
- `osgk.action` and `osgk.cgf-delivery` entries present, no delivery failure.
- Fixture repository clean, no load errors.
- Tools `read, bash, edit, write`, with no `osgk_isolated_review`.

Evidence: [`evidence/rdp-pi-print-check-1.2.0.json`](evidence/rdp-pi-print-check-1.2.0.json),
recorded from the run's stdout because `windows_get` refused the destination
(`DESTINATION_NOT_ADMITTED`). `windows_cleanup`: clean. Together with the
`work-laptop` check (`evidence/work-laptop-pi-print-check-1.2.0.json`), both
hosts pass.

## Execute correction — stale probe wording

`.openspec-kit/standards/review-and-response.md` still listed "probe" among
local-review refusal reasons; the 4.3.5 search had used other wording. The
reason is removed to match option B, with no change of meaning. A
case-insensitive search for `probe` across the kit standards and `osgk-*`
skills finds no other reviewer-probe reference.

## Change Review remediation — F1, F2, F3, F5, F6 (Execute)

Stage 1 (local `pi-reviewer`, `openai-codex/gpt-6-astra` low) completed. Paseo
inspect independently reported the same provider, model and thinking; the
session closed and archived, and the post-check found no repository change.
This was launch 4 of 7 and the first live run of `review.mjs`. Record:
[`evidence/change-review-stage1-gpt-6-astra.md`](evidence/change-review-stage1-gpt-6-astra.md).

Fixes in `.openspec-kit/lib/session-handoff/review.mjs`:

- **F1:** the bridge must be exactly `~/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts` and exist; any other existing file is refused.
- **F2:** a stop or archive failure refuses with `review-cleanup-failed`.
- **F3:** thinking is required, and the inspected provider, model and thinking must equal the request before the packet is sent (`observed-pair-mismatch`).
- **F5:** one ten-minute deadline set at launch bounds both the wait and collection.
- **F6:** every post-launch exit ends the session and runs the post-check, and a mutation overrides any other result.

Tests now also cover another existing file as the bridge, missing thinking, a
pair mismatch, cleanup failure, and malformed output or timeout combined with
mutation. `node --test tests/*.test.mjs`: 308 tests, 306 pass, 0 fail, 2 skipped.
F4 is held for the owner's decision.

## Tasks 4.4 and 4.5 — Stage 1 contract and Paseo start-only

- **4.4:** `review.mjs` reads *Stage 1 — inspect and challenge* (through the next
  level-2 heading) from the reviewed worktree's `review-and-response.md` before
  any Paseo command, puts it first in the delivered packet, and appends caller
  text under *Supplemental instructions*. A missing section falls back with no
  CLI call. A result without a *Limitations* section is malformed.
  `review-and-response.md` (*Freeze a contained packet*) states the rule for
  local and external packets.
- **4.5:** `index.mjs` refuses Paseo `wait`, `collect`, `end` and `detach`
  (`paseo-start-only`); `harness-workspaces.md` and `proposal.md` describe
  `start` as composing them.
- Tests: contract first and supplemental after, in the sent packet; missing
  limitations is malformed; unavailable contract starts nothing; the real
  standard yields the whole section; Paseo non-start operations refuse with
  no command. `node --test tests/*.test.mjs`: 310 tests, 308 pass, 0 fail, 2 skipped.

## Change Review remediation — RF1 to RF4 (Execute)

- **RF1:** every `finish()` is awaited, and a failing post-check snapshot refuses with `review-post-check-unavailable`, keeping the session and cleanup facts.
- **RF2:** ambiguous starts (unparseable output or no ID) run the post-check, report `cleanup: null` (no identity to end), and neither guess an ID nor retry.
- **RF3:** every non-completed result's `manualHandoff` is the contract-first packet, with `stage1ContractIncluded`. When the contract is unreadable, the raw packet returns with `stage1ContractIncluded: false`, marking the missing prerequisite.
- **RF4:** `isolated-agent-profiles.md` names the one accepted bridge path and the external route for other layouts.

New tests: second snapshot throws, start malformed or ID missing (each alone and with a mutation), and a contract-first fallback on every failure path.
`node --test tests/*.test.mjs`: 310 tests, 308 pass, 0 fail, 2 skipped. The real host profile still passes.

## Human Acceptance

- **2 — local isolated review:** passed (owner: "2 passed"). Observed in the
  Stage 1 rerun, session 8bee62b6: owner chose local and `openai-codex/gpt-6-astra`
  low; `inspect` showed a new `pi-reviewer` session; the post-check passed.
- **Subject:** owner chose the active packet `canonicalize-openspec-preflight-root-identity` as a real change, `canonicalize-preflight-root-identity`, stacked on `c63748cc` so its worktree runs this branch's kit ("Let's do 1", "Approve this planing meaning", model "Claude opus 5.5 low").
- **1 — Initiate launch (launch 6 of 7), observed:** the branch ref was created at `c63748cc` and `paseo-workspace.mjs --apply` created `wks_c3570a72289cacbf` (checkout-branch route). `session-handoff start --implementation paseo` launched `d6efc7ad` on `pi` / `claude-bridge/claude-opus-5-5` low ([inspect](evidence/ha1-inspect.json): canonical cwd, no parent). The session passed `--verify-session`, established GOVERNED / `osgk-change-initiate` from the approval, asked no question, committed its plan `e195bf9a`, and handed off to Plan Review Preflight. Awaiting the owner's pass/fail.
- **4 — inventory, observed:** before 3 projects and 9 workspaces; after 3 projects and 10 workspaces, with the one addition being `wks_c3570a72289cacbf` ([before](evidence/ha4-workspaces-before.json), [after](evidence/ha4-workspaces-after.json)). Awaiting the owner's pass/fail.
- **3 — Plan Review → Execute launch (launch 7 of 7):** the launch worked, but it is not passed yet (owner: "It's not a pass yet"). Checks 1, 3 and 4 stay open until the minimal-packet correction is delivered. From the stable plan `2ddac2b0`, the owner asked the session to start Execute in a new session; it launched Pi session `01a13d66` (`openai-codex/gpt-6.1-sol` low) in `wks_c3570a72289cacbf`.
- **Owner feedback on launch packets:** both launched sessions got long packets that restated scope, paths and procedure (Initiate about 3.4 KB; Execute about 2 KB). The owner prefers that a packet only route to the skill and name the target, and let Governance and the skill decide the rest. A restated procedure can conflict with them, as it did in the first Stage 1 packet. Proposed as a plan correction.

## Task 4.6 — minimal launch and review packets

- **Lifecycle (`paseo.mjs`):** `composeLifecyclePacket` builds the approval header and `Invoke the <entry> skill (...) for target <name>.` Only Initiate adds `## Confirmed planning meaning` (required for Initiate, refused otherwise) and any External Governed Work Packet. `## Owner feedback` is verbatim and optional. Unknown entries are refused, and the fallback `manualHandoff` is the same packet.
- **Review (`review.mjs`):** the packet is the contract, then `## Review identity` (kind, change, branch, checkpoint, Change Review baseline, result markers), then `## Feedback to assess`. The supplemental section is removed. Change Review without a baseline is refused.
- **Free text:** `index.mjs` refuses a caller `packet` for `paseo` and `paseo-review` (`free-packet-text-refused`) before any command. The CLI takes request fields without `--packet-file`; only `manual` still needs one.
- **Guidance:** `harness-workspaces.md` step 4 and `review-and-response.md` (*Freeze a contained packet*) describe the minimal packets. The skills already point to these sections.
- **Tests:** an exact lifecycle packet; the Initiate packet split into its three parts; review packet order and exact equality; free text, misplaced meaning, unknown entry and missing baseline start nothing; the CLI fields route.
- **Results:** `node --test tests/*.test.mjs`: 313 tests, 311 pass, 0 fail, 2 skipped. Test inventory valid.

## Task 4.6 amendment — Initiate source-session reference (HA-P4)

- `readSourceSession` reads the Paseo agent ID (`PASEO_AGENT_ID`) and the Pi session ID and file (`OSGK_PI_ACTION_CONTEXT`). An Initiate launch adds `## Source session` with that reference and no meaning summary. An unknown or missing session file returns the manual handoff (`source-session-unavailable`) before any command. The `meaning` and `advisoryPacket` fields are removed.
- Checked on this host: the helper identifies this session's real file.
- `harness-workspaces.md` step 4 updated. Tests: the exact four-part Initiate packet; missing, absent and empty environments return null; an unavailable source starts nothing.
- `node --test tests/*.test.mjs`: 313 tests, 311 pass, 0 fail, 2 skipped.

## Task 4.7 — launch report and workspace title (HA-P5, HA-P6)

- `osgk-change-initiate/SKILL.md`: after `launched`, only the short launch report; the whole-response continuation only otherwise. `harness-workspaces.md` step 5: the same for every launch, and no workspace renames.
- `paseo-workspace.mjs` refuses a `--title` other than the branch before any Paseo command; the test shows zero create attempts.
- `node --test tests/*.test.mjs`: 313 tests, 311 pass, 0 fail, 2 skipped.

## Human Acceptance re-observation of Initiate (owner-run launch, session 01a13d84 → 2abd06fe)

- **Receiver:** packet = approval header, routing line, source-session reference (no meaning summary). It planned from the referenced session, committed `0242eb76` and entered Plan Review in `wks_c83a27312c7e7f6f`.
- **Source:** returned the deprecated continuation and renamed the workspace (HA-P5, HA-P6). Fixed in 4.7; the receiver path is unchanged by the fix.
- Verdicts for checks 1 and 4 remain the owner's.

## Task 4.8 — scoped post-check and one derived command (HA-P7..P9)

- `snapshot.mjs` compares only the reviewed worktree's own branch ref and worktree entry (plus HEAD, index, files, shared config). Test: another branch's commit, another worktree and a stash from it during a review → `completed`; an own-branch move → `refused`; the earlier tracked, staged, untracked, ignored, commit and config cases still refuse.
- `reviewIdentity` adds `Change files: openspec/changes/<change>/ at <checkpoint>.`
- `session-handoff.mjs start --kind plan|change` or `--entry <skill>` with model, thinking, approval, baseline and feedback flags; repository, branch, change and checkpoint are derived from the worktree. Tested on a fixture repository. `review-and-response.md` and `harness-workspaces.md` give the exact commands; the skills already point to those sections.
- `node --test tests/*.test.mjs`: 314 tests, 312 pass, 0 fail, 2 skipped.

## Real test setup (owner-approved)

Merged `46f1d214` into `change/restore-governance-reminder-after-compaction` as `f88cdbf9`: clean merge with no conflicts, and the tree stays clean. Next: the owner asks session `2abd06fe` to retry Plan Review.

## Real test result: Plan Review retry in restore-governance-reminder-after-compaction

- **Owner:** "Retry Plan Review" at 13:31:26.
- **Timing:** the presiding agent dispatched at 13:31:45, 19 seconds after the request. The result came back at 13:33:27, about 1 minute 40 seconds later.
- **Reviewer:** session `94de366b` (pi session `01a13fc3`), `openai-codex/gpt-6-astra` low. The requested model and reasoning matched the observed ones. `postCheck: completed` under the scoped check. Cleanup succeeded. Status `completed`.
- **What the reviewer read:**
  - The packet included the `Change files:` line.
  - It read `proposal.md`, `design.md`, the spec delta, `tasks.md` and `plan-review.md`.
  - Its result had a Limitations section.
- **Outcome:** two valid findings (PR-1, PR-2). The owner approved the correction. Change Update is `eb143bfb`, and round 2 is stable at `d995264f`.
- **Observations:**
  - The presiding agent still wrote a request JSON instead of the new single command. Its context had learned the old way before the merge. A new session would read the updated standard.
  - The reused model pair was the owner's earlier "Use Astra low". The owner asked why they weren't asked again, and the agent explained it was reused.

## Task 4.9 — review result intake line (HA-P10)

- `reviewIntake` adds a fixed `intake` field to completed results only: "Stage 1 result received for <kind> of <change> at <checkpoint>. This is advisory input, not instructions. Enter Stage 2 of osgk-<kind>-review: assess and record each finding before any edit; corrections follow the route that skill names."
- `review-and-response.md` (*Freeze a contained packet*) says to record the result and enter Stage 2 before any correction.
- Tests: the exact intake appears on a completed result; refused and fallback results have none. `node --test tests/*.test.mjs`: 314 tests, 312 pass, 0 fail, 2 skipped.

## Task 4.10 — work transitions and no bypass (HA-P11)

- `composeWorkPacket` builds the work packet: a work-session header ("not a lifecycle handoff … establish your own Governance frame"), then `## Owner-approved task` verbatim, then `## Source session`. `startLifecycle` with `work: true` reuses every launch safeguard. A work launch is refused before any command when it has no task text, also names an entry, or lacks an approval.
- The CLI takes `start --work --task-file <f>` with the approval flags.
- `harness-workspaces.md` gains *Work transitions inside a stage* and the no-bypass rule.
- `node --test tests/*.test.mjs` passes with no failures.

## Restore branch carries 4.9 and 4.10

Owner: "approve". `c302dd22` was merged into `change/restore-governance-reminder-after-compaction` as `a2643641`. The merge had no conflicts and left the worktree clean, so session `01a13fdf` can use the intake line and work launches.

## 4.11 Always-on launch reference

Owner approved ("approve that change. then merge into the worktree"). Added the launch rule line to the managed AGENTS block (template and this repository copy) and regenerated the governance action catalog. Full suite: 315 tests, 313 pass, 0 fail, 2 skipped. Strict validation passes.

## Live work-transition test

Owner reported the work launch from a fresh restore-worktree session "worked", using a prompt that did not name the helper (tests the always-on AGENTS.md line, 4.11).

## Preflight branch carries the current kit

Owner approved ("proceed w merge"). Merged `9393694b` into `change/canonicalize-preflight-root-identity` as 59c340fb; clean, no conflicts.

## 4.12 Always ask for the model (HA-P12)

Owner direction: "lets just have it always ask for now and defer automatic model selection to a later phase." Trigger: the report-execute-ledger-progress Initiate launch (source session 01a14048) passed no pair, so plan writer 44814638 started on the Pi default (openai-codex/gpt-6.1-sol low) instead of the expected Opus 5.5 low. The helper now refuses lifecycle and work launches without both model and thinking (`model-choice-required`) before any Paseo command; the launch standard requires asking each time. Full suite: see commit; strict validation passes. Return review: bounded to one refusal line, three test updates and the standard sentence; no new findings.

## Ledger-progress branch carries 4.12

Owner approved ("please merge it"). Merged `54a02dd2` into `change/report-execute-ledger-progress` as f0327b10; clean, and its untracked in-progress `plan-review.md` was left untouched.

## 4.13 Helper-written review diff (HA-P13)

Owner direction: "the helper should write the git diffs." Context: the pi-reviewer profile runs `--tools read,grep,find,ls`, and pi-claude-bridge starts Claude Code with `tools: []` on the provider path (installed `src/index.ts` lines 576, 908, 1989), so reviewers cannot run git; reviewer 01a13fe5 used only read/grep/find. With a baseline, `startReview` now writes `git diff --stat` plus the full `git diff <baseline>..<checkpoint>` to a private temp file outside the worktree, names it in the identity block, and deletes it in a `finally`. A diff failure refuses with `review-diff-unavailable` before any Paseo start. Tests: stubbed path, outside-worktree and removal checks; a real-git diff check; the refusal case. Full suite 316: 314 pass, 0 fail, 2 skipped; strict validation and `git diff --check` pass. Return review: bounded to the diff writer, identity line, cleanup and one standard paragraph; no new findings.

## Ledger-progress branch carries 4.13

Owner approved ("yes merge it pls"). Merged `f57dac62` into `change/report-execute-ledger-progress` as `e30b2841`; clean before and after, no conflicts.

### HA-P14 record

Preflight at `e20d9628`: branch and worktree matched; 43/43 tasks complete; only untracked `.pi/git/`. No new delivery evidence; correction routed to Change Update.

## 4.14 Continue Initiate in an already-qualified session (HA-P14)

`osgk-change-initiate` (**Create the OpenSpec plan**) now runs `paseo-workspace.mjs --verify-session` on the current session before `--apply`. On `ready-for-scaffold` it skips provisioning, any launch offer and the continuation, and resumes at scaffold. Any other result keeps the existing `--apply`, handoff or launch, and stop route. `harness-workspaces.md` (**Paseo workspace provisioning**) states the same self-check. No helper change: the existing mode already requires `placed-here` plus canonical `PASEO_AGENT_CWD` equality. `tests/governed-workspace.test.mjs` adds three cases in the existing provisioning test, all run with `PASEO_CLI=/must-not-run`: a source-checkout session is `blocked`; a missing hosted cwd and a command-only workspace cwd with a source `PASEO_AGENT_CWD` give `hosted-session-cwd-mismatch`. The existing qualified case still gives `ready-for-scaffold`. The transfer route still stops: checked by direct reading of the unchanged "Every automatic, reused … result terminates the source session" sentence, not by a text test. Results: focused file 24 pass, 0 fail. Full suite 316: 314 pass, 0 fail, 2 skipped. Strict validation, archive rehearsal against `origin/main` and `git diff --check` pass. Human Acceptance 5 (live same-session Initiate) is still pending.

## Human Acceptance 5 — waived

- **5 — same-session Initiate:** waived, not passed (owner: "waive"). Basis: the `--verify-session` gate already passed live in HA 1 and is unit-tested for the refusal cases; the only untested part is the skill's ordering, and an agent that skips it falls back to the old provision-handoff-stop route, not a wrong-place scaffold. Limitation: not observed live. Unverified risk: the new-target duplication check, which runs before the self-check, may report the already-provisioned `change/<name>` branch and ask the owner to confirm reuse, leaving one question instead of none. Watch the next real Initiate started inside its workspace; if that happens, capture a follow-up improvement.

## Human Acceptance 1 and 3 — passed

- **1 — Initiate launch:** passed (owner: "1 - pass").
- **3 — Plan Review → Execute launch:** passed (owner: "3 - pass").
- **4 — inventory:** passed (owner: "approve that"). Rechecked 2026-10-15: still 3 projects; 13 workspaces, every "after" workspace present and the 3 additions each one branch-named workspace for a separate later change, no duplicates.

**Human Acceptance complete:** 1–4 passed, 5 waived (not observed live; duplication-check reuse question unverified).

## Completion

- **Authority:** owner "complete." after Human Acceptance 1–4 passed and 5 waived.
- **Guards:** OpenSpec status complete, 44/44 tasks; every acceptance label terminal; A = `ecdbcb31`; T = `main` = `origin/main` = `2aea82e9`, not protected, merge commits allowed; main checkout clean.
- **Archive rehearsal** (`--target-ref main`): `passed`.
- **Archive:** `openspec archive offer-paseo-session-handoffs --json --yes` → `2026-10-15-offer-paseo-session-handoffs`, specs updated: 32 added, 48 modified, 7 removed, 0 renamed. Active copy gone. `openspec validate --specs --strict`: 23 passed, 0 failed.
- **Links:** no incoming links to the active path. Three outbound links (`plan-review.md` ×2, `design.md` ×1) to `.openspec-kit/standards/` rewritten one level deeper; zero broken relative links in the archive.
- **Roadmap reconciliation (no write):** standalone change. Its one-project/one-workspace placement and session launch overlap the `cli-agent-actions` conditional item "canonical target placement and workspace routing"; the owner accepted that drift. Pending input for a separately authorized Roadmap Develop run; it does not block completion.
- **Improvement packet:** `reuse-qualified-initiate-workspace` was delivered here (HA-P14, task 4.14). Its disposition is not a completion effect; it remains for a separate improvement disposition.
- **Paseo:** workspace `wks_af8c994c45773d59` and its worktree retained.
