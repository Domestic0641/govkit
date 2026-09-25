# Execution evidence

## Automated Evidence 1 — exact existing-branch provisioning

**Terminal result: partially supported; contradicted for complete postcondition
verification by CR03.**

`tests/governed-workspace.test.mjs` exercises launcher selection, public
workspace inventory parsing, exact `checkout-branch` argument construction,
canonical title and slug binding, exact reuse, conflicting worktree refusal,
and delayed-success reconciliation. The provisioning function makes at most
one create call.

The installed Paseo 0.8.0 help on 2026-09-21 exposed public `workspace create`
options for `checkout-branch`, `--branch`, `--worktree-slug`, `--title`, and
JSON output. This establishes the Linux installation's command surface, not
all supported hosts or later versions.

The delivered reconciler verifies exact branch, checkpoint, cwd, and a unique
inventory row, but it does not verify the requested title or worktree
isolation before returning `ready`. Command-construction tests and the real
public create observations therefore support the design only within those
conditions; they do not establish every claimed helper postcondition.

## Automated Evidence 2 — manual fallback and ambiguity

**Terminal result: supported within deterministic and recorded installed
conditions.**

The focused tests cover Linux and Windows command rendering, first-attempt
eligibility only after an absence precheck, ineligibility after an unresolved
automatic attempt, and read-only delayed-success reconciliation. The helper
returns the command, eligibility, and expected postconditions in one
`osgk-paseo-workspace/v1` result.

The initial execution had no installed Windows journey or real owner-run
manual create. Later governed continuations recorded Windows native CMD
execution and a Linux owner-run public manual fallback. Those observations
supersede the initial availability limitation while remaining bounded to the
named installed versions and commands below.

## Automated Evidence 3 — workspace naming

**Terminal result: supported within ordinary classification and recorded
workspace conditions.**

Focused classification tests preserve a uniquely active primary record,
select inactive duplicates only as archive candidates, request an owner choice
when multiple records remain active, and distinguish the `default` title from
Git branch identity. The live inventory showed one primary local workspace
titled `default` and one exact change workspace titled
`change/make-governed-paseo-workspaces-predictable`; no duplicate primary
record required mutation.

## Automated Evidence 4 — generic Git placement

**Terminal result: contradicted in part by CR01 and CR04.**

`tests/openspec-preflight.test.mjs` proves that ordinary preflight admits the
one canonical non-primary worktree, refuses the primary checkout and moved
checkpoint, remains neutral to ordinary dirt, and ignores stale or unusable
Paseo environment and launcher state. OpenSpec version, Doctor, schema,
template, Status, Instructions, and Context checks remain in the same suite.
The bootstrap fixture begins after the canonical change worktree already
exists, so it does not prove the owner journey from the primary checkout.
Generic inspection also omits relevant active Git operations. The ordinary
positive and negative placement cases remain valid, but this evidence label is
not terminally supported as a whole.

## Automated Evidence 5 — producer-aware local reconciliation

**Terminal result: supported by deterministic tests; no destructive live
cleanup was needed or performed.**

`tests/local-residue.test.mjs` covers exact containment, an exact merged-PR
record for squash/rebase integration, closed-unmerged refusal, dirty,
occupied, divergent, and recovery-bearing retention, Paseo release ordering,
and the expected-tip race recheck. Remote deletion is absent from the helper.

The live inventory retained all observed historical state. The predecessor
change tip is not contained in `main`; the terminal improvement worktree is
still registered; and other observed improvement work remains active or has
potential recovery value. No local or remote deletion was qualified.

## Automated Evidence 6 — installed journeys and limitations

**Terminal result: partially supported within tested conditions; real
automatic-wrapper creation remains inconclusive.**

On Linux, the new helper resolved the installed Paseo executable from `PATH`
and reconciled the current Codex-hosted change workspace to the exact canonical
branch and checkpoint without a create call. `paseo workspace ls --json`
showed the primary `default` workspace and exact governed change workspace.

The initial execution did not include Windows Codex, Windows Pi, Linux Pi,
mobile opening, or real manual-fallback observations. Later governed
continuations recorded all of those categories under the exact conditions
below. Together they support the underlying public provisioning design and
provider placement seams, but they do not reproduce the frozen complete
primary-checkout-to-provisioned-workspace sequence for every host/provider
cell.

The real creation observations used the public Paseo command/manual fallback.
Recorded OSGK-helper runs reconciled existing workspaces with no create call.
No installed journey proves that
`node .openspec-kit/bin/paseo-workspace.mjs ... --apply` itself performed the
create mutation. That automatic-wrapper claim remains inconclusive until
Post-completion Verification 1 exercises the integrated default-branch
installation. The owner explicitly accepted this limitation for completion;
the deferral is not a passing observation.

### Windows Pi handoff preparation

The owner requested a one-paragraph handoff for a Windows Pi agent. The
handoff keeps tasks 11.2 and the Windows portion of 11.7 pending and grants
read-only execution evidence only: fetch and inspect the exact published
checkpoint, run the focused Windows tests, exercise one real Pi workspace
journey and one eligible manual fallback without provider orchestration or Git
repair, and return commands, sanitized observations, terminal results, and
limitations. It grants no repository mutation, task completion, acceptance,
cleanup, archive, retry after ambiguity, provider orchestration, or remote
effect. The final prompt binds the published commit after push so the durable
record does not guess a future checkpoint.

### Windows Pi installed observation and command correction

On the pinned published checkpoint
`7c5f08c4cb4f9ff68a20d0c1ef11fcf7c0eff0b9`, a separately authorized
native Node-to-CMD public `checkout-branch` create had already succeeded once.
Independent Git and public Paseo inventory checks found workspace
`wks_961a35d4a3df965f`, title
`change/make-governed-paseo-workspaces-predictable`, at the exact canonical
branch, worktree, and checkpoint. This continuation made no create call and did
not treat shell `cd` as transfer into a new Pi session. Installed versions were
Pi 0.84.4 and Paseo CLI 0.8.0.

At the pinned checkpoint, the helper's rendered harmless `--version` command
failed natively with `The filename, directory name, or volume label syntax is
incorrect.` Direct Node-to-CMD invocation of the same `.cmd` launcher
succeeded. The manual renderer had escaped the complete CMD `/c` command as if
it were one argument, which produced invalid CMD syntax. A separate Git Bash
attempt converted CMD switches; that result does not show a Paseo failure.

The corrected renderer keeps each executable/argument token quoted but wraps
the assembled `/c` command once, producing the sanitized shape:

```text
"C:\Windows\System32\cmd.exe" /d /s /v:off /c ""C:\…\paseo.cmd" "--version""
```

Native execution of the corrected command returned `0.8.0`, status 0, and no
stderr. A Windows-only regression test creates a temporary `.cmd` launcher in
a path containing spaces, renders the same harmless `--version` request, runs
the rendered command through native CMD, and requires the expected version.
At the corrected checkpoint, the workspace suite passed 10/10, including this
native execution path, and distribution passed 2/2. A broad preflight run
passed its first 26 cases before the runner was externally aborted; the four
cases that had not run then passed 4/4 separately. The pinned checkpoint still
has its earlier complete 30/30 result. Corrected-checkpoint evidence is the
26-case partial run plus the separate 4/4 run, not a claimed single 30-test
run.

Task 11.2 is complete from this bounded installed Windows Pi observation. The
Windows half of task 11.7 is also complete, but task 11.7 remains pending until
a supported Linux manual-fallback journey is observed. No provider was
orchestrated, no branch/worktree was created or repaired in this continuation,
no workspace was archived, and no ref was deleted. The observation proves
Windows Pi placement and corrected native manual-command execution only for
this installed Windows host, Pi 0.84.4, Paseo CLI 0.8.0, and the named
workspace/checkpoints; it does not prove mobile, Linux Pi, Windows Codex, or
cross-version behavior.

Automatic bounded Change Review inspected the renderer, the exact-output test,
the native temporary-launcher test, and this evidence against the approved
manual-fallback contract. It found no material defect or plan contradiction.
The correction changes only CMD serialization, preserves one-shot provisioning
and all authority boundaries, and directly covers the observed failure. The
focused workspace, split preflight, distribution, strict OpenSpec validation,
and diff checks support the correction within the stated Windows-host limits.
Human Acceptance remains unclaimed.

### Linux manual-fallback observation

The owner authorized and ran one public Linux `checkout-branch` command from
the eligible manual fallback. It created workspace `wks_0aa04567e96c07a3` at
`/home/ubuntu/.paseo/worktrees/2zzjpg1o/make-governed-paseo-workspaces-predictable`.
On 2026-09-21, independent read-only reconciliation with Git, public Paseo
inventory, and the provisioning helper found exactly one active workspace for
that unsuffixed path and title, on the canonical
`change/make-governed-paseo-workspaces-predictable` branch at checkpoint
`c7c4bac83d0189f0d05b59e8bc69ffa86e61939a`. The worktree was clean, no Git
operation was active, no duplicate workspace or same-branch worktree existed,
and the helper returned `ready`, `reused: true`, and `createAttempts: 0`.

This verification made no create or retry call, performed no Git repair, and
did not orchestrate a provider. Together with the preserved Windows Pi
observation above, it completes task 11.7 only for Paseo CLI 0.8.0 and the
named Windows and Linux hosts, commands, workspaces, and checkpoints. It does
not establish Windows Codex, Linux Pi, mobile opening, or cross-version
behavior.

After recording the observation, the focused workspace, local-residue, and
OpenSpec preflight suites passed 44 tests with the Windows-native test skipped
on Linux. Strict OpenSpec validation, distribution-boundary verification, and
`git diff --check` also passed. The four remaining Execute tasks require the
still-unobserved Windows Codex, Linux Pi, mobile-opening, and owner-visible
picker assessment; this Linux Codex reconciliation does not complete them.

### iOS Paseo opening and postponed non-Linux proof

The owner identified this session as Codex running on the Linux VPS through
the iOS Paseo app. The already-verified Git and public Paseo facts bind that
observation to the exact change workspace and checkpoint. This proves mobile
opening of `change/make-governed-paseo-workspaces-predictable` into a Linux
Codex session under these conditions. It does not prove that the `default`
workspace was visible or openable in the app, so task 11.5 remains pending.

The owner directed that non-Linux testing be deferred while the available
Linux observations proceeded. The completed Windows Pi and Windows
manual-fallback observations remain preserved with their existing limits; no
Windows Codex result is inferred. The owner later clarified that `deferred`
meant postponed for completion later within this change, not removed from its
evidence obligations. Windows Codex therefore remains pending.

### Linux Pi installed observation

The owner returned a read-only observation from Pi session
`01a0c419-1d96-7817-8bfe-c30b353c2c1d`. Pi 0.84.4 was live through Paseo
0.8.0 in workspace `wks_0aa04567e96c07a3`, with both the process working
directory and `PASEO_AGENT_CWD` set to the exact governed worktree. Git showed
the canonical `change/make-governed-paseo-workspaces-predictable` branch at
`938f1f372604fb64ee631908bf60ca50442d1c9c`, a clean worktree, no active Git
operation markers, and exactly one registered non-primary worktree for the
branch. Public `paseo workspace ls --json` showed the exact unsuffixed title,
path, worktree isolation, and workspace id.

The observing Pi session made no repository, workspace, task, remote, or
configuration change. A fresh read-only reconciliation from the presiding
session independently confirmed the Git placement, cleanliness, inventory,
and installed versions. These point-in-time facts prove task 11.4's installed
Linux Pi seam. They do not prove that no Git repair, workspace creation,
provider orchestration, or admission action occurred before observation;
process ancestry and environment identify the live placement and
configuration, not an immutable startup event history.

### iOS default opening and picker assessment

In response to the two exact remaining owner-visible checks, the owner
reported `Pass`: the manually pre-existing `default` workspace was visible and
opened successfully from the iOS Paseo app, and the post-migration workspace
picker was materially cleaner. Public inventory independently continued to
show one primary local workspace titled `default` and the exact governed
change workspace. The result completes tasks 11.5 and 12.8 for this owner's
iOS view and current inventory; it does not attribute creation of `default` to
this change, universalize the subjective picker assessment, or claim Human
Acceptance 1 or 2.

### Windows Codex installed observation

The owner manually opened Paseo workspace `wks_0bf80a00ac0cca9b` and started
this fresh Codex session in its exact Windows worktree. Read-only observation
found `Paseo.exe` as an ancestor of the live `codex.exe` process, with
`PASEO_AGENT_CWD` equal to
`C:\Users\millard1\.paseo\worktrees\2mjvnuxd\make-governed-paseo-workspaces-predictable`.
Public `paseo workspace ls --json`, invoked through the installed `PASEO_CLI`
shim because its directory was not on this PowerShell session's `PATH`,
uniquely identified the workspace with the exact
`change/make-governed-paseo-workspaces-predictable` title, worktree isolation,
and path. Git independently showed the unique registered non-primary worktree
on that canonical branch at
`b61da0576fafa336ada402ef1db8c0449b0283cd`, with a clean index and worktree
and no active Git operation. The primary checkout remained
`C:\Dev\openspec-governance-kit` and was not entered or modified.

The observed host and tools were Windows NT 10.0.26100.0, PowerShell
5.1.26100.9168, Git 2.55.0.windows.3, Paseo CLI 0.8.0, OpenSpec 1.8.0, and
Codex CLI 0.151.0. These point-in-time facts complete task 11.1 for this
installed Windows and Codex session. They do not prove immutable startup
history, actions before observation, provider behavior on another session,
cross-version or universal Windows compatibility, or Human Acceptance.

### Bounded Windows Codex Change Review

Automatic Change Review used the clean delivery checkpoint
`2ef2317ce32c2ce04f79b7519a8086bf7c4969d7`, with
`b61da0576fafa336ada402ef1db8c0449b0283cd` as the observation baseline.
Preflight classified the return as bounded to task 11.1, its evidence entry,
and dependent proof. Context-integrated Stage 1 independently compared the
record with the live process ancestry, session environment, public Paseo
inventory, Git placement and cleanliness, the accepted host/provider matrix,
and the preserved prior delivery evidence.

Stage 2 found no implementation, plan, roadmap, `skip_specs`, or archive-
applicability contradiction. The Windows Codex claim is `supported within
tested conditions`; earlier implementation, specification, and matrix proof
remains reusable because this checkpoint changed no code or specification.
The Apply ledger reports 101 of 101 tasks complete. Focused documentation and
distribution checks, strict OpenSpec validation, and `git diff --check`
passed. No review finding requires correction. Delivery is acceptance-ready,
but Human Acceptance 1 and Human Acceptance 2 remain explicit owner decisions
and are not inferred from this review.

### Presiding complete-delivery Change Review

The owner supplied an external Stage 1 packet for exact published checkpoint
`ba1a7f23b654d3702838a6e17d810661319013aa`. At the owner's direction, the
canonical worktree fast-forwarded from `b61da0576fafa336ada402ef1db8c0449b0283cd`
to that exact checkpoint. Presiding preflight then verified the clean canonical
branch, unique non-primary worktree, OpenSpec 1.8.0 runtime, complete planning
artifacts, and 101 of 101 completed tasks.

Stage 2 independently confirmed external findings CR01–CR07 and preserved
their source, evidence, disposition, limits, and correction route in
`findings.md`. CR01–CR05 contradict the approved owner journey and require one
bounded implementation/procedure correction. CR06 makes Automated Evidence 6
only partially supported within tested conditions and leaves real automatic-
wrapper creation inconclusive. CR07 is resolved by the terminal summaries at
the start of this record. These conclusions supersede the earlier bounded
Windows Codex review's whole-delivery acceptance-readiness statement without
changing its supported installed-session observation.

Presiding validation ran ordinary governed OpenSpec preflight; structured
Status and Apply Instructions; `openspec show ... --json --deltas-only`;
strict OpenSpec validation; the governed-workspace, OpenSpec-preflight, and
local-residue test files; and `git diff --check`. Strict validation passed.
The focused suite passed 44 tests with the Windows-native execution case
skipped on Linux. Passing existing tests does not resolve the missing cases
identified by CR01, CR03, and CR04. Direct delta inspection found no new plan
or archive-applicability defect; the corrections remain within the accepted
requirements. Human Acceptance is not ready to present.

### CR01–CR05 bounded Execute correction

The owner invoked Change Execute from reviewed checkpoint
`4f9f4c46c48b1fb70b9802aa328be21c15d14fa8` for the consolidated correction.
The implementation keeps the approved architecture and adds no registry,
admission layer, provider launch, daemon, persistent state, or new authority.

- **CR01:** Bootstrap preflight now reports source-checkout facts with
  `mutationAuthorized: false` and does not require the not-yet-created branch
  or destination worktree. Change Initiate and the integration guide now order
  bootstrap qualification, canonical branch creation and provisioning, owner
  handoff, destination placement, scaffold, then ordinary preflight. A fixture
  starts in the primary checkout with no change branch and proves bootstrap
  creates neither branch nor scaffold.
- **CR02:** The helper and public command contract use the exact repository
  path without requiring or emitting `--project`. A read-only installed Linux
  invocation resolved Paseo 0.8.0 and reconciled the current exact workspace
  successfully without a project identifier.
- **CR03:** Reconciliation now refuses title and worktree-isolation mismatches
  before returning `ready`. Focused negative tests cover each mismatch. The
  installed read-only invocation verified the current workspace id, title,
  worktree isolation, path, branch, and checkpoint with `createAttempts: 0`.
- **CR04:** Generic checkout inspection now identifies merge, cherry-pick,
  revert, bisect, and rebase markers. Placement refuses a relevant active
  operation, and registered worktree inventory uses NUL-delimited porcelain.
  Unit and repository-shaped regressions cover the refusal.
- **CR05:** Change Complete now requires generic Git placement and archive-
  safety guards for the later owner-directed Paseo archive route. A targeted
  search found no remaining Paseo-specific “reruns admission” instruction.

Focused governed-workspace and preflight verification passed 40 tests with one
Windows-native case skipped on Linux. Lifecycle documentation and distribution
boundary checks passed three tests. The first complete-suite run produced 139
passes, one Windows-only skip, and one release-bundle failure because that test
deliberately refuses a dirty source worktree. After checkpointing the exact
correction, the clean-source complete suite passed 140 tests with zero failures
and the same Windows-only skip; the release-bundle case passed.

The durable writing rewrite covered Change Initiate's ordered procedure, the
OpenSpec integration bootstrap explanation, Change Complete's later archive
guard, the harness public command, and the governed-lineage helper command.
The two ordered procedures were simplified around the actor's next action and
stop. Exact commands and safety terms were substantially retained because
they are executable or permission-bearing interfaces. No unresolved meaning
or planning change was introduced.

### Bounded Change Review of CR01–CR05

Automatic return from Change Execute used exact clean checkpoint
`b4d088acf2da6a6d60d2042f359e3ca83175bc16`, with reviewed checkpoint
`4f9f4c46c48b1fb70b9802aa328be21c15d14fa8` as the immutable correction base.
Preflight classified the return as bounded to CR01–CR05, their changed source,
procedural consumers, focused regressions, and dependent evidence.

Context-integrated Stage 1 compared each changed surface with its accepted
requirement and the prior finding. Stage 2 found CR01–CR05 resolved without a
plan, roadmap, `skip_specs`, archive-applicability, permission, or architecture
change. Strict OpenSpec validation, exact preflight, focused tests, complete
repository tests, distribution checks, and `git diff --check` pass. The clean
complete-suite result is 140 passed, zero failed, and one Windows-native test
skipped on Linux; the prior installed Windows result remains the applicable
evidence for that platform-specific command path.

CR06 is unaffected by the correction: the helper has now been exercised
read-only against a real installed Linux workspace, but no real installed run
used `--apply` to create a new workspace. Automated Evidence 6 therefore
remains partially supported and automatic-wrapper creation remains
inconclusive. CR07 remains resolved. The owner subsequently deferred the two
owner-journey checks to post-completion verification and explicitly accepted
the reviewed delivery for immediate completion. That decision resolves the
pre-completion gate without changing the evidence result.

## Documentation target reconciliation

The canonical harness guide was materially simplified from admission,
compatibility, and provider gating to the owner path: exact existing-branch
provisioning, one-shot reconciliation, manual fallback, naming, handoff, and
later archive. Operations now owns generic placement and producer cleanup.
The Git lineage and OpenSpec guides were rewritten around those owners, while
Governance, the managed agent block, lifecycle skills, Improvement Capture,
and installation guidance retain only their local action and consequence.
Commands, identifiers, safeguards, authority boundaries, and retained-history
rules were substantially retained where precision was required. No unresolved
meaning arose during the original delivery rewrite. The Windows Pi, Linux
manual-fallback, iOS opening, Linux Pi, Windows Codex, and final owner-visible
assessment evidence and task-status additions were materially simplified to
the operator action, independently observed postconditions, required proof,
and explicit exclusions.

## Owner acceptance and post-completion verification

On 2026-09-21, the owner explicitly deferred both planned owner-journey checks
until after completion and authorized immediate completion of the reviewed
delivery. This is explicit acceptance of the known, bounded evidence risk; it
does not claim either deferred check passed.

Post-completion Verification 1 will exercise the normal owner provisioning
journey through the integrated default-branch installation, including real
automatic-wrapper creation. Post-completion Verification 2 will assess cleanup
against naturally representative terminal producer state. Neither verification
has automatic lifecycle, mutation, cleanup, publication, or rollback authority.

### Terminal acceptance result

Final bounded Change Review found the corrected delivery stable. The owner
explicitly accepted the delivery and authorized immediate completion with both
post-completion verifications deferred. Automated Evidence 1–5 retain their
recorded supported results. Automated Evidence 6 remains partially supported
within tested conditions, with automatic-wrapper creation inconclusive.
Post-completion Verification 1 and 2 are `deferred by explicit owner decision`,
not passed, failed, or silently omitted.

## Completion result

OpenSpec 1.8.0 archived the change on 2026-09-21 as
`2026-09-21-make-governed-paseo-workspaces-predictable` and synchronized its
delta specifications: 11 added requirements, 3 modified requirements, 8
removed requirements, and no renames. The four adopted-improvement destination
records and the archived proposal links now point to durable archived paths.
There is no roadmap effect. Ordinary completion retains the Paseo workspace;
no workspace archive or destructive cleanup was performed.
