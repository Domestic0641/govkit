## Context

The shared checkpoint table already distinguishes a safe unpublished working
commit from a published or otherwise unsafe predecessor, but “no known
publishing ref” did not define a fresh remote observation. In the observed
incident, VS Code Sync published the working commit and updated `origin/main`;
the workflow amended it seconds later without rechecking that ref. A later
Sync merged both histories and resurrected obsolete lifecycle artifacts.

The design must close that evidence gap without discarding the established
one-durable-commit behavior or adding a Git controller. See `proposal.md` and
the `governed-review` delta for the accepted behavior.

## Goals / Non-Goals

**Goals:**

- Make current publishing-ref absence a fresh, observable, conservatively
  bounded safety claim without calling it proof of never-publication.
- Preserve amendment-based one-commit convergence when that current claim is
  established.
- Detect a same-repository publish-during-amendment race and stop without
  automatic ref recovery, merging, or history rewriting.
- Give users an independent Sync fail-safe they control.

**Non-Goals:**

- Serializing all Git clients, adding locks or hooks, or guaranteeing that no
  concurrent process can change refs after the final observation.
- Automatically changing repository or global Git configuration.
- Preventing users from deliberately pushing an in-progress checkpoint.
- Replacing ordinary Git commands with a checkpoint executable.

## Decisions

### Keep publication state in the existing checkpoint decision

Operations remains the sole owner. Immediately before amendment it records the
current working hash, parent, and intended tree and resolves one publishing
remote in Git's precedence order: the branch's `pushRemote`, then
`remote.pushDefault`, then the branch's configured remote. No configured remote
is a valid local-only case. More than one plausible destination, a differing
fetch and push endpoint, multiple URLs, a restricted or excluding fetch
refspec, or absence of a full remote-head mapping makes the topology ambiguous
and therefore unsafe to amend.

For the supported common topology, one refresh of the selected named remote
must succeed immediately before amendment. Publication is positive when the
working commit is an ancestor of any freshly mapped remote-tracking branch,
not only when it equals a tip. Absence establishes only that it is not currently
reachable from those declared observed refs. It cannot prove that the commit
was never published and later removed or that it was not manually sent to an
undeclared destination.

The exact ordinary Git command sequence may vary by supported environment, but
the evidence must distinguish remote discovery, refresh result, ref-containment
result, and any limitation. Raw credential-bearing remote values do not belong
in public evidence.

Rejected alternatives:

- Make every default-branch commit immutable: conflicts with the confirmed
  one-commit workflow and creates avoidable review commits.
- Inspect only cached remote-tracking refs before amendment: misses publication
  from another clone and can be stale.
- Force-push the amended commit: rewrites shared history and requires remote
  authority the lifecycle workflow does not have.

### Stop on a detected post-amendment race

The pre-check cannot be atomic with another Git client. The workflow therefore
retains the predecessor hash and intended tree and, immediately after
amendment, cheaply rechecks the already-mapped remote-tracking refs without a
second network refresh. This detects the observed same-repository Sync pattern
because Git updates its tracking ref after pushing. If the predecessor has
become contained, the workflow reports the predecessor, provisional amended
commit, intended tree, ref relationship, and exact qualified recovery needed,
then stops. It does not move a branch, create a successor, merge, reset, push,
or rewrite automatically.

Publication from another clone after the pre-check may remain invisible until
the next fetch. Fast-forward-only pull is the final guard that prevents that
later discovery from becoming an automatic merge. Recovery then requires a
separately qualified operation based on the exact observed topology.

Rejected alternatives:

- Merge the remote predecessor: can reintroduce obsolete artifacts, as the
  incident demonstrated.
- Automatically construct and install a successor: adds lifecycle ownership,
  local-ref mutation, index/worktree recovery, and testing complexity for a
  narrow race; explicit stop is safer and cheaper.
- Introduce a cross-process lock: editor and external Git clients would not
  reliably honor a Kit-owned lock.

### Recommend fast-forward-only pull as defense in depth

User-facing guidance will show the repository-local `pull.ff=only` choice and
explain its consequence: Sync fails visibly on divergence. The Kit will not run
the configuration command automatically. This guard prevents the later merge;
it neither proves a commit unpublished nor replaces the workflow checks.

### Prove behavior with disposable remotes

Focused tests will create temporary repositories and bare remotes to exercise
the actual Git topology. They may implement test-only orchestration but will
not add a production helper. Structural checks will ensure lifecycle skills
continue to delegate checkpoint mechanics to Operations.

## Documentation Plan

- **Scope element:** Checkpoint decision and evidence procedure. **Audience and
  lasting need:** Every governed workflow must classify amendment safety the
  same way. **Document and location:**
  `.openspec-kit/standards/operations-and-handoffs.md`. **Action:** UPDATE.
  **Proof:** structural ownership assertions and disposable-remote scenarios.
- **Scope element:** Safe editor synchronization. **Audience and lasting need:**
  Kit users need a visible defense against automatic divergence merges.
  **Document and location:** `.openspec-kit/docs/getting-started.md` and the
  smallest necessary README link or summary. **Action:** UPDATE. **Proof:**
  link/structure checks and a fresh-reader interpretation of the setting,
  limitation, and recovery boundary.
- **Scope element:** Lifecycle skill consumers. **Audience and lasting need:**
  Agents must apply the owning Operations rule without duplicating it.
  **Documents and locations:** only direct `.agents/skills/osgk-*` consumers
  whose current thin reference is insufficient. **Action:** UPDATE IF NEEDED.
  **Proof:** consumer inventory and no duplicate decision ladder.

## Risks / Trade-offs

- **[Risk] Remote refresh adds latency or fails offline** → Treat failure as
  unsafe to amend and retain a clear successor/stop route; never guess.
- **[Risk] Current refs cannot prove historical non-publication** → Name the
  claim narrowly, include a published-then-moved scenario, and never call it
  never-published proof.
- **[Risk] The cheap post-check cannot observe another clone immediately** →
  State the limitation and use fast-forward-only Sync to stop the later
  divergence rather than merging it.
- **[Risk] More safety creates more commits** → Preserve amendment whenever
  current publication evidence is reliable and use only one consolidated
  successor after a pre-amendment publication finding.
- **[Risk] User guidance implies automatic enforcement** → State explicitly
  that configuration is user-controlled and repository-local when chosen.

## Migration Plan

No data or repository-history migration is required. Existing commits remain
unchanged. After delivery, new governed amendment decisions use the stronger
evidence rule; users may independently opt into fast-forward-only pull.
Rollback restores the previous instructions, guidance, tests, and accepted
requirement without changing Git history or configuration.
