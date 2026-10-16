# Tasks

This plan grants no execution authority; Change Execute requires separate authorization.
All tests below use disposable Linux repositories/local bare remotes. No Windows
host action, live GitHub write, live Paseo operation or existing-leftover deletion
is included. Preserve the design's no-force, caller-checkout and recovery limits.

## 1. Exact non-force integration works through the root command

- [x] 1.1 Add the bounded `integrate` front door and dispatcher route with input/result validation, including required caller-qualified expected-default, from design §1; verify help, rejected unsafe paths/ref inputs and `osgk-integrate/v1` output through the root command, with focused tests and help examples.
- [x] 1.2 Implement the thin verified-default → isolated no-ff merge → exact old-tip non-force push → independent read-back path from design §2; exercise a local bare remote immediately, proving parents, approved tree paths and unchanged caller HEAD/index/files. Prove the command-local pre-push verifier rejects a changed advertised tip before adding callers (Automated Evidence 1).
- [x] 1.3 Add policy/ancestry/scope/drift/conflict/ambiguous-push stops and already-integrated behavior from design §2; include default movement before the initial fetch and verify negative cases retain exact recovery state, use no force/PR/retry and never overwrite unrelated default content (Automated Evidence 1).
- [x] 1.4 Add Operations' `Integrate approved work directly` canonical procedure and command result/recovery explanation per Documentation Plan; verify it follows the actual thin command path, keeps workflow authority separate and contains no duplicate per-consumer Git recipe.

## 2. Cleanup converges only for safe eligible state

- [x] 2.1 Add the `branch-cleanup` front door, dispatcher and versioned per-candidate results for single/sweep and Completion's explicit local-only mode (design §§1,3); test mutually exclusive inputs, all five eligible prefixes, default/archive/other exclusions and idempotent absence, and document the command help.
- [x] 2.2 Reuse/refine local-residue predicates and Git/Paseo observations to qualify containment, exclusive ownership, clean state including recovery files, worktree occupancy/locks and retained Paseo state; implement design §3’s transient bound release evidence, dry-run discovery and precedence contract; production-path tests must remove a real manually merged owner-released candidate and retain a clean contained still-needed candidate, missing/stale release and every unsafe/unknown case without live daemon operations (Automated Evidence 2).
- [x] 2.3 Implement rechecked non-force plain-worktree removal, expected-old local ref deletion, authorized expected-old remote deletion and independent absence verification; race and partial-failure tests must report each actual effect honestly, preserve moved refs and avoid prune/recursive removal (design §3; Automated Evidence 2).
- [x] 2.4 Compose final cleanup into `integrate`, document its canonical invocation/retention rules in Operations and reconcile the directly affected Harness workspace guidance; verify successful fixture integration leaves no eligible non-Paseo residue while human-managed workspaces remain untouched.

## 3. Capture and roadmap use one approved direct sequence

- [x] 3.1 Replace capture PR intake in the improvement standard and `osgk-improvement-capture` with the design §4 approved sequence, entry discovery/release batching and shared integration call carrying the caller-qualified expected-default; preserve canonical identity, privacy, fidelity, successor checkpoints and advisory status. Walk through new capture, enhancement, ambiguity and declined authority using actual fixture command results (Automated Evidence 3).
- [x] 3.2 Remove only the GitHub-only/fork capture repository-write exception from External Advisory and affected Capture guidance; retain complete candidate manual handoff, local receiving duties and all Issue transport/read-back/closure rules. Verify an external candidate reaches local intake with no repository-object or PR effect and unchanged advisory substance.
- [x] 3.3 Update Roadmap Develop/shared roadmaps guidance to disclose one conditional authoring/review/publication/cleanup sequence, inventory/release batching at entry and invoke `integrate` with caller-qualified T after stable review; verify B/R/T/P, approved packet-adoption scope and no change-completion machinery in the roadmap rehearsal (Automated Evidence 3).
- [x] 3.4 Update installed improvement/getting-started/lineage guides and Kit README per Documentation Plan; verify owner entry points explain one informed approval, direct-policy stops, manual external capture and safe retention, with valid canonical links and no stale PR instructions.

## 4. Installation and upgrade prepare and integrate from default

- [x] 4.1 Resolve verified symbolic default and fetch T before updater recognition/preparation; bind managed-state recognition, already-current decision, collisions and transformation to default rather than caller HEAD while preserving caller-overlap checks (design §5). Test a topic with different managed bytes and unrelated commits; neither may leak into the prepared result.
- [x] 4.2 Replace `publishPrepared()` and CLI confirmation with one disclosed conditional sequence and shared integration/cleanup carrying caller-qualified T and same-operation release for `osgk/install-*` and `osgk/upgrade-*`; retain explicit local-only/prepare mode and absent-target bootstrap without claiming integration. Test approval, decline, missing default, policy refusal and ambiguous remote read-back (Automated Evidence 3).
- [x] 4.3 Extend existing updater regression tests for release/manifest identity, managed-block preservation, drift/collision refusal, incoming exact runtime and generated-integration guards on the new base; verify only disclosed paths enter prepared/integrated commits without altering the operator checkout.
- [x] 4.4 Update canonical install-or-upgrade guide and source `docs/toolkit-setup.md` per Documentation Plan; follow documented normal, prepare-only and blocked routes and verify no PR instruction or caller-branch base remains.

## 5. Remaining lifecycle consumers preserve their boundaries

- [x] 5.1 Replace remaining PR alternatives in Operations, Change Complete and Change Initiate guidance with direct-policy stops; keep publication cadence and legacy policy migration. Add Completion's final `branch-cleanup` call, preserving its own merge procedure and A/C/T/M, archive and historical-roadmap checks; rehearse direct and manual-local completion plus Paseo retention (Automated Evidence 3).
- [x] 5.2 Reconcile shared merge-not-rebase and human-managed Paseo guidance, all directly affected installed entry links, and managed entry copies only where contradictory; inspect the related-document set listed in design, preserving project-owned policy, Issue transport and unrelated generated OpenSpec skills. Verify literal interfaces/links mechanically and procedure meaning by walkthrough.

## 6. Integrated proof and distributable delivery are complete

- [x] 6.1 Register new focused tests in `scripts/test-inventory.mjs` and update `docs/testing.md` for Git integration/cleanup and changed policy/updater risks, burden, trigger and limitations. Confirm each test file belongs to exactly one tier and no redundant prose-presence tests or new proof framework were introduced.
- [x] 6.2 Run the combined disposable-repository journey for capture, reviewed roadmap, install, topic-started upgrade, retained Completion merge and sweep after manual merge; record actual refs/trees/worktrees, approval-path walkthrough and all refusal/retention results under Automated Evidence 1–3 in `evidence.md`. Inspect residue before deleting test-owned fixtures; retain diagnostics for failed runs.
- [x] 6.3 Run focused link/distribution/interface checks, strict OpenSpec validation, `git diff --check`, `./osgk-test` and `./osgk-test --integration` for the shared CLI/updater/distribution risk. Record Automated Evidence 4 with commands, results, basis and Linux/platform limitations; rerun only invalidated checks after bounded corrections.
- [x] 6.4 Prepare the evidence summary and exact owner walkthrough for Human Acceptance 1 without requesting or recording acceptance; verify every stable evidence label is accounted for and distinguish successful integration, intentional retention and unresolved failure.

## 7. Owner-approved delivery-review remediation

The first 22 checks record historical delivery, not review stability. Implement
this section from design §§1–3/5 and findings.md Stage 2 dispositions 1–8; keep
all unchanged requirements and the original evidence labels.

- [x] 7.1 Correct integrate scope/history attribution per design §2: exclude only qualified T history, reject hidden unrelated topic effects, protect original caller/primary paths through cleanup; prove default-into-topic success, reverted unapproved history refusal and source-checkout preservation (Findings 2–3; Automated Evidence 1).
- [x] 7.2 Correct cleanup per design §§1/3: canonical repository/common-directory release identity, explicit mismatch diagnostics, bound native creator/owner evidence with provider contradiction precedence, required qualified --default-branch for local-only, and remove the all-true residue call without dropping observable guards; prove cross-worktree, native/unknown and non-origin/local-default cases (Findings 1/6/8; Automated Evidence 2–3).
- [x] 7.3 Freeze updater approved scope before target writes from default predecessor/incoming inventories and exact generated outputs; disclose deletions/output files, reject unexpected staged/committed paths and integrate only that independent set; retain one approval and all runtime/overlap guards, and test removed/generated/unexpected output at entry (Finding 5; Automated Evidence 3).
- [x] 7.4 Reconcile command help, Operations, Completion, Capture/Roadmap release consumers and affected owner/setup/test guides with the corrected identity/native/default/protection/scope contract; use canonical references and walkthrough links, retaining existing headless approval syntax (Findings 1/3/5/6/7).
- [x] 7.5 Complete missing bounded production-path safety and genuine manual-merge sweep cases from findings.md Finding 4, preserving actual Git/harness observations and exact release; correct evidence claims and inspect/dispose only test-owned state (Automated Evidence 1–3).
- [x] 7.6 Run narrow then affected broader checks, strict validation, links/distribution and diff check within recovery limits; reconcile every durable writing target and Automated Evidence 1–4/Human Acceptance 1, checkpoint one coherent correction and return automatically to originating Change Review without claiming acceptance.

## 8. Exact bounded review follow-up

- [x] 8.1 Finish existing design §2/§5 semantics from findings.md Review Finding 9: select the unique most-descendant qualified default parent (refuse incomparable ancestry), reject approved-default drift before recognition/worktree effects in Install/Upgrade, prove both edges with existing focused fixtures, reconcile evidence and return the one correction checkpoint to originating Change Review. This adds no requirement, effect or proof class beyond tasks 7.1/7.3.
- [x] 8.2 Finish design §§1–3 current-checkout protection from findings.md Review Finding 10 (owner-approved additional cycle): independently observe, canonicalize and common-directory-bind the actual process startup checkout and protect it alongside the selected target, original caller and primary through every cleanup recheck; missing or contradictory qualification stops removal and outside-repository startup grants nothing. Prove cleanup and integrate's neutral cleanup launched from A with --target B retain A's registration/path/ref, HEAD, index and files despite release; rerun affected groups and return to originating Change Review. Adds no requirement, effect or proof class beyond tasks 7.1/7.2.

## Workflow follow-up

- Plan Review independently assesses this first plan. Change Execute needs its own authority.
- Human Acceptance follows independent Change Review; completion/archive and real integration remain separately gated.
- Route the approved `osgk/install-*` roadmap allowlist clarification separately to Roadmap Develop; do not edit roadmap bytes in this change.
