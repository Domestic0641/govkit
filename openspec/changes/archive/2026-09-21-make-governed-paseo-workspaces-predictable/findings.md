# Change Review findings

## Preflight and external Stage 1 source

- **Entry:** Human-supplied owner-operated external Change Review Stage 1 packet.
- **Target:** Completed delivery for `make-governed-paseo-workspaces-predictable`.
- **Reviewed checkpoint:** `ba1a7f23b654d3702838a6e17d810661319013aa` (`execute: record Windows Codex journey`).
- **Presiding verification:** The canonical branch and unique registered non-primary worktree were fast-forwarded to the exact reviewed checkpoint at the owner's direction. The worktree was clean; OpenSpec 1.8.0 preflight passed; Status reported complete planning; Apply Instructions reported 101 of 101 tasks complete.
- **Coverage and rigor:** Human entry with context-integrated presiding review, composing the external read-only Stage 1 assessment. Coverage is effectively new for the complete delivered result and Deep because the delivery replaces cross-cutting placement and workspace lifecycle behavior.
- **External work reused:** Direct source assessment of the implementation, lifecycle consumers, specifications, tests, task ledger, evidence, installed observations, and confirmed owner journey. The packet performed no mutation and claimed no lifecycle authority.
- **Limitations:** The presiding review did not repeat the Windows or Linux installed journeys, launch Paseo, create a disposable workspace, or perform destructive cleanup. Installed-session claims remain bounded to the recorded host, tool, and checkpoint observations.
- **Source-preservation result:** The material external conclusions, reasons, boundaries, evidence limitations, suggested minimum correction, and acceptance consequence are preserved in CR01–CR07 below and in `evidence.md`. The normal owning records are sufficient; retaining a separate copy of the transport packet would duplicate them.

## Stage 2 dispositions

### CR01 — initiation bootstrap ordering is circular

- **Source and claim:** External Stage 1 at `ba1a7f23`. Change Initiate instructs bootstrap preflight and scaffold creation before canonical branch/worktree creation, while bootstrap preflight requires the canonical branch to exist in the current unique non-primary worktree.
- **Verified evidence:** `.agents/skills/osgk-change-initiate/SKILL.md` orders bootstrap, scaffold, ordinary preflight, then governed-lineage creation. `.openspec-kit/bin/openspec-preflight.mjs` applies `placementAdmission()` in bootstrap mode and requires `change/<name>` in the current non-primary worktree. The bootstrap fixture already creates that branch/worktree, so it does not model the primary-checkout starting point. This contradicts the accepted initiation and runtime-integration deltas, which place branch/workspace establishment before scaffold mutation.
- **Assessment:** Blocking now; very high confidence. The ordinary owner journey can fail before branch creation or scaffold in the wrong checkout.
- **Disposition and response:** `accept`; `local correction`. Preserve the approved architecture. Make bootstrap-safe qualification possible before the destination exists, establish the canonical branch/workspace, then require generic placement at the destination scaffold boundary and ordinary preflight immediately afterward. Add a primary-checkout/no-existing-branch regression that proves no scaffold is created there.
- **Affected surfaces:** OpenSpec preflight, Change Initiate, bootstrap tests, runtime-integration proof, initiation proof, Automated Evidence 4, and the owner journey.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved at correction checkpoint `b4d088acf2da6a6d60d2042f359e3ca83175bc16`. Bounded Change Review verified the corrected sequence, primary-checkout/no-branch regression, exact preflight, and complete suite.

### CR02 — automatic provisioning requires an unowned project ID

- **Source and claim:** External Stage 1 at `ba1a7f23`. The helper requires `--project <id>` although the approved public command is repository-path based and no lifecycle owner resolves the ID.
- **Verified evidence:** `.openspec-kit/bin/paseo-workspace.mjs` rejects a missing project ID; `workspaceCreateArgs()` always emits `--project`; the design's canonical command uses exact `--path` without `--project`; Change Initiate and the harness standard provide no deterministic project-ID acquisition step.
- **Assessment:** Blocking now for reliable automatic provisioning; high confidence. The default workflow shifts unexplained Paseo administration to Codex or Pi.
- **Disposition and response:** `accept`; `local correction`. Use the supported exact repository-path contract without a required project ID. If a supported Paseo version genuinely needs one, resolve it inside the helper through a public read-only exact-path lookup without a persistent registry.
- **Affected surfaces:** Provisioning CLI/library, harness guidance, initiation/update consumers, tests, manual rendering, and Windows/Linux automatic provisioning evidence.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved at `b4d088ac`. The helper and documented public command no longer require or emit `--project`; installed read-only reconciliation passed without it.

### CR03 — provisioning readiness does not enforce title or worktree isolation

- **Source and claim:** External Stage 1 at `ba1a7f23`. Reconciliation can return `ready` for the correct cwd and checkpoint without verifying the promised title or worktree identity class.
- **Verified evidence:** `reconcileProvisioning()` matches inventory only by cwd after branch/checkpoint selection. Its request does not contain the expected title, and it does not inspect inventory `isolation`; the CLI nevertheless prints title as an expected postcondition. Existing tests cover outbound command construction but no wrong-title or wrong-isolation reconciliation case.
- **Assessment:** Blocking now for the exact presentation contract; high confidence.
- **Disposition and response:** `accept`; `local correction`. Reconcile expected title and publicly observable worktree isolation before `ready`, or narrow any ownership claim to facts the public interface can prove. Add negative mismatch regressions and do not report an unverified postcondition as established.
- **Affected surfaces:** Provisioning CLI/library, focused tests, Automated Evidence 1, workspace naming, and Human Acceptance 1.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved at `b4d088ac`. Title and isolation mismatch regressions pass, and installed read-only reconciliation verified both facts before `ready`.

### CR04 — generic placement omits active Git operations

- **Source and claim:** External Stage 1 at `ba1a7f23`. The accepted placement contract requires relevant active-operation detection, but the generic inspector does not provide it.
- **Verified evidence:** `inspectGitCheckout()` reports repository, branch, checkpoint, and dirt only; `evaluateGitPlacement()` cannot reject merge, rebase, cherry-pick, revert, or bisect state. No replacement exists in preflight and no active-operation regression exists. Worktree inventory also uses newline-delimited porcelain although Operations requires NUL-delimited parsing.
- **Assessment:** Blocking safety defect; high confidence.
- **Disposition and response:** `accept`; `local correction`. Restore generic active-operation detection and focused refusal tests, and use the Operations-required NUL-delimited worktree inventory. Do not reintroduce Paseo admission.
- **Affected surfaces:** Generic workspace library, preflight, tests, governed-work proof, and Operations conformance.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved at `b4d088ac`. Active-operation and NUL-delimited inventory regressions pass through focused and complete suites.

### CR05 — Change Complete retains a deleted-admission instruction

- **Source and claim:** External Stage 1 at `ba1a7f23`. The later Paseo archive procedure says it “reruns admission” after the dedicated admission subsystem was removed.
- **Verified evidence:** `.agents/skills/osgk-change-complete/SKILL.md` contains that instruction, while its entry gate and the accepted completion delta require generic Git placement without Paseo admission. Task 13.1 is marked complete despite this surviving operational reference.
- **Assessment:** Blocking procedure defect with a small correction; very high confidence.
- **Disposition and response:** `accept`; `local correction`. Replace the instruction with generic Git placement and applicable archive-safety guards, then repeat a targeted Paseo-specific admission-reference search without removing unrelated OpenSpec qualification terminology.
- **Affected surfaces:** Change Complete, task 13.1 proof, and later archive guidance.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved at `b4d088ac`. The later archive procedure names generic Git placement, and the targeted obsolete-reference search is clean.

### CR06 — installed evidence does not prove Automated Evidence 6 as frozen

- **Source and claim:** External Stage 1 at `ba1a7f23`. The four recorded host/provider observations establish useful constituent seams, but not the complete primary-checkout-to-provisioned-workspace sequence for each cell, and no real installed journey used the OSGK automatic wrapper to perform creation.
- **Verified evidence:** Windows Codex proves live placement in the exact existing workspace, not prior branch creation or provisioning. Windows Pi and Linux Codex include real public `checkout-branch` creation evidence. Linux Pi proves exact placement without repeating provisioning. Recorded helper observations reconcile existing workspaces with `createAttempts: 0`; the real create observations used the public Paseo command/manual fallback.
- **Assessment:** Blocking to the current full evidence claim, not a reason to redesign the implementation. High confidence.
- **Disposition and response:** `accept`; `local correction` to the review evidence. Automated Evidence 6 is `partially supported within tested conditions`; automatic-wrapper installed creation is `inconclusive`. Existing provider observations remain valid for their exact host/version/workspace conditions. The owner explicitly deferred faithful automatic-wrapper observation to Post-completion Verification 1 against the integrated default-branch installation and accepted the reviewed delivery for immediate completion without treating the deferred result as passed.
- **Affected surfaces:** `evidence.md`, Automated Evidence 6, acceptance readiness, and interpretation of task 11.1.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Resolved as a pre-completion gate by the owner's explicit deferral and risk acceptance. The evidence claim remains inconclusive until Post-completion Verification 1; completion does not convert it into a pass.

### CR07 — interim evidence summaries contradict later observations

- **Source and claim:** External Stage 1 at `ba1a7f23`. Early Automated Evidence 2 and 6 prose still reports installed observations as pending after later sections record them.
- **Verified evidence:** The top-level summaries say Windows/manual-fallback and several matrix observations were unavailable, while later entries record Windows Pi, Windows native command execution, Linux manual fallback, mobile opening, Linux Pi, and Windows Codex.
- **Assessment:** Required evidence-record correction; high confidence.
- **Disposition and response:** `accept`; `local correction`. Preserve chronology but make each top-level label state its terminal result and identify what remains unproved.
- **Affected surfaces:** `evidence.md`, completion evidence guard, and acceptance presentation.
- **Roadmap effect:** No roadmap change.
- **Route and status:** Corrected in this review record update. Resolved as a record defect; CR06's substantive limitation remains open.

## Consolidated result

The delivered architecture remains aligned with the confirmed objective and needs no roadmap correction. CR01–CR05 are resolved by the bounded correction and review at `b4d088ac`. CR07 remains resolved. The owner resolved CR06's timing decision by deferring the faithful observation to Post-completion Verification 1 and explicitly accepting the reviewed delivery for immediate completion; the automatic-wrapper claim remains inconclusive until that later observation.

The exact next route is the authorized plan-correction review and immediate completion sequence. Post-completion Verification 1 and 2 remain later operational obligations with no automatic lifecycle authority.

## Final bounded Change Review

- **Baseline:** Stable corrected plan checkpoint
  `b3c2aa6d3ac2b3907419027bac25be47e74bf59f`; no implementation or
  specification changed after the previously reviewed delivery checkpoint.
- **Coverage:** Bounded to the owner-authorized timing correction, CR06's
  terminal disposition, evidence-label truthfulness, outcome preservation,
  and completion eligibility.
- **Result:** `stable and accepted`. CR01–CR05 and CR07 remain resolved. CR06
  remains evidentially inconclusive but is no longer a pre-completion blocker
  because the owner explicitly accepted that known risk and deferred its
  faithful integrated observation to Post-completion Verification 1.
- **Outcome:** The confirmed architecture and owner journey are delivered.
  The two deferred checks test the integrated installation and naturally
  occurring terminal cleanup state; they are not shifted implementation work
  and their deferral does not turn either result into a pass.
- **Route:** Immediate Change Complete is authorized. Preserve both later
  verifications as unpassed obligations and retain the Paseo workspace.
