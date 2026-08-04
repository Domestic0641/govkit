# Operations and handoffs

Use this standard for durable change-local support records, Git checkpoints,
and governed-action handoffs. The governance contract owns approval and scope
rules, modes, continuation, stops, safety, the canonical state block, and the
final control-return semantics.

## Durable roadmap review records

When Roadmap Develop review needs a durable episode, findings, dispositions,
validation, or limitation record, use one dedicated project-owned file linked
from the roadmap and its support brief. Keep that operational audit trail out
of the canonical roadmap and human-oriented strategic brief. The record is
evidence and does not become a second source of strategy, lifecycle state, or
authority.

## Durable change-local records

Schema artifacts remain authoritative. When substantial research, findings,
or approvals would obscure them, an action may create plainly named, linked
records such as `research.md` or `findings.md` under the change root.

These are proportionate support records, not mandatory placeholders, schema
artifacts, transcript archives, hidden state, or a parallel task system. Later
actions inspect relevant visible records as well as CLI-reported artifacts.

Before execution, use `plan-review.md` for material human feedback about a
complete plan and for independent-review packets, results, governing
dispositions, owner decisions, revisions, and validation. Once execution
begins, use `findings.md` for material owner input or an agent-produced finding
that needs assessment, disposition, correction routing, or resolution history.
Use the shared
[review and response rules](review-and-response.md) for review entry, both
finding stages, dispositions, correction returns, acceptance, and convergence.
Both files are optional when no material item needs a durable record.

Give each material item its own readable section, not a Markdown table. Keep
the stable labels, source, assessment, disposition, route, status, and
resolution fields required by the shared standard. Keep `findings.md` focused
on judgment and routing: do not transcribe the conversation, copy the task
ledger, or duplicate execution evidence.

Once execution begins, maintain one change-local `evidence.md`. Planning
artifacts state what must be proved; `evidence.md` records what actually
happened. Keep stable full `Automated Evidence <number>` and `Human
Acceptance <number>` labels and record the claim, command or observation,
result, actor or source, relevant path or commit, and limitation. Append
independent-review, human-acceptance, completion, archive, and roadmap-transition
results as those actions occur.
Keep the file concise, link findings and tasks instead of copying them, and
preserve it with the change after archive.

Keep `tasks.md` limited to implementation, required documentation, cleanup,
validation, evidence collection, and concise evidence status or links.
Independent review, finding decisions, human acceptance, completion, archive,
and roadmap transitions belong to their workflows and `evidence.md`, not to
unfinished delivery checkboxes.

## Overlap checks

Before planning, Apply, independent review, and completion or archive, resolve:

- the files or repository state the action may change; and
- the minimum files or state its named validation, review, acceptance, or
  completion evidence depends on.

Important overlap exists when concurrent work changes either set. A dependency
change does not automatically stop the action. If it cannot affect the named
claim, record that boundary and continue. If it makes evidence unreliable,
repeat only the affected check. If work or ownership cannot be separated
safely, put the actions in sequence or return for an owner decision. Do not
create a repository-wide inventory, global lock, or default managed worktree.

## Episode-atomic explicit-path checkpoint

Use ordinary, inspectable Git commands. A Roadmap Develop, Change Initiate,
Change Update, or Change Execute mutation opens one review episode owned by
that lifecycle mutation owner. The initial mutation, review record,
consolidated correction batch, bounded recheck, and at most one follow-up for
a defect newly introduced or exposed by that batch finalize as one durable
commit. Intermediate handoffs and record writes do not create extra commits.

1. Resolve the Git root and inspect the starting branch, commit, staged,
   unstaged, deleted, and untracked state.
2. Name the exact action-owned paths and evidence dependencies, identify
   overlapping pre-existing or concurrent work, and apply the overlap rules
   above.
3. For a review episode, record its id, mutation owner, target, generation,
   top-level session id or stable declared label, immutable base, expected
   provisional and final tree, lifecycle prefix and message, and predecessor
   and successor links. Roadmap, plan, and delivery are separate targets.
4. Review every action-owned changed file and the relevant diff. Run focused
   validation and `git diff --check`.
5. Stage only exact episode-owned paths, inspect staged names and the staged
   diff, and confirm unrelated work is excluded.
6. Create the unpublished provisional tip with the mutation owner's prefix:
   `roadmap:`, `initiate:`, `update:`, or `execute:`. A manual record-only
   review may instead create one `review:` episode commit. `complete:` remains
   the prefix for completion.
7. Give the isolated fresh review owner the immutable base, exact provisional
   tree and frozen packet. The fresh invocation completes both stages and its
   review records, returns one consolidated packet, and terminates. Do not
   resume or follow up with it. The presiding main-agent context applies any
   authorized same-owner correction and performs every bounded recheck.
8. Immediately before amending the provisional tip, verify all of the
   following and fail closed if any fact is missing or false:
   - the expected commit is unpublished `HEAD`, with the expected tree and
     parent;
   - no known local or remote publishing ref contains the tip and no reachable
     dependent commit names it as a parent;
   - staged, unstaged, untracked, and deleted paths are all episode-owned;
   - the recorded base is an ancestor and every evidence dependency remains
     reliable; and
   - focused validation and `git diff --check` pass.
9. Amend only that safe provisional tip, preserving its mutation-owner prefix
   and message. During the episode report the immutable base and current tree;
   report the final commit SHA only after the last amendment.
10. Finalize the current episode before a cross-lifecycle mutation handoff, a
    qualified stop, renewed-fresh return, unsafe-amend boundary, or owner
    response wait. The next mutation owner or later qualified response opens a
    linked successor episode from the finalized commit and never reopens the
    predecessor.
11. Report the final commit, evidence, predecessor and successor links,
    limitations, and remaining dirty paths.

A governed skill invocation includes local checkpoint permission for its exact
action-owned paths. It never implies push, publication, deployment, destructive
recovery, history rewriting outside the safe unpublished episode tip, or
permission to include unrelated dirt. A pending result returned at a qualified
stop finalizes its safe episode so a fresh session can reconstruct it. A
read-only or no-op action creates no commit; a manual review that writes a
record may create the one permitted record-only episode commit.

Do not automatically commit a failed validation, unsafe partial state, or
inseparable overlap. A lifecycle workflow may commit an evidence-only recovery
record after partial failure only when its own contract requires that durable
record and the affected paths remain safe and exact.

This procedure requires no controller, lifecycle mutex, hidden phase state,
phase-session file, generated inventory, or default kit-managed worktree.

## Handoff

Report:

- the phase, lifecycle position or current gate, selected target, and roadmap
  relationship when present;
- completed results and project-owned files changed;
- artifacts and visible support records, including `evidence.md` once
  execution has begun;
- validation, real-use evidence, review and acceptance status, and
  limitations;
- checkpoint state and remaining unrelated dirt; and
- exactly one recommended next governed action and the exact owner permission
  required before that action can begin.

End with the brief final footer and control-return line defined by
[governance](../GOVERNANCE.md#handoff-and-final-footer). Governance owns the
footer schema. The handoff reports the current frame; it does not activate a
gate, qualify the recommended action, or authorize it.
