# Direct integration and clean branches roadmap

## Closure

**Closed as completed on 2026-10-21**, at the owner's direction. All five
items have accepted archived deliveries. The final item was integrated and
published at `da8ed0e52058ccea714efb4d26afd8e13df73664`.

The delivered scope is complete. Human-managed Paseo workspaces and unrelated
historical residue remain intentionally retained; closure does not claim they
were removed or establish universal agent reliability. Item descriptions below
preserve the strategy and its historical rationale; each linked accepted
change owns its exact delivered behavior and evidence.

## Objective

- **Audience or user:** The owner of personal OSGK projects, and the agents
  working in them.
- **Functional outcome:** Approved work reaches the default branch with one
  owner approval and no GitHub step, and leaves no stray branches or
  worktrees behind.

This file owns strategy. [Review](review.md) records the current assessment.
Item statuses are informational snapshots, not lifecycle admission or
permission. Once a change is initiated, its artifacts own its detailed plan,
evidence and acceptance.

## Evidence and constraints

- All projects are personal. Direct integration is the only integration route
  the owner needs; pull-request routes are discontinued.
- On 2026-10-15, `github-repository-policy.mjs` reported `direct-eligible` for
  `main` in this repository: no active rules, no protection, merge commits
  allowed, and `deleteBranchOnMerge: true`.
- Change completion already merges directly (for example `83837b03`).
  Improvement and roadmap work went through pull requests that the owner
  merged by hand (#116–#131), because Improvement Capture requires a draft
  pull request and roadmap publication needs a separate approval.
- No script in `.openspec-kit/bin` or `scripts` performs a merge. Every merge
  into the default branch follows an agent procedure, and guidance alone has
  not kept branches clean.
- Leftovers on this host on 2026-10-15 included merged
  `change/automate-roadmap-workflow-transitions`,
  `improvement/configurable-agent-model-profiles`, and
  `roadmap/fix-review-history-links` with its worktree. Removing them is
  backlog cleanup that needs separate owner approval; it is not part of any
  item.
- `osgk-updater.mjs` builds upgrades from the current branch
  (`resolveGitHubTopology()`) and installs from `HEAD`. Run from a topic
  branch, an upgrade carries that branch's commits and targets it.
- Paseo workspaces are human-managed: they hold owner-created tabs alongside
  agent tabs. Change workspaces are always human-managed.
- Completion stops on any conflict with a newer default branch, even a
  trivial one. On 2026-10-17, completing
  `fix-governance-command-worktree-checkout-mismatch` (accepted `707f18af`)
  failed the archive rehearsal twice as `main` advanced (`abc04f0d`, then
  `fd5be7f7`). The rehearsal reported conflicts in the generated
  `.openspec-kit/docs/generated/governance-actions.html` and in
  `openspec/specs/agent-action-runtime/spec.md`, which another change had just
  updated. The skill then routed the work back to Change Execute and Change
  Review and asked the owner twice how to handle the HTML file. The real
  merge showed both conflicts were low risk: the only textual conflict was the
  generated HTML (kept at `main`'s bytes, so the catalog may be stale), and
  the archive kept `main`'s spec and added the change's two requirements.
  The detour cost an Execute merge, a bounded review and a repeated rehearsal
  ([evidence](../../../openspec/changes/archive/2026-10-17-fix-governance-command-worktree-checkout-mismatch/evidence.md#completion-rehearsal-blocked-by-current-default)).

## Minimum viable sequence

### 1. Direct integration and required cleanup

- **Identity:** `merge-approved-changes-without-pull-requests`
- **Status:** Done; [merge-approved-changes-without-pull-requests](../../../openspec/changes/archive/2026-10-16-merge-approved-changes-without-pull-requests).
- **Outcome:**
  - `./osgk integrate` brings one approved branch tip into the default branch.
    It fetches and verifies the default tip, requires a `direct-eligible`
    policy report, merges in a temporary worktree without touching the
    operator's checkout, checks that only the approved paths changed, pushes
    without force against the expected remote tip, reads the result back and
    then runs cleanup. It stops and keeps all state on drift, conflict or
    ambiguity.
  - `./osgk branch-cleanup` has `--branch <name>` and `--sweep` modes and a
    versioned `--json` result (`osgk-branch-cleanup/v1`). It removes merged
    `improvement/*`, `roadmap/*`, `change/*` and `osgk/upgrade-*` branches,
    their plain Git worktrees and eligible remote branches, then verifies they
    are gone. It never touches `archive/*`, the default branch or other
    branches. It keeps unmerged, dirty, occupied, moved or uncertain state and
    reports why. A rerun has no further effect.
  - Paseo workspaces are reported, never removed, with one exception: an
    agent removes a Paseo workspace it created temporarily for testing,
    recorded as temporary at creation, once it has finished with it.
  - Cleanup is the required final step of every OSGK integration, including
    Change Complete. Improvement Capture and Roadmap Develop sweep at the
    start of each run, which catches manual merges.
  - Improvement Capture, roadmap publication, install and upgrade integrate
    through `./osgk integrate` with one owner approval covering write,
    checkpoint, merge, push and cleanup. Every pull-request route is removed,
    including the GitHub-only draft-pull-request intake, which becomes a
    manual handoff. A repository that is not `direct-eligible` stops with the
    reason; there is no pull-request fallback.
  - Install and upgrade always build from, and merge into, the verified
    default tip, never the current branch.
  - Topic branches pick up the default branch by merging it in, never by
    rebasing, so recorded checkpoints stay valid.
  - Stable interfaces for later items: the Operations section
    `### Integrate approved work directly`, the two commands and their result
    schema, and a new `default-branch-integration` capability spec.
- **Primary real use scenario:** An automated rehearsal against a temporary
  repository and local bare remote integrates a capture, a roadmap
  publication, an upgrade started from a topic branch and a change
  completion, then sweeps after a simulated manual merge. After each, no OSGK
  branch or non-Paseo worktree remains. Negative cases (unmerged work, dirty
  worktree, moved tip, out-of-scope path, conflict, non-eligible policy,
  `archive/*`, Paseo-held branch) keep their state and report the reason.
  After acceptance, the owner's next real capture integrates with one approval
  and leaves nothing behind.
- **Dependencies:** None.
- **Why now:** Every later item reuses its two commands and integration rule.
- **Boundaries:** No repository-setting change, protection bypass or force
  push. Change Complete keeps its own merge procedure and gains only the
  cleanup step. No DIRECT-mode rules, Issue changes or deletion of existing
  leftovers.
- **Source:** [adopted improvement packet](../../../improvements/archive/2026-10-15-merge-approved-changes-without-pull-requests/improvement.md).

### 2. DIRECT side work during governed changes

- **Identity:** `isolate-direct-side-work`
- **Status:** Done; [isolate-direct-side-work](../../../openspec/changes/archive/2026-10-17-isolate-direct-side-work).
- **Outcome:** DIRECT never edits or commits in a governed change worktree or
  on its branch. It works on the default branch or in a non-governed checkout
  or worktree the owner directs. Work on a change's own content belongs to
  that change's governed workflow.
- **Primary real use scenario:** During an active change, an agent asked for
  an unrelated DIRECT edit leaves the change worktree unchanged and uses or
  requests a permitted destination. Asked to edit the change's own tasks as
  DIRECT work, it instead points to the governed workflow. Both bounded
  observations passed; they do not establish general agent reliability.
- **Dependencies:** Item 1.
- **Why now:** It prevents unrelated DIRECT commits from entering a governed
  change's lineage.
- **Boundaries:** One instruction and its accepted scenario; no new
  `direct/<slug>` lane, integration procedure or cleanup family. The larger
  route was rejected during Change Review; the archived change owns the
  accepted delivery and proof.

### 3. Improvement lifecycle and deduplication

- **Identity:** `govern-improvement-lifecycle-and-deduplication`
- **Status:** Done; [govern-improvement-lifecycle-and-deduplication](../../../openspec/changes/archive/2026-10-16-govern-improvement-lifecycle-and-deduplication/proposal.md).
- **Outcome:** As defined by its own initiation, using item 1's integration
  rule and cleanup command rather than its own.
- **Primary real use scenario:** Defined at initiation.
- **Dependencies:** Item 1 complete.
- **Why now:** The owner planned it to follow item 1.
- **Boundaries:** Its [packet](../../../improvements/archive/2026-10-16-govern-improvement-lifecycle-and-deduplication/improvement.md)
  stays unchanged here; its initiation adopts it. Shares files with item 2;
  whichever is delivered second reconciles them.

### 4. Discontinue advisory Issue transport

- **Identity:** `discontinue-advisory-issue-transport`
- **Status:** Done; [discontinue-advisory-issue-transport](../../../openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport).
- **Outcome:** External advisors return work only by manual handoff. Issue
  return, complete-Issue read and closure requirements, procedures and
  receiving rules are removed.
- **Primary real use scenario:** An external review returns as a pasted
  packet and is received completely with no Issue.
- **Dependencies:** Item 1 (which removes the advisory pull-request intake).
- **Why now:** Smaller friction than items 2–3; independent of them.
- **Boundaries:** Check for open return Issues before discontinuing. No change
  to advisory packet content rules.

### 5. Change Complete reconciles with the default branch and uses `./osgk integrate`

- **Identity:** `complete-changes-through-integrate`
- **Status:** Done; [complete-changes-through-integrate](../../../openspec/changes/archive/2026-10-20-complete-changes-through-integrate).
- **Outcome:** Change Complete brings the change up to date with the latest
  default branch itself and escalates only conflicts that need a decision.
  - Before archiving, it merges the current default branch into the change
    branch in a recorded reconciliation commit. It does not route the change
    back to Change Execute and Change Review for that merge.
  - It resolves low-risk cases without asking the owner: clean merges;
    generated files, which it regenerates from the merged sources; edits to
    the same file that do not overlap, including specs where each side
    changes different requirements; and roadmap status lines.
  - It then proves the result: validation and tests pass, generated files
    are current, and the merged accepted specs contain exactly the accepted
    delta plus what is already on the default branch. A failed check makes
    the conflict complex.
  - It escalates only complex conflicts: overlapping edits to the same
    requirement or code, any resolution that would change accepted meaning,
    or a failed check. The owner gets the exact conflict and the options
    (keep the default branch, keep the change, or route to Change Execute).
    Full review repeats only when the owner chooses that route.
  - Evidence records each conflict, how it was resolved and the proof.
  - Merge, push and read-back move onto `./osgk integrate`. Completion's
    accepted/completion checkpoints, archive and roadmap-protection steps
    stay its own.
- **Primary real use scenario:** A change whose default branch moved after
  acceptance, with a generated-file conflict and a non-overlapping spec edit
  like the 2026-10-17 failure, completes without owner input or another
  review. Its evidence records A, the reconciliation commit, C, T and M. A
  rehearsed overlapping edit to one requirement stops and asks the owner.
- **Dependencies:** Item 1.
- **Why now:** Next. Every completion against a moving default branch pays the
  Execute-and-review detour, and the owner hit it on 2026-10-17. Items 2 and
  4 are friction-ordered and can wait.
- **Boundaries:** Acceptance keeps its meaning: automatic resolution may only
  combine accepted work with the default branch, never change either. No
  rebasing and no force pushes. `./osgk integrate` keeps stopping on conflict;
  reconciliation happens in completion before it.

## Decisions and rejected paths

- **Direct integration only.** Owner decision: personal projects need no
  pull-request route. Auto-merged pull-request fallback and an opt-in setting
  were rejected as unneeded.
- **Commands, not prose.** Guidance alone has failed to keep branches clean,
  and writing the merge procedure in several workflows invites drift.
- **Three items instead of five** (folding 4 and 5 into 1) was rejected:
  Issue removal touches about 20 unrelated `governed-work` requirements, and
  moving Change Complete inside item 1 risks the most-used route.
- **OSGK archiving Paseo workspaces** was rejected: they hold owner tabs.
- **Rebasing topic branches** was rejected: it invalidates recorded
  checkpoint identities and needs force pushes.
- Items 2–5 depend only on item 1. Item 3 is done. On 2026-10-17 the owner
  moved item 5 ahead, giving 5 → 2 → 4; the order follows owner friction, not
  a technical constraint.

## Revision triggers

- A project needs a pull-request route or protected default branch.
- The rehearsal shows the cleanup checks cannot be made deterministic.
- Paseo changes how temporary workspaces are created or archived.
- Item 3's initiation needs a different integration interface.

## Pending strategic decisions

None.
