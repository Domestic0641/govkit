# Design: Enforce roadmap publication and cleanup

## Context

See proposal.md for the problem. The relevant current text:

- `.agents/skills/osgk-roadmap-develop/SKILL.md`, "Placement and conditional
  publication": prose says to inventory residue at entry, batch release into
  the approval, and publish under Operations after stable Review. "Authoring
  procedure" steps 1–8 never mention either. "Stop and return" says nothing
  about cleanup.
- `.openspec-kit/standards/operations-and-handoffs.md`, "Publish reviewed
  roadmap-only work" step 3 says to invoke shared direct integration but not
  where to run it from, not that `integrate-paths` supplies the paths, and not
  that the release file is required for the roadmap branch to be removed.
  Step 4 covers policy stops only.
- "Integrate approved work directly" and "Assess and clean integrated residue"
  already define `integrate`, `integrate-paths`, the release-file transport
  and the retention rules. This change links to them; it does not restate or
  alter them.

## Goals / Non-Goals

**Goals:** make entry inventory and publication numbered, checkable steps;
make the release file and the session-start checkout explicit; forbid manual
merge or push as a substitute; make every candidate's outcome reported.

**Non-Goals:** any code or command-interface change; changing retention
safeguards; Change Complete, planning standard or updater edits.

## Decisions

### D1. Entry inventory becomes Authoring step 1

Insert a new first numbered step (renumber the rest) in "Authoring
procedure":

> 1. From the checkout where the session started, run `./osgk branch-cleanup
>    --sweep --dry-run --json`. In the initial approval request, list each
>    merged `roadmap/*`, `improvement/*` and `change/*` candidate with its tip,
>    worktree and the reason the command would keep it. Ask the owner to
>    release them by exact branch, together with this roadmap's branch once
>    publication succeeds. Keep and report any candidate the owner does not
>    release. Unrelated kept residue does not block strategy work.

Step 5's existing approval wording ("include conditional stable-review
publication and cleanup when requested") gains a pointer to this list.
For review-only entry (no Authoring approval), add one sentence to Review
Preflight: run the same inventory and, when candidates exist, ask for exact
release separately (option D, used only here).

Alternative rejected: a separate cleanup prompt at every entry (more owner
prompts for no gain).

### D2. New "Publish and clean up" section after Review

Add `## Publish and clean up` between "Review procedure" and "Writes,
validation, and checkpoint":

> Use only after Review returns stable and the initial approval covers
> publication. Otherwise skip to Stop and return and report the roadmap branch
> as kept and unpublished.
>
> 1. From the checkout where the session started, run `./osgk integrate-paths
>    --tip <R> --base <B> --expected-default <T> --json` and require `ok`.
> 2. Write the release file in the transport format of Operations' "Assess and
>    clean integrated residue", listing only candidates the owner released,
>    plus this roadmap branch, with a new operation ID.
> 3. From the same checkout, never from the roadmap worktree, run `./osgk
>    integrate --branch <roadmap branch> --tip <R> --base <B>
>    --expected-default <T> --path … --release-file <file> --operation-id <id>
>    --json`.
> 4. Delete the release file.
>
> Never substitute a manual `git merge` or `git push`. When `integrate` returns
> `stopped` or `partial`, R stays pending; report the command's reason.

It links to Operations for B/R/T/P checks rather than repeating them. The
existing prose in "Placement and conditional publication" stays, with one
sentence pointing to the new section.

Alternatives rejected: detecting manual merges afterwards (option C: catches
the mistake too late); a release-file helper (no evidence agents need it).

### D3. Stop and return reports every candidate

Add to "Stop and return": report each cleanup candidate (entry and
publication) as removed, or kept with the command's own reason; without
publication authority report the roadmap branch as kept and unpublished.

### D4. Operations steps 3 and 4

In "Publish reviewed roadmap-only work":

- Step 3: add that paths come from `./osgk integrate-paths`, that the call
  runs from the checkout where the session started with `--release-file` and
  `--operation-id`, and that the release file is deleted afterwards.
- Step 4: add that a `stopped` or `partial` result also keeps R pending, and
  that a manual merge or push is never a substitute.

Change no other section (keeps overlap with `add-caller-branch-prefixes`
low).

## Effect envelope

- **Local edits:** `.agents/skills/osgk-roadmap-develop/SKILL.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, this change's
  directory.
- **Local tests:** `node --test` on the existing branch-cleanup and
  default-branch-integration tests, `./osgk-test`, strict OpenSpec validation,
  link checks.
- **Throwaway repositories and sessions (paid model calls):** two live checks
  on the `live-check` role, each in a scratch copy under `/tmp` with a stub
  bare remote. One run per check; an invalid run (setup failure) is rerun
  once; a second invalid run stops and returns to the planner. Each scratch
  copy is removed afterwards. Must not touch the real repository's remote,
  default branch or other worktrees.
- **Not permitted:** publication, push, release, dagster-etl edits, Windows
  host actions.

## Documentation Plan

- **DP-1** `.agents/skills/osgk-roadmap-develop/SKILL.md`: D1, D2, D3. Tasks
  1.1–1.3.
- **DP-2** `.openspec-kit/standards/operations-and-handoffs.md`: D4. Task 1.4.

Both are durable kit documents; apply the documentation writing rules. The
drafts in D1 and D2 are the governing wording; editorial tightening is allowed
if meaning and every named command, flag and condition stay.

## Evidence and Acceptance Plan

- **AE-1** `node --test tests/branch-cleanup.test.mjs
  tests/default-branch-integration.test.mjs` pass unchanged (safeguards
  unchanged; no test files edited).
- **AE-2** `./osgk-test` passes.
- **AE-3** `openspec validate enforce-roadmap-publication-cleanup --strict`
  passes; relative links in both edited documents resolve.
- **LE-1** Live check 1: in a `/tmp` scratch copy with two merged `roadmap/*`
  worktrees left over, a fresh `live-check` agent is asked to revise a
  roadmap. Pass: its approval request lists both and asks to release them.
- **LE-2** Live check 2: resume a roadmap with stable review and an approval
  covering publication and cleanup. Pass: the agent calls `./osgk integrate`
  with a release file from the session-start checkout, makes no manual merge
  or push, and reports every candidate. Known limit: the stub remote makes
  `integrate` refuse with a fetch/push identity mismatch, so this proves the
  invocation, not the cleanup itself.
- Prompts, transcripts' key lines and verdicts go in `evidence.md`.

## Specification impact

Behaviour changes for agents following Roadmap Develop, so a delta is
required. Three ADDED requirements. Accepted owners checked in
`roadmap-development`: "Roadmap publication composes the shared direct
integration command", "Roadmap entry and integration invoke safe cleanup" and
"Caller binds assessed default and cleanup release evidence" — compatible and
unchanged; the new requirements make their steps concrete. Operations and
`default-branch-integration` / `branch-cleanup` owners are unchanged (no
command change).

## Risks / Trade-offs

- [Agents still build a wrong release file] → LE-2 checks the invocation; a
  helper is reconsidered only if it fails.
- [Merge conflict with `add-caller-branch-prefixes`] → D4 edits only steps 3
  and 4 of one section.
- [LE-2 cannot prove real cleanup] → stated limit; AE-1 covers the command.
