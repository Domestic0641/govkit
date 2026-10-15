# Direct integration and clean branches roadmap: initial review

## Authority and scope

The owner started Change Initiate for the improvement packet
`merge-approved-changes-without-pull-requests` on 2026-10-15. During planning
the owner added required cleanup, made upgrades build on the default branch,
chose direct integration only, moved external advisory work to manual
handoffs, kept Paseo workspaces human-managed except agent-created temporary
test workspaces, and asked for DIRECT side work. Because the result needed
several sequenced changes, the owner approved route A: pause the Initiate and
create this roadmap first. The owner then approved the complete previewed
strategy, item order 1 → 2 → 3 → 4 → 5, merging the default branch into topic
branches rather than rebasing, adoption of the item 1 packet, leaving the
item 3 packet unchanged, and the authoring sequence, with "i approve this".

Sequence: Authoring → automatic Review → separate owner publication decision.
No change initiation, implementation, leftover deletion or publication is
authorized.

Base B: published `main` `8cff3d592628df43964ce99004a846efcca676b9`, verified
by fetch. Duplicate check (`./osgk target-creation-check`, kind roadmap):
clear with complete coverage. Destination: `roadmap/direct-integration-and-clean-branches`
in the new registered worktree `/home/ubuntu/Dev/osgk-roadmap-direct-integration`,
created clean from B. The canonical checkout stays on `main`, clean.

Frozen paths: this collection's `roadmap.md` and `review.md`;
`improvements/archive/2026-10-15-merge-approved-changes-without-pull-requests/`
(`improvement.md` moved intact, `disposition.md` added); removal of
`improvements/features/merge-approved-changes-without-pull-requests/`.

## Writing reconciliation

Targets: the confirmed preview and `roadmap.md`. Audience: the owner and the
agent initiating each item. The roadmap keeps the confirmed meaning and adds
working identities for items 2, 4 and 5 (`isolate-direct-side-work`,
`discontinue-advisory-issue-transport`, `complete-changes-through-integrate`)
so later initiation has exact names; item 4's name was shown in the earlier
preview, and items 2 and 5 are naming only. The owner may rename them at
initiation.

## Automatic review

Preflight: automatic entry from confirmed Authoring; new target, Focused
rigor, context-integrated Stage 1. The strategy was developed and challenged
over several owner rounds, including an explicit minimum-sufficiency
re-check, so a further isolated review adds little.

Stage 1 checks:

- Objective and audience match the owner's stated friction.
- Each item has an outcome, real-use proof, dependency, reason for its
  position and boundaries. Items 2–5 depend only on item 1; the order is
  owner priority, recorded as such.
- Item 1 carries every confirmed decision: two commands, direct-only routes,
  removal of pull-request routes, default-tip install/upgrade, merge-not-rebase,
  Paseo rule, required cleanup and sweep, stable interfaces, no leftover
  deletion.
- Simpler alternatives and rejected paths are recorded with reasons.
- Packet adoption: source existed only under `features/`; archive destination
  was absent; `improvement.md` is byte-identical to B; source directory is
  removed; disposition links the roadmap item.
- Item 3's packet is linked and unchanged.

Stage 2: no correction findings. One nonblocking limitation: the archived
disposition of `target-upgrade-pull-requests-to-default-branch` still links
its destination at the former active path. It is an archived record outside
the approved scope and is left unchanged; the adopted packet's new archive
location and this roadmap are the current locators.

Result: stable for owner publication decision.
