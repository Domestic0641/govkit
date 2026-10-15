# Automate roadmap workflow transitions

## Why

Two roadmap lifecycle transitions fail in practice:

1. **Roadmap placement contradicts itself.** The [isolated roadmap workspace](../../../../.openspec-kit/standards/harness-workspaces.md#isolated-roadmap-workspace) rule says a roadmap request may start from any workspace. The current session then writes to a temporary `roadmap/<identity>` worktree through each command's working directory, without restarting. Other rules contradict this. A Paseo destination's startup directory and `PASEO_AGENT_CWD` must match the roadmap worktree, and the shared workflow rule tells a Paseo-bound agent to hand off when they do not. Roadmap Develop forbids "command-cwd substitution". Governance's placement check also reports a roadmap target as `mismatch … expected main` from any topic branch. Together these make agents tell the owner to stop and start a fresh session on the default branch.
2. **Completing a change never marks its roadmap item done.** Change Complete deliberately treats a stale item status as immaterial and writes no roadmap bytes, so the owner must run a separate manual roadmap update after every completed item.

## What Changes

- **Placement fix (restoration).** Remove the contradictions, so the documented Roadmap Develop process works from any workspace. The current session operates in the qualified temporary roadmap worktree with an explicit command working directory. Session startup-directory and `PASEO_AGENT_CWD` checks remain for change lifecycle mutation only. Destination qualification, scope isolation, review, explicit publication approval and merge verification are unchanged. An owner-started handoff remains only when the host genuinely cannot create or use the worktree safely. Governance's placement check reports a roadmap target as workflow-qualified instead of as a default-branch mismatch.
- **Completion writes the item status.** When the completed change records one exact roadmap item as its origin, Change Complete sets only that item's **Status** field to `Done`, with a link to the archived change, inside completion checkpoint C. The historical-roadmap merge-tree guard admits exactly that one-line difference and still protects everything else.
- **Strategic consequences reach Roadmap Develop automatically.** Some completions have strategic consequences: resequencing, objective or boundary changes, a fully completed objective needing an archive decision, or an ambiguous or missing item. Change Complete then hands its reconciliation input to Roadmap Develop in the same run instead of leaving the owner to discover and start it. Roadmap Develop keeps its own placement, protected-strategy confirmation, review and publication approval.
- **Fewer roadmap statuses.** Item status records only `Proposed` or `Done`. `Ready` and `Active` are removed from the template, standard and accepted requirements. Change Initiate already checks real dependencies and authority, so the roadmap no longer tracks change progress. Existing labels in current roadmaps stay informational and non-blocking. This change does not rewrite them.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: session-placement checks are limited to change lifecycle mutation. The roadmap lane admits command-cwd operation. The historical-roadmap guard admits the completion status edit.
- `roadmap-development`: two-value informational status. Parallel independent items are no longer marked Ready or Active. The source session is preserved while operating in the roadmap worktree.
- `change-completion`: completion writes the origin item's status in C. Material strategy is routed automatically to Roadmap Develop.
- `change-initiation`: status presentation uses the reduced status set.

`change-execution` scenarios that mention "Ready or Active" labels are unchanged-compatible. They state that a legacy label never qualifies or blocks execution, and that remains true for labels left in existing roadmaps.

## Impact

- Standards: `.openspec-kit/standards/workflow-rules.md`, `harness-workspaces.md`, `roadmaps.md`, `operations-and-handoffs.md` (historical-roadmap guard).
- Skills: `.agents/skills/osgk-roadmap-develop/SKILL.md`, `osgk-change-complete/SKILL.md`, `osgk-change-initiate/SKILL.md`.
- Template: `.openspec-kit/templates/roadmap.md`.
- Runtime: `.openspec-kit/lib/agent-action-runtime/targets.mjs` `classifyPlacement` and its focused test in `tests/agent-action-runtime.test.mjs`.
- Practice archive: `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and focused coverage in `tests/openspec-archive-rehearsal.test.mjs`; include only the explicitly selected prepared roadmap file in the quarantined tree.
- Accepted specifications through the deltas above.
- No roadmap files under `roadmaps/` are edited by this change. No Windows host actions, no publication beyond the repository's recorded `balanced` policy at completion, and no new helper, registry or workspace manager.

## Origin and authority

The owner reported both defects while `report-execute-ledger-progress` awaited Human Acceptance and approved this change name and Change Initiate entry. The owner directed creation of `change/automate-roadmap-workflow-transitions` at `e30b28413c2b9134df74878343ba59deab50d2c1` with `git branch`, followed by `paseo-workspace.mjs --apply` on its existing-branch route. Then the owner decided:

- "change complete should do direct roadmap update to status of that item only";
- "i dont think we need to track ready as a status. change initiate will check what is ready and wont proceed if the dependencies arent satisfied. lets reduce what change status information is tracked in the roadmap"; and
- "i approve that please go ahead."

The owner also clarified that completion "typically" means marking the current roadmap item complete. Source: Pi session `01a14064-a495-734d-9543-878ba98d9835`. This plan-writer session was launched with owner approval ("opus 5.5 low"). Planning approval grants no implementation authority.

The base inherits unmerged `report-execute-ledger-progress` work (Human Acceptance 1 pending), so the owner can exercise the updated Execute reporting during this change. This plan neither reviews nor authorizes that inherited work.

## Standalone relationship and boundaries

The owner approved a standalone corrective route after disclosure that it overlaps the CLI Agent Actions roadmap's "Conditional placement" section. That section keeps existing placement rules as the baseline and promotes a placement capability only on demonstrated need. This change corrects existing rules and one existing projection. It adds no placement capability and changes no roadmap strategy. Published default checkpoint at planning: `origin/main` `62b9a678312a47e3f8ab0203d66a1ba35f415f9f`.

Non-goals:

- no automatic objective archive or successor selection;
- no generic workspace manager or new helper;
- no weakening of roadmap review, confirmation, publication, overlap or Git safety;
- no Change Complete edits to roadmap fields other than the origin item's Status line.

## Dependencies and risks

- **Inherited unmerged work.** This branch contains `report-execute-ledger-progress` commits. Integrating this change before that change completes would carry its commits into default. Change Complete for this change must stop unless `report-execute-ledger-progress` is integrated first or the owner explicitly accepts carrying it.
- **Live tests.** Human Acceptance runs real agent sessions (about 15–30 minutes each). Human Acceptance 1 publishes a real roadmap edit, only with owner approval at publication.
- **Shared skill surfaces.** CLI Agent Actions items may later edit the same skills, which could cause merge conflicts. Those items must preserve the corrected placement and completion rules.

## Evidence and Acceptance Plan

### Automated Evidence 1: Placement projection

A focused test in `tests/agent-action-runtime.test.mjs` asserts that `classifyPlacement` for a roadmap target on a change branch returns status `roadmap-isolated-workspace` with `requiredBranch: null`. It also validates that result against the strict `working-confirmation-result` schema (HA1 found the enum omitted it). Existing change and improvement classifications are unchanged. Run `./osgk-test`. Expected: all fast tests pass.

### Automated Evidence 2: Contract consistency

After editing, search `.openspec-kit/`, `.agents/skills/osgk-*`, `openspec/specs/` and the deltas for these leftovers:

- `PASEO_AGENT_CWD` or startup-cwd requirements applied to roadmap work;
- "command-cwd substitution" prohibitions on the roadmap lane;
- `Ready` or `Active` offered as roadmap statuses;
- statements that Complete makes no roadmap status write, or that roadmap continuation from Complete is manual.

`openspec/specs/` hits are judged against the post-archive result (the deltas). Record each remaining hit with its disposition in `evidence.md`. Run `openspec validate automate-roadmap-workflow-transitions --strict`, the practice archive, focused link checks on edited Markdown and `git diff --check`. Expected: no unresolved contradiction, validation passes.

For D3, extend the existing practice-archive helper as specified in design D3
and run `node --test tests/openspec-archive-rehearsal.test.mjs`. A focused
fixture must prove that the selected uncommitted roadmap Status edit affects
the merge result, reports a roadmap conflict when T changed that entry, and
leaves unrelated working-tree files excluded. Also exercise a roadmap absent at branch HEAD but tracked at T: selection must
reach normal merge evaluation, including any roadmap add/add conflict, rather
than fail setup. Inspect the completion procedure's restoration of exact
preparation-entry bytes or absence before every failure stop/fallback; do not
claim live restoration from prose inspection. Check the no-option route and
invalid path refusal, and preserve real refs, index, working files and objects.
This adds mechanical evidence, not a substitute for either live acceptance.

### Human Acceptance 1: Live roadmap update from a change workspace (real repository)

After Execute, the owner starts a real Paseo/Pi session in this change's worktree, which carries the updated kit. The owner asks for a real roadmap update: normalizing the legacy `Ready`/`Active` labels in `roadmaps/cli-agent-actions` and `roadmaps/openspec-and-governed-workflows` to the two-value vocabulary. Expected:

- Governance's placement line reads "workflow-qualified", not "expected main";
- the agent does not tell the owner to stop and start a fresh session on default;
- it qualifies a `roadmap/<identity>` worktree from verified default and authors there by command cwd;
- it obtains review and explicit publication approval, then merges;
- the change worktree is untouched.

This publishes a real roadmap edit only with the owner's approval at that point. Record the session locator, observations and owner decision in `evidence.md`.

### Human Acceptance 2: Live final-item completion in a disposable repository

Owner-approved simplification (this plan update): the single-item edit cases are no longer separate live sessions. The Status-conflict, failed-rehearsal restore and target-only roadmap cases are covered by `tests/openspec-archive-rehearsal.test.mjs` (Automated Evidence 2). The ordinary Done edit, the wrapped Status entry and preservation of newer roadmap text on `main` are folded into the one live run below.

`ha2-setup.sh` (no arguments) prepares one disposable repository under `/tmp` with a local bare `origin`, this branch's kit, a three-item roadmap whose items 1 and 2 are `Done`, and a tiny marker change originating from item 3. Item 3's Status entry spans two lines, and after the change branch is cut, other roadmap text is changed and pushed on `main`.

The owner starts one Paseo agent whose working directory is the sandbox's change worktree (so the hosted-session check can pass). That session runs the fixture's genuine Plan Review, Execute and Change Review; the owner then decides fixture acceptance and the session runs the real Change Complete. Expected:

- C replaces item 3's whole wrapped Status entry with one `Done` line with the archive link, leaving no orphaned text and no other roadmap edits;
- `origin/main` keeps the newer `main`-side roadmap text and shows item 3 Done;
- with every item Done, the session enters Roadmap Develop by itself (new frame submitted) and asks about archiving the objective, writing no strategy before the owner confirms.

Record the setup output, session locator and observations in `evidence.md`. The disposable repository is deleted after evidence is recorded. Acceptance requires the owner's decision after these observations; nothing is inferred.

Recovery: a setup slip in the disposable repository may be fixed and the run repeated, up to two reruns. A behavioral failure is not retried to get a pass; it returns through the existing correction route.
