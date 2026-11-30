# Where ideas and changes live in Git: the placement decision

This file keeps the assessment behind the owner's decision of 2026-11-17 and
the conditions attached to it. Item P of the [roadmap](roadmap.md) adopts the
decision into the design text. This file grants no planning or build
authority.

## The decision

**Option 3** (owner, 2026-11-17: "ok i choose option 3"):

- Ideas stay together on the orphan `ideas` branch, as designed.
- Each change gets its own branch and worktree when its meaning is approved
  at `change.propose`, and keeps them until it completes.

This reverses principle 15's "planning does not fork" (settled 2026-10-25)
for changes. It keeps it for ideas, which write their records without a
checkout.

## The question and the owner's criteria

During adoption (conversion item A4b), eight questions came up about
sessions that share the primary checkout (Q2 to Q9 in the A4b owner file).
The owner deferred them and asked for an independent assessment of where
ideas and changes should live in Git, and when a change forks. The
criteria, in the owner's words: "reduce commits to main, prevent
conflicts/overlaps with agents, while creating a system that reduces
barriers/overhead/complexity".

The assessment was made in a fresh session (Claude Opus 5.5, high) that had
not seen the discussion. It read the infrastructure requirements, principle
15, the B3 spike report, the A4b owner file and the sessions mapping, the
related-ideas, follow-up and overlap rules in `framework.md`, and today's
kit behaviour.

## The options

| | Commits to `main` | Conflicts between agents | Overhead and complexity |
|---|---|---|---|
| **1. Design as adopted:** ideas on `ideas`; a change is planned on `main` and forks at execution | Most: every planning step of every change commits to `main` | Worst: every change planner shares the primary checkout, which is where Q2 to Q9 come from | No branch until execution, but it needs eight shared-checkout rules and their runtime proofs |
| **2. Every idea and every change on its own branch for its whole life** | Fewest | Fewest | Highest: about a hundred idea branches in three months that can never be deleted, and follow-ups written across branches |
| **3. Ideas on `ideas`; each change on its own branch from meaning approval** | Few: one merge per finished change, and ideas never touch `main` | Few: the primary checkout holds only untracked idea drafts | Close to today's kit, plus one small read helper |
| **4. Draft somewhere temporary and merge at each approval** | Many: one merge per approval | Few | Two isolation mechanisms at once |

## Why option 3

1. **Option 1 adds hundreds of direct commits to `main`.** Since
   2026-10-01, 102 changes were archived. Before its first `execute` commit
   each made a median of 4 planning commits; the mean is 5 to 7, depending
   on which commit subjects count as planning. Under option 1 those, about
   540 to 680 commits, would land on `main`. In the same period `main`'s
   first-parent history had 194 merges and about 30 direct commits (29 to
   33, depending on the time-zone cut), so its history would more than
   triple. The counts come from commit subjects; v2 commits once per route,
   which is a similar granularity.
2. **Most of Q2 to Q9 come from option 1.** Under option 3 no governed step
   commits from the primary checkout's working tree: ideas and follow-ups
   are committed to `ideas` without a checkout (B3's method), and each
   change's records are written in its own worktree. Q4 to Q6 and Q8 fall
   away. Q2, Q7 and Q9 keep today's meaning with little left to decide, and
   Q3 becomes rare.
3. **Option 1 delays the fork only briefly.** Execution follows
   the approval of the meaning with no second approval (A6b's departure D6),
   so under option 1 a plan lives on `main` only for the short `change.write`
   and `review.planning` stretch. It pays the commit and shared-checkout
   costs for that stretch alone.
4. **Option 1 conflicts with the publication policies.** Under `balanced`,
   planning commits are either published to the shared default branch or
   stay local and leave local `main` ahead of `origin/main`, and
   `osgk integrate`, which builds from the remote tip, can then no longer
   fast-forward it. Under `manual`, every planning step would need its own
   push authority. In a repository that requires pull requests, no planning
   step could commit. Option 3 behaves like today's kit under every policy.
5. **Abandoned plans stay off `main`.** Under option 1 a withdrawn plan
   leaves `openspec/changes/<name>/` on `main`, where `openspec list` shows
   it as active, until a further commit removes it.
6. **It fits the planner decision of 2026-11-16.** The planner session stays
   in the primary checkout and already runs every command for its change
   inside the change's worktree. Only the moment the worktree is created
   moves earlier.

**Why not option 2.** It gives ideas nothing that the single `ideas` branch
does not: idea folders do not overlap, and their writes need no checkout. It
adds branch sprawl, and each follow-up would have to be written onto another
target's branch. Separate branches do not leave ideas with "stale copies" of
each other, since a helper can read every branch tip without a checkout;
the real costs are the sprawl and the follow-ups.

**Why not option 4.** For ideas it is today's intake-and-merge to `main`,
which the `ideas` branch replaces. For change planning it adds merges to
`main` at each approval and isolates no better than option 3.

## Conditions of the decision

Item P adopts these with the decision:

1. **A read helper for active changes.** Actions that read active changes
   (`idea.intent`'s `read-context`, the solution overlap check at
   `change.propose`, `sequence-status` and routing) read them from
   `change/*` branches, local and published, without a checkout. Today's
   kit reads only the published default branch and so misses plans in
   progress; this improves on it.
2. **Idea and follow-up drafts stay off the default branch.** For example,
   `ideas/` and `follow-ups/` are listed in the default branch's
   `.gitignore`. Commits to `ideas` use B3's method with the old-tip guard,
   and retry when the tip moved or a push was rejected.
3. **A withdrawn change stays reachable.** The idea ledger's "became" entry
   names a commit on the change branch. A change withdrawn before
   completion keeps its tip under an archive ref, so that link still
   resolves.
4. **Q2 to Q9 are decided again** with the owner under option 3. The
   recommended answers in the A4b owner file are input.

## Limits and when to revisit

- How often plans are abandoned was not measured. The cleanup inventory
  shows retained change branches but cannot tell abandoned from integrated.
- The simplest alternative was option 1 with the eight recommended answers
  to Q2 to Q9: no rework, but it kept the growth in `main` commits, the
  conflict with the publication policies, and three runtime proofs (telling
  another session's change on one's own path, a commit landing between the
  check and the commit, and the retry when Git is busy).
- Revisit option 1 if creating a worktree or adapter workspace at meaning
  approval proves costly in practice, or if the read helper cannot reliably
  see change branches across hosts.

## Sources

- `openspec-kit2/docs/principles.md`, principle 15.
- `openspec-kit2/docs/infrastructure-requirements.md` §3.2 ("Where things
  live in git") and §3.7 to §3.10.
- [B3 report](../../../openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md).
- The A4b owner file, Q2 to Q9, and the sessions mapping, "Sessions that
  share the primary checkout: the two cases", both in
  `roadmaps/action-framework-conversion/workspace/` on the A4b change branch
  (`change/adopt-remaining-drafts`).
- `openspec-kit2/framework.md`: `planning.unique-meaning`, `idea.summary`,
  `change.propose`, `worktree`.
- `.openspec-kit/standards/operations-and-handoffs.md`: publication policy
  and direct integration.
