# Proposal: adopt the placement decision into the design text (item P)

Short names used below: K is `openspec-kit2/`, and "the base" is
`origin/main@0d9942017e91`, the commit this change started from.

## Why

On 2026-11-17 the owner decided where ideas and changes live in Git
(`roadmaps/action-framework/placement-decision.md`, option 3):

- Ideas stay together on the orphan `ideas` branch.
- Each change gets its own branch and worktree when its meaning is approved
  at `change.propose`, and keeps them until it completes.

The adopted design text in K still says the opposite: a change is planned on
the default branch and forks at execution. The runtime items C2, C3 and S
build only from adopted text, so they would build planning on the default
branch. Item P is first in the runtime sequence for this reason.

Eight questions that A4b left open, Q2 to Q9, were deferred until this
decision was made. The owner has now answered them under option 3. Two label
fixes from conversion item 44 (e) edit the same text, so P makes them too.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **P** ("Where ideas and changes live
  in Git"), read from the published default tree at the base. Its status is
  Proposed. Its dependency, conversion A4b, is archived
  (`openspec/changes/archive/2026-11-18-adopt-remaining-drafts/`). The
  roadmap's current sequence puts P first. No other roadmap applies. Planning
  writes no roadmap file.
- **Owner confirmation, 2026-11-18.** The owner confirmed the protected
  meaning ("1. Yes but the reviewer should consider all possible alternative
  designs and assess against the criteria / 2 ok / 3 ok / Go!") and approved
  this work session ("Start the session"). The meaning, the answers to Q2 to
  Q9, the review direction and the models are kept in
  [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation covers the
  planning writes, the effect envelope in the design, and Change Execute once
  Plan Review returns the plan stable.
- **Checks before the scaffold.** The name check and the bootstrap preflight
  passed (OpenSpec 1.14.1, `spec-driven`). The workspace helper created the
  branch and the worktree (Paseo workspace `wks_db4cc984a871b709`). In the
  worktree, `--verify-session` returned `ready-for-scaffold`, and the
  ordinary preflight passed after the scaffold. The local `main`
  (`f012f622`) had diverged from `origin/main`, so the comparison with it is
  limited. It was not touched.
- **Session trace.** The planner session that discussed the meaning with the
  owner is Paseo agent `cb82d999-88d4-4380-a889-e45447966f35` (Pi session
  `01a1ec95-bfd4-744c-95b0-3a5d9f2942b7`). This plan was written in the
  session it launched in the change's worktree.
- **Improvement packet scan.** All ten active packets were read by title and
  purpose. None is used, edited or given a disposition:
  `bugs/kit-work-return-across-worktrees`,
  `bugs/persist-isolated-review-results`,
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction` and
  `features/title-close-and-resume-job-workers`.
- **Overlap.** No other change is active. Every `change/*` branch other than
  this one is merged into `origin/main`.

## What Changes

All edits are design text in K. Nothing is built.

1. **A change forks when its meaning is approved.** `change.propose`'s
   route creates the change's branch and worktree (helper `worktree`) and
   commits the change folder there. The idea's entries still go to `ideas`.
   `change.write`, `review.planning` and execution reuse the same branch and
   worktree. The planner session stays in the primary checkout, and from the
   approval of the meaning on it runs every command for the change inside
   the worktree. The commands, rules, Information items and worked examples
   that still plan a change on the default branch are rewritten to match.
2. **Active changes are read from their branches.** A new helper,
   `active-changes`, reads every unmerged `change/*` branch, local and
   published, without a checkout. "The active changes" is defined once, as
   what this helper returns. `idea.intent`'s `read-context` (through
   `project-context`) and `objective-sound`, the solution overlap check at
   `change.propose`, `sequence-status`, routing, the rule paragraphs that
   read related ideas and choose a follow-up's target, and the orphaned
   follow-up check read active changes through it.
3. **Idea and follow-up drafts stay off the default branch.** The default
   branch's `.gitignore` lists `/ideas/` and `/follow-ups/`, anchored at
   the repository root. A draft is written in the checkout of the target
   it belongs to. A route commits
   them onto `ideas` by B3's method, which needs no checkout, with the
   old-tip guard. The command retries when the tip moved or a push was
   rejected. It rebuilds on a moved tip only when the new commits touch
   none of its own paths; otherwise it stops with nothing lost, and the
   action re-reads those paths before it commits again. No governed commit
   is made from the primary checkout's working tree.
4. **A withdrawn change stays reachable.** Before the branch of a change
   withdrawn before completion is removed, its tip is kept on the archive
   branch `archive/change/<name>`, so the idea ledger's "became" link still
   resolves. It is a branch so that other hosts fetch it (design D5).
5. **Principle 15 and the infrastructure requirements are restated.**
   `docs/principles.md` principle 15, and
   `docs/infrastructure-requirements.md` §3.2 and §3.7 to §3.10.
6. **Q2 to Q9 are recorded.** Q2, Q3, Q7, Q8 and Q9 are adopted as answered
   (a). Q4, Q5 and Q6 fall away; the adopted text states the reason.
7. **One label command.** The label command has one name,
   `osgk session-label` (command `session-label`), which takes over what
   the `label` operation of command `session` said. `osgk session label`,
   that operation and the `.osgk-session-label` fallback are removed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement changes, so `.openspec.yaml` sets `skip_specs: true` (design,
"Specification impact").

## Boundaries and non-goals

- Design text in K only. No code, runtime, kit payload or front-end change.
- The `ideas` orphan branch stays as designed.
- No edit to the conversion roadmap or its records, including item 44 of
  the conversion workspace's `HANDOFF.md`, which P answers and leaves as
  written.
- No roadmap writes. Item P's status is reconciled by a separate Roadmap
  Develop lane after completion.
- How a change is withdrawn stays the routing layer's. P fixes only what
  keeps a withdrawn change's tip reachable.
- The other parts of item 44 (e), the live claims LC1, LC2 and LC4 and the
  label command itself, stay with C3 and S.
- `docs/framework-history.md`, `docs/review-design.md` and other dated
  history are not rewritten.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane that
  reconciles P's status reads them):
  - Item P's outcome describes the archive ref as "a Git reference kept
    outside the branch list, a new mechanism". The owner's decision and
    this change's confirmed meaning say only "an archive ref"; design D5
    keeps the tip on the branch `archive/change/<name>` instead.
  - Item C3 says it builds "the `osgk session` command with its `label`,
    `read` and `find` operations". After item 7 the label command is
    `osgk session-label`, and `session` has no `label` operation.
  - Item A1d holds an open point: how uncommitted follow-up files are
    made visible to the next action. Once drafts are ignored (item 3),
    `git status` no longer shows them, and the same open point now covers
    idea drafts too (design D3, "Uncommitted drafts"; Change Review round 1,
    RF1).

## Impact

- **Files:** `K/framework.md`, `K/schema/action-schema.md`,
  `K/docs/principles.md`, `K/docs/infrastructure-requirements.md`,
  `K/docs/rule-mechanics.md`, `K/docs/harness-adapters.md`, and nine
  worked-example files under `K/templates/examples/`. The design lists every passage.
- **Readers:** the runtime items that build from this text (W1, W2, C2, C3,
  S and later). The owner reads the result through the front end.
- **Checks:** `node bin/check-framework.mjs` and `node bin/check-server.mjs`
  in K must stay clean.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. No durable test is added, and
no live behaviour check is run: K governs no agent (design, "Agent-behaviour
surfaces").

### Automated Evidence

#### Automated Evidence 1: The design text checks clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:** every line of the first is `ok` (41 at the base, or
  more if the checker counts the new helper) with no failure; the second
  prints `0 problems`.

#### Automated Evidence 2: No adopted passage plans a change on the default branch

- **Check:** from K, `grep -rn -i -E` over `framework.md`, `schema/`,
  `docs/principles.md`, `docs/infrastructure-requirements.md`,
  `docs/rule-mechanics.md` and `templates/` for each of these patterns:
  `on the default branch, in the primary checkout`;
  `worktree is made when its execution starts`;
  `branch and worktree (come|are created) at execution`;
  `branch and worktree are execution's`; `\(execution does\)`;
  `At execution entry it resolves or creates`;
  `change folder[^.]{0,80}default branch`; `^default branch, .openspec/changes`;
  `on .main.` together with `2f7d8c4|4a1c9e7`; and `main. at .6c0d2b8`.
  Also `grep -rn "openspec list" templates/examples`.
- **Expected result:** no hit, except in a `Kit source` or `Notes` field
  or an IR §3.7 bullet that records the earlier design as superseded. Each
  such hit is listed in `evidence.md` with its field. No example says what
  the active changes are by `openspec list`.

#### Automated Evidence 3: One label command, and no fallback

- **Check:** from K, a read of command `session`'s operation list, and
  this search on one line:

  ```sh
  grep -rn -E 'osgk session label|command .session., .label.|`label` operation|osgk-session-label'
  ```
- **Expected result:** no hit outside `docs/framework-history.md` and
  dated provenance; command `session` lists eight operations, without
  `label`.

#### Automated Evidence 4: Every passage of design D8 is changed

- **Check:** `git diff --stat` and `git diff` of K against the base, read
  against D8's inventory.
- **Expected result:** each D8 passage is named in `evidence.md` with its
  changed text, and each extra passage found by the searches is listed with
  its disposition. No file outside K and this change folder changed.

#### Automated Evidence 5: Q2 to Q9 are recorded

- **Check:** `grep -n` in F and S for each D6 sentence.
- **Expected result:** each Q2, Q3, Q7, Q8 and Q9 sentence is found once,
  in the place D6 names; the Q4 to Q6 reason is in S §7; each has its
  provenance in a `Kit source` field or in S.

#### Automated Evidence 6: The plan validates

- **Check:** `openspec validate adopt-placement-decision --strict`.
- **Expected result:** valid.

### Human Acceptance

The owner's answers to Q2 to Q9 were given at planning and are kept in
`confirmed-meaning.md`; they are not asked again.

#### Human Acceptance 1: The adopted text says what the owner decided

- **Check:** at acceptance, the owner reads a short summary: for each of
  the seven parts of "What Changes", the passages changed (from
  `evidence.md`), the principle 15 text, the D6 table with the
  sentence adopted for each question, and the archive branch
  `archive/change/<name>` for a withdrawn change, with its departure from
  the roadmap's "outside the branch list" gloss (design D5).
- **Expected result:** the owner accepts that the text places each change
  on its own branch from meaning approval, keeps ideas on `ideas`, and
  records Q2 to Q9 as answered; or names what differs.
