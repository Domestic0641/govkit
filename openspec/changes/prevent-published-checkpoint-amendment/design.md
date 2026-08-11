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
- Make every verified owner-approved improvement create or enhancement durable
  as one exact local checkpoint without promoting the packet.

**Non-Goals:**

- Serializing all Git clients, adding locks or hooks, or guaranteeing that no
  concurrent process can change refs after the final observation.
- Automatically changing repository or global Git configuration.
- Preventing users from deliberately pushing an in-progress checkpoint.
- Replacing ordinary Git commands with a checkpoint executable.
- Folding improvement packets into unrelated lifecycle commits or granting
  branch, remote, roadmap, change, or implementation authority.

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

### Keep Sync defense with the canonical Operations mechanics

The canonical Operations mechanics may name repository-local `pull.ff=only` as
defense in depth and explain its limitations. Installation/onboarding guidance
and the Kit README will not carry this internal amendment-safety material. The
Kit will not run the configuration command automatically. The guard prevents a
later merge; it neither proves a commit unpublished nor replaces workflow
checks.

### Checkpoint each approved improvement capture locally

Improvement Capture is advisory and has no lifecycle phase, but its approved
local write still needs a durable ownership boundary. It consumes the same
Operations checkpoint framework as governed workflows rather than a separate
Operations subsection or procedure. After authoring and
successfully verifying fidelity to the settled and approved packet, the
workflow will stage only the exact created or enhanced packet paths, inspect
the staged names and diff, run its proportionate validation, and create one
local `improvement: <short description>` commit. The pre-write confirmation
must disclose that local commit effect and its proposed message so capture
approval covers it explicitly. Separable unrelated dirt remains unstaged.
Inseparable overlap, failed validation, an unavailable Git repository or
identity, a failed commit, or an unresolved fidelity mismatch stops with the
exact uncommitted state.

Every later approved enhancement is a distinct capture operation and creates a
new `improvement:` commit. It never amends the earlier packet checkpoint merely
to reduce commit count. The ordinary amendment-safety procedure remains for
the governed workflow runs it owns; improvement capture does not create an
automatic review-record amendment cycle.

Local checkpoint authority ends at the commit. For a sanitized Governance Kit
packet, any branch creation, push, or draft pull request still requires the
existing second exact preview and authorization. That preview may reference
the already-created local packet commit, but capture approval never authorizes
the remote effects.

This order composes without depending on
`add-proportional-improvement-review`: under the current contract, “settled”
means the discussed and approved packet; after that change is delivered, it
means the proportionally reviewed and approved packet. The checkpoint rule and
its proof remain the same in either state.

Rejected alternatives:

- Leave approved packets as working-tree dirt: obscures ownership and allows
  later governed commits to absorb them accidentally.
- Fold a packet into the next roadmap or change commit: falsely couples
  advisory intake to lifecycle authority and loses an independent capture
  checkpoint.
- Amend an earlier packet checkpoint for enhancements: rewrites durable intake
  history and recreates the publication-safety problem this change addresses.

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
  Agents applying amendment mechanics need the defense-in-depth limitation;
  installation and onboarding readers do not. **Document and location:**
  `.openspec-kit/standards/operations-and-handoffs.md`. **Action:** UPDATE the
  canonical mechanics only; remove the delivered Getting Started and README
  additions. **Proof:** focused structure and fresh-reader checks.
- **Scope element:** Lifecycle skill consumers. **Audience and lasting need:**
  Agents must apply the owning Operations rule without duplicating it.
  **Documents and locations:** only direct `.agents/skills/osgk-*` consumers
  whose current thin reference is insufficient. **Action:** UPDATE IF NEEDED.
  **Proof:** consumer inventory and no duplicate decision ladder.
- **Scope element:** Local Improvement Capture checkpoint. **Audience and
  lasting need:** Agents and owners need approved new and enhanced packets to
  be durably attributable without implying promotion or remote submission.
  **Documents and locations:** `.agents/skills/osgk-improvement-capture/SKILL.md`,
  `.openspec-kit/docs/improvement-proposals.md`, and the shared Operations
  checkpoint framework. **Action:** UPDATE with a thin consumer, not a separate
  Operations subsection. **Proof:** exact-path new and
  enhancement capture scenarios, mismatch and overlap stops, commit-history
  inspection, and remote-state preservation.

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
- **[Risk] A local improvement commit implies promotion or remote authority** →
  Label it an advisory packet checkpoint and preserve every later-effect gate.
- **[Risk] Enhancement rewrites a published or depended-on packet commit** →
  Always create a new `improvement:` commit for each approved enhancement.
- **[Trade-off] More improvement operations create more commits** → Accept one
  intentional commit per approved create or enhancement because it provides a
  durable ownership boundary and prevents unrelated lifecycle commits from
  absorbing proposal dirt.

## Migration Plan

No data or repository-history migration is required. Existing commits remain
unchanged. After delivery, new governed amendment decisions use the stronger
evidence rule; users may independently opt into fast-forward-only pull.
Existing improvement packets are not retroactively checkpointed or rewritten;
the new rule applies to later approved creates and enhancements. Rollback
restores the previous instructions, guidance, tests, and accepted requirement
without changing Git history or configuration.
