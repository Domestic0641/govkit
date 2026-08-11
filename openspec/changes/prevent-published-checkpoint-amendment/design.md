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

- Make “unpublished” a fresh, observable, remote-aware safety claim.
- Preserve amendment-based one-commit convergence when that claim is proven.
- Detect and recover the narrow publish-during-amendment race without merging
  or rewriting shared history.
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
current working hash, parent, and intended tree; discovers configured remotes;
refreshes relevant publishing refs without pushing; and checks whether a
publishing ref contains the working hash. No remote is a valid local-only
case. A configured remote that cannot be refreshed makes status unreliable and
therefore unsafe to amend.

The exact ordinary Git command sequence may vary by supported environment, but
the evidence must distinguish remote discovery, refresh result, ref-containment
result, and any limitation. Raw credential-bearing remote values do not belong
in public evidence.

Rejected alternatives:

- Make every default-branch commit immutable: conflicts with the confirmed
  one-commit workflow and creates avoidable review commits.
- Inspect only cached remote-tracking refs: misses publication from another
  clone and can be stale.
- Force-push the amended commit: rewrites shared history and requires remote
  authority the lifecycle workflow does not have.

### Recheck the captured predecessor after amendment

The pre-check cannot be atomic with another Git client. The workflow therefore
retains the predecessor hash and intended tree and refreshes publication state
immediately after amendment. When the predecessor became published during the
window, the amended commit is treated as a provisional local object, not the
branch result. Recovery constructs one successor with the intended tree and
the published predecessor as parent, moves only the current local branch from
the provisional amendment to that successor with an expected-old-value guard,
and verifies tree identity, ancestry, clean state, and absence of a recovery
merge. It never updates the remote.

This is the existing consolidated-successor exception applied to a detected
race, not a second correction batch. If the expected local or remote facts
changed again, recovery stops instead of guessing.

Rejected alternatives:

- Merge the remote predecessor: can reintroduce obsolete artifacts, as the
  incident demonstrated.
- Rebase or reset without preserving and verifying the intended tree: risks
  loss or unintended content changes.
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
- **[Risk] The post-check still cannot eliminate every later race** → State the
  limitation honestly, keep final ref checks close to the mutation, and use
  fast-forward-only Sync as a separate guard.
- **[Risk] Recovery changes the local branch after amendment** → Require exact
  expected hashes, identical intended tree, clean-state verification, and no
  remote mutation; stop on any mismatch.
- **[Risk] More safety creates more commits** → Preserve amendment whenever
  unpublished status is proven and use only one consolidated successor after
  publication.
- **[Risk] User guidance implies automatic enforcement** → State explicitly
  that configuration is user-controlled and repository-local when chosen.

## Migration Plan

No data or repository-history migration is required. Existing commits remain
unchanged. After delivery, new governed amendment decisions use the stronger
evidence rule; users may independently opt into fast-forward-only pull.
Rollback restores the previous instructions, guidance, tests, and accepted
requirement without changing Git history or configuration.
