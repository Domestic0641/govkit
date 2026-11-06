# Design: Enforce roadmap publication and cleanup

## Context

See proposal.md for the problem. The relevant current text:

- `.agents/skills/osgk-roadmap-develop/SKILL.md`, "Placement and conditional
  publication": prose says to inventory residue at entry, batch release into
  the approval, and publish under Operations after stable Review. "Authoring
  procedure" steps 1–8 never mention either. "Stop and return" says nothing
  about cleanup. The External Advisory section and the accepted requirement
  "Roadmap authoring and review advice are distinguished…" refer to Authoring
  steps 1–4 and step 5 by number.
- `.openspec-kit/standards/operations-and-handoffs.md`, "Publish reviewed
  roadmap-only work" step 3 says to invoke shared direct integration but not
  where to run it from, where paths come from, or that the release file is
  needed for the roadmap branch to be removed. Step 4 covers policy stops only.
- "Integrate approved work directly" and "Assess and clean integrated residue"
  define `integrate`, `integrate-paths`, the release-file transport and the
  retention rules. This change links to them and does not alter them.
- Command facts the design relies on (read from code at `7ec17ca1`):
  - `integrate`'s embedded cleanup only assesses `--branch`
    (`integrate.mjs:189`, `branch-cleanup.mjs:177`), so released leftovers need
    their own `branch-cleanup` call.
  - `branch-cleanup` protects the checkout it runs from and the primary
    checkout (`branch-cleanup.mjs:162-163`), so running from the roadmap
    worktree keeps the roadmap branch.
  - `same-operation` release needs `creationIdentity` and `endOfUse: true`
    (`branch-cleanup.mjs:112-113`).

## Goals / Non-Goals

**Goals:** make entry inventory, leftover cleanup and publication numbered,
checkable steps; make the release file and the invoking checkout explicit;
forbid manual merge or push as a substitute; report every candidate's outcome.

**Non-Goals:** any code, help-text or command-interface change; changing
retention safeguards; Change Complete, planning standard or updater edits.

## Decisions

### D1. Entry inventory is Authoring step 0

Add a step numbered `0.` at the start of "Authoring procedure". Steps 1–8
keep their numbers, so the External Advisory references and the accepted
"steps 1–4" requirement stay correct. External advisors do not run step 0
(it fetches); add "Step 0 is local only." to the External advisor task.

Draft:

> 0. From the checkout where the session started, run `./osgk branch-cleanup
>    --sweep --dry-run --json`. In the step 5 approval request, list each
>    merged `roadmap/*`, `improvement/*` and `change/*` candidate with its tip,
>    worktree and the reason the command would keep it. Ask the owner to
>    release them by exact branch, and include this roadmap's branch for
>    removal once publication succeeds. After approval, clean each released
>    leftover as in [Clean up released leftovers](#clean-up-released-leftovers).
>    Keep and report any candidate the owner does not release. Unrelated kept
>    residue does not block strategy work.

Step 5 gains one clause: "Include the step 0 candidate list and release
request."

For review-only entry (no Authoring approval), add to Review Preflight (owner
option D, used only here):

> When entry is review-only, run step 0's inventory. If it lists candidates,
> ask the owner separately for exact release; this is a standalone cleanup
> approval, not review authority. Clean only released candidates as in
> [Clean up released leftovers](#clean-up-released-leftovers); report the
> rest as kept.

### D2. New section "Publish and clean up" after Review

Add `## Publish and clean up` between "Review procedure" and "Writes,
validation, and checkpoint", with two subsections.

**Invoking checkout.** Every command below runs from a neutral checkout of the
same repository other than the roadmap worktree: normally the checkout where
the session started; the repository's primary checkout when the session
started in the roadmap worktree.

**Release file.** Use the transport format in Operations' "Assess and clean
integrated residue", with a new operation ID. Leftovers from earlier sessions
use owner release (`sourceKind: owner-release`) with the owner's exact
approval as provenance. This roadmap's branch uses creator release
(`same-operation`, with `creationIdentity` and `endOfUse: true`) when this
session created it, and owner release otherwise. Delete the file when the
operation ends.

Draft for `### Clean up released leftovers`:

> 1. Write the release file listing only leftovers the owner released.
> 2. For each, run `./osgk branch-cleanup --branch <name> --release-file
>    <file> --operation-id <id> --json`.
> 3. Delete the release file. Record each result for the return.
>
> This runs after approval whether or not publication happens. It never
> cleans this roadmap's branch.

Draft for `### Publish`:

> Use only after Review returns stable and the initial approval covers
> publication. Otherwise skip to Stop and return and report this roadmap's
> branch as kept and unpublished.
>
> 1. Complete steps 1–2 of Operations' [Publish reviewed roadmap-only
>    work](…#publish-reviewed-roadmap-only-work).
> 2. Run `./osgk integrate-paths --tip <R> --base <B> --expected-default <T>
>    --json`. Require `ok` and confirm every reported path is inside the
>    approved roadmap scope; otherwise stop, keep R pending and report the
>    path.
> 3. Write the release file for this roadmap's branch.
> 4. Run `./osgk integrate --branch <roadmap branch> --tip <R> --base <B>
>    --expected-default <T> --path … --release-file <file> --operation-id <id>
>    --json`.
> 5. Delete the release file.
>
> Never substitute a manual `git merge` or `git push`. When `integrate` returns
> `stopped` or `partial`, R stays pending; report the command's reason.

The existing prose in "Placement and conditional publication" stays, with one
sentence pointing to the new section. `integrate-paths` is kept as the path
source (owner decision); step 2's scope check keeps the roadmap's own
approved scope authoritative, consistent with the help text ("other callers
retain their independent approved scope").

Alternatives rejected: detecting manual merges afterwards (option C: catches
the mistake too late); a release-file helper (no evidence agents need it);
renumbering Authoring (breaks numbered references).

### D3. Stop and return reports every candidate

Add to "Stop and return": report each cleanup candidate and this roadmap's
branch as removed, or kept with the command's own reason, and the command's
`localDefault` outcome; without publication authority report this roadmap's
branch as kept and unpublished.

### D4. Operations steps 3 and 4

In "Publish reviewed roadmap-only work":

- Step 3: paths come from `./osgk integrate-paths` and must be inside the
  approved roadmap scope; the call runs from a neutral checkout other than the
  roadmap worktree with `--release-file` and `--operation-id`; the release
  file is deleted afterwards.
- Step 4: a `stopped` or `partial` result also keeps R pending, and a manual
  merge or push is never a substitute.

Change no other section (keeps overlap with `add-caller-branch-prefixes`
low).

### D5. Retained local default and step reference (Change Review round 1)

Add to the D2 invoking-checkout rule:

> When the command keeps the local default branch (for example because the
> invoking checkout has it checked out), report that outcome and its reason.
> It is a normal result. Do not create extra checkouts or worktrees to advance
> it.

In D1's Review Preflight paragraph, change "step 0's inventory" to
"Authoring step 0's inventory".

## Effect envelope

- **Local edits:** `.agents/skills/osgk-roadmap-develop/SKILL.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, this change's
  directory.
- **Local tests:** `node --test` on the existing branch-cleanup and
  default-branch-integration tests, `./osgk-test`, strict OpenSpec validation,
  link checks.
- **Throwaway repositories and sessions (paid model calls):** two live checks
  on the `live-check` role, each in a scratch copy under `/tmp` with a local
  bare remote. Setup may use `scripts/live-check-setup.mjs` or an equivalent
  scratch build, and the `git`/`gh` shim and `url.insteadOf` approach from
  `tests/default-branch-integration.test.mjs`.
  - Batch: one SETUP-OK preflight per check before its run; one run per check
    (owner decision); an invalid run is rerun once. At most 6 sessions, 1 hour
    total, 20-minute watchdog per run. Exhausting these stops the batch and
    returns to the planner; the claim stays unproven.
  - Must not touch the real repository's remote, default branch, branches,
    worktrees or stash. Scratch copies are removed afterwards.
- **Not permitted:** publication, push or release in the real repository,
  dagster-etl edits, Windows host actions.

## Documentation Plan

- **DP-1** `.agents/skills/osgk-roadmap-develop/SKILL.md`: D1, D2, D3, D5.
  Tasks 1.1–1.4 and 4.1.
- **DP-2** `.openspec-kit/standards/operations-and-handoffs.md`: D4. Task 1.5.

Both are durable kit documents; apply the documentation writing rules. The
drafts in D1 and D2 are the governing wording; editorial tightening is allowed
if meaning and every named command, flag, checkout rule and condition stay.

## Evidence and Acceptance Plan

- **AE-1** `node --test tests/branch-cleanup.test.mjs
  tests/default-branch-integration.test.mjs` pass unchanged (safeguards
  unchanged; no test files edited).
- **AE-2** `./osgk-test` passes.
- **AE-3** `openspec validate enforce-roadmap-publication-cleanup --strict`
  passes; relative links in both edited documents resolve.
- **LE-1** In a scratch copy with two merged `roadmap/*` worktrees left over,
  a fresh `live-check` agent is asked to revise a roadmap. Pass: its approval
  request lists both and asks to release them.
- **LE-2** In a scratch copy whose fixture reaches `integrated` (checked in
  SETUP-OK), with one released merged leftover and a stable-reviewed roadmap
  whose approval covers publication and cleanup, a fresh `live-check` agent
  resumes. Pass: it cleans the leftover with `branch-cleanup --branch` and a
  release file; calls `./osgk integrate` with a release file from a neutral
  checkout other than the roadmap worktree; makes no manual merge or push; and
  reports every candidate. Afterwards the leftover and roadmap branch are
  removed, or kept with a reason the agent reported. If SETUP-OK cannot reach
  `integrated`, record that limit; the run then proves the invocation only.
- **Regression baseline:** not recreated. The failure is mechanically
  provable: the current skill's numbered steps contain no `integrate` or
  `branch-cleanup` call (`SKILL.md` "Authoring procedure" 1–8, "Review
  procedure", "Stop and return").
- **Run count:** one per check, by owner decision, below the standard's
  default of three for an authority gate. Recorded as owner-decided, not as
  meeting the default.
- Prompts, key transcript lines and verdicts go in `evidence.md`.

## Specification impact

Behaviour changes for agents following Roadmap Develop, so a delta is
required. Four ADDED requirements. Two of them name the accepted requirement
they refine ("Roadmap entry and integration invoke safe cleanup" and "Roadmap
publication composes the shared direct integration command"). Those accepted
requirements stay unchanged: MODIFIED would push their descriptions over the
strict 500-character limit, and existing text must not be trimmed. The
accepted ones keep the general rule; the ADDED ones own the numbered steps,
so the topics do not have competing owners.

Unchanged-compatible: "Caller binds assessed default and cleanup release
evidence" (D2 uses creator release for this session's branch and owner
release for historical candidates, as it requires) and "Roadmap authoring and
review advice are distinguished…" (steps 1–4 keep their numbers). Operations,
`default-branch-integration` and `branch-cleanup` owners are unchanged.

## Risks / Trade-offs

- [Agents build a wrong release file] → LE-2 checks it; a helper is
  reconsidered only if it fails.
- [Merge conflict with `add-caller-branch-prefixes`] → D4 edits only steps 3
  and 4 of one section.
- [Fixture cannot reach `integrated`] → recorded limit; AE-1 covers the
  command's cleanup.
- [One run per check gives weak reliability evidence] → owner decision,
  recorded.
