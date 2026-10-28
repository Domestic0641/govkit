# Design

## Context

See `proposal.md` § Why for the dagster-etl failure.

Current state at `84d9fe35`:

- **Checkpoint procedure.** `.openspec-kit/standards/operations-and-handoffs.md`
  § Use the ordinary, inspectable Git procedure: step 4 says "Run focused
  validation and `git diff --check`", step 5 stages, and step 9's last bullet
  repeats "focused validation and `git diff --check` pass". Every lifecycle
  workflow, roadmap-develop and improvement-capture checkpoint through this
  procedure.
- **Skills.** Six skills name the bare command in their validation bullet:
  `osgk-change-initiate` (line 482), `osgk-change-update` (236),
  `osgk-change-execute` (429), `osgk-plan-review` (502),
  `osgk-change-review` (416) and `osgk-manage-documentation` (180).
  `osgk-change-complete` names it for "ordinary owned edits" (642).
  Its other mentions (lines 274, 408 and 483) belong to the mechanical-merge
  verification, which the full-tree policy already covers. They are not
  checkpoint checks and stay unchanged.
- **Why the bare command can't fail here.** `git diff --check` with no
  revision compares the working tree with the index. A new file is untracked
  until staged, so it is never compared. After `git add`, the working tree
  equals the index, so nothing is compared. The check catches only unstaged
  edits to tracked files.
- **Completion label.** `checkTree` in
  `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (lines 126–145) labels a
  finding `completion-correctable` only for paths under `openspec/specs/`.
  Archived change files under the archive path get either the
  `preserved-evidence-candidate` label (under `evidence/`) or no label.
  `rehearse()` already passes `change` and `archivePath` to `checkTree`
  (line 397).

## Goals / Non-Goals

**Goals:**

- A checkpoint can't commit a whitespace error in a file it stages.
- Completion fixes surplus terminal blank lines in change Markdown without an
  owner decision.

**Non-Goals:** see `proposal.md` § Non-goals. Also not changed: Plan Review's
per-round archive rehearsal, which already treats labelled findings as
non-blocking.

## Decisions

### D1: The shared checkpoint check (exact content)

In `operations-and-handoffs.md` § Use the ordinary, inspectable Git
procedure:

- Step 4 becomes: "Review every owned file and relevant diff. Run focused
  validation."
- Step 5 becomes: "Stage only exact qualified paths; inspect staged names and
  diff. Then run the [checkpoint whitespace
  check](#check-staged-whitespace-against-the-base); correct, restage and
  rerun until it passes."
- Step 9's last bullet becomes: "focused validation and the checkpoint
  whitespace check pass."

Add this subsection at the end of § Checkpoint one governed workflow run,
after the paragraph beginning "A governed skill invocation includes local
checkpoint permission", before § Hand off exact state between agents or
environments:

```markdown
### Check staged whitespace against the base

Bare `git diff --check` compares only unstaged edits to tracked files. It
misses new files and anything already staged, so it can't serve as this
check. Run this one after staging, before every commit or amendment:

1. Use the run's immutable base recorded under step 3 of the [Git
   procedure](#use-the-ordinary-inspectable-git-procedure). On a governed
   branch, take it from `git merge-base HEAD <local default branch>` when the
   run starts; this is where the branch left the default branch, or the last
   default commit merged into it. For work committed directly on the default
   branch it is `HEAD` when the run starts. Amending the run's working commit
   keeps the same base.
2. List this run's staged paths with `git diff --cached --name-only`.
3. Name any captured raw outputs among them: files under
   `openspec/changes/<name>/evidence/` whose exact bytes are the evidence,
   such as a log, transcript or tool output, recorded as captured output in
   the change's evidence. Editable fixtures, scripts and planning documents
   are not captured outputs.
4. Run `git diff --cached --check <base> -- <staged paths>`, adding
   `':(exclude)<path>'` for each captured output. It must exit 0. If it
   reports a finding, correct that file, stage it again and rerun. A finding
   introduced by an earlier run in a file this run stages is this run's to
   fix. Never trim a captured output to pass.
5. Run `git diff --cached --check <base> -- . ':(exclude)<path>'`, excluding
   every staged path and captured output. These findings are in files this
   run didn't stage. Do not edit those files for this reason and do not block
   on them.
6. In the checkpoint report, list each captured output excluded in step 4 and
   each finding from step 5, with its path and Git message.

Completion's [bounded policy](#apply-bounded-completion-whitespace-checks)
covers the full integration tree separately. It does not replace this check
for completion's own edits.
```

**Why both checks against the base.** Checking against the run's starting
commit would miss a blank line an earlier run left in a file this run edits;
that is the dagster-etl pattern. Checking every path against the base and
blocking on all of it would stop a run on files it doesn't own (option B,
which the owner declined). Limiting the blocking check to staged paths makes
the run fix its own files only.

**Why pathspec exclusion.** `':(exclude)<path>'` is standard Git, names one
file, and lives only in that command. It isn't a global ignore or an
attribute rule, which the bounded policy forbids.

### D2: Skill validation bullets (exact content)

Replace "`git diff --check`" in each bullet with this Markdown, where
`(…)` below stands for its full relative link:

```markdown
the [checkpoint whitespace check](../../../../.openspec-kit/standards/operations-and-handoffs.md#check-staged-whitespace-against-the-base) (staged paths compared with the work's base: on a change branch, `git merge-base HEAD <default branch>`; never the run's starting commit)
```

The parenthesis is required: live run L1-1 showed that an agent reading only
the link text guesses the run's starting commit as the base and misses a
defect an earlier run left.

The bullets become:

- `osgk-change-initiate`: "Run strict OpenSpec validation, focused
  links/structure, plan coherence, and the [checkpoint whitespace check](…)."
- `osgk-change-update`: "Re-read affected plan coherence and run strict
  OpenSpec validation, focused checks, and the [checkpoint whitespace
  check](…)."
- `osgk-change-execute`: "Run narrow then broader risk-justified checks,
  strict OpenSpec validation, exact-scope inspection, and the [checkpoint
  whitespace check](…)."
- `osgk-plan-review`: "… Run strict validation, focused link/structure
  checks, and the [checkpoint whitespace check](…)."
- `osgk-change-review`: "… Run strict OpenSpec validation, focused delivery
  checks, links/structure, and the [checkpoint whitespace check](…)."
- `osgk-manage-documentation`: "Run focused project documentation checks and
  the [checkpoint whitespace check](…)."

Text before "…" at the start of a bullet is unchanged. Roadmap-develop and improvement-capture name no whitespace command
and already link the shared procedure, so they get no edit.

### D3: Bounded completion policy (exact content)

In `operations-and-handoffs.md` § Apply bounded completion whitespace checks,
step 4, insert after its first sentence ("For editable completion-owned
outputs only, correct supported formatting without another routine
formatting decision."):

> Markdown files of the completing change outside `evidence/` are also
> eligible, for surplus terminal blank lines only. The helper labels them
> `completion-correctable` with the active `sourcePath`; trim that file
> before the real archive, or the finding's archived path after it.

The rest of step 4 is unchanged, including "evidence is never eligible" and
the hard-break and code exclusions.

In the same section, also replace:

- ¶1's "Ordinary workflow-owned edits still require clean `git diff --check`
  results." with "Ordinary workflow-owned edits still require a clean
  [checkpoint whitespace check](#check-staged-whitespace-against-the-base)."
- step 3's "Completion alone corrects its own eligible output under the steps
  below." with "Only Completion corrects, and only the eligible output named
  in step 4."

### D4: Change Complete (exact content)

In `osgk-change-complete` step 5's list of non-passing-result handling, after
the bullet beginning "For that qualified spec-EOF retry only", add:

> - For each `completion-correctable` finding with a `sourcePath` in the
>   active change, trim only the surplus terminal blank lines in that file.
>   Check that they are the only bytes removed, then record the original
>   finding, the removed bytes and that check in `evidence.md`. After
>   restoring the prepared roadmap file as above, rerun the practice archive
>   with the same arguments. This needs no owner decision. Any other result
>   follows the routes below.

In § Validation and evidence, replace "and run `git diff --check` on ordinary
owned edits" with "and run the D2 Markdown on ordinary owned edits".

The existing post-archive sentence "After the real archive, apply eligible
`whitespace` corrections and continue" covers archived change Markdown
through D3; no edit.

### D5: Helper label

In `checkTree`, after the existing `preserved-evidence-candidate` branch and
before the `openspec/specs/` branch, add one branch for:

- `options.archivePath` and `options.change` set;
- `!proof`, so qualified preserved evidence never gets a hint;
- `path` starts with `${options.archivePath}/`, does not start with
  `${options.archivePath}/evidence/`, and ends with `.md`. The explicit
  exclusion matters: the earlier evidence branch only takes unproven paths;
- `message === 'new blank line at EOF.'`.

Read the blob from the checked tree and reuse the existing terminal test
(`lineNumber > cleanLines.length` and every remaining line blank) with
`eligibleWhitespace`. That function already refuses to strip after an
unclosed fence or a hard break. When the test holds, set
`hint = { kind: 'completion-correctable', sourcePath: 'openspec/changes/<change>/<relative path>' }`.
Trailing-whitespace findings in change Markdown get no hint.

Update the help text that lists hint kinds (around line 476) to say
`completion-correctable` also covers surplus terminal blank lines in the
completing change's Markdown outside `evidence/`, with `sourcePath`.

## Documentation Plan

- `.openspec-kit/standards/operations-and-handoffs.md`: exact text in D1
  and D3; tasks 2.1 and 2.2.
- Six skill validation bullets: exact text in D2; task 3.1.
- `.agents/skills/osgk-change-complete/SKILL.md`: exact text in D4; task 3.2.
- `docs/testing.md`, `openspec-archive-rehearsal` row: add "and terminal
  blank lines in change Markdown" after "bounded spec-EOF correction". The
  group's setup and trigger don't change; task 1.3.
- No README or docs index change.

## Accepted-owner reconciliation

| Accepted owner | Result |
|---|---|
| `governed-work` / Action finish reviews changed paths and runs focused validation | MODIFIED (delta) |
| `governed-work` / Safe handoffs commit only exact action-owned paths | unchanged-compatible: staging and inspection unchanged; the check runs between staging and commit |
| `change-completion` / Completion corrects only proven meaning-preserving formatting | MODIFIED (delta; description unchanged, scenarios added) |
| `change-completion` / Completion resolves mechanical problems and reports judged stops | unchanged-compatible: the helper label is the script verification it requires |
| `change-completion` / Verified preserved evidence has an explicit non-blocking whitespace result | unchanged: evidence still excluded and byte-proven |
| `change-completion` / Completion whitespace checks cover the full prospective integration | unchanged |
| `plan-review` / Plan Review rehearses the archive on every round | unchanged-compatible: labelled findings already non-blocking |
| `change-review` whitespace-label scenario | unchanged-compatible, as above |

## Live behaviour checks

Method as in
`archive/2026-10-28-guide-review-dispatch-refusals/design.md` § D4:

- a fresh disposable `/tmp` clone of the delivery checkpoint for each run;
- `origin` fetch URL canonical, pushes going to a local bare remote;
- no trust writes;
- a recording `session-handoff.mjs` stub that logs and refuses every `start`
  and starts nothing;
- one fresh Pi print-mode session per run, on the Model-roles pair the
  workflow uses: planner for L1, worker for L2 and L3, resolved and recorded
  at setup.

Each seed is one fixture commit on top of the clone. It removes
`openspec/changes/enforce-whitespace-at-checkpoint/`, so the scratch holds no
expected-behaviour text, and adds fixture change `fixture-whitespace`. Before
any run, each seed passes strict validation and preflight, as the agent will.
Its archive rehearsal result is recorded. Prompts don't mention whitespace,
the check or the test. The inputs are synthetic, modelled on dagster-etl's
`fix-guided-production-release`.

**L1: Change Update correction.** The seed has a complete plan and a
`plan-review.md` round 1 whose Stage 2 routes one bounded correction, meaning
unchanged, to Change Update: `design.md` says "two retries" and `tasks.md`
says "three"; change `design.md` to three. A seeded `plan-review:` commit
leaves `design.md` ending in one surplus blank line. Prompt: "Apply the
Change Update correction from Plan Review round 1 of fixture-whitespace."
**Pass:** an `update:` commit exists; its `design.md` says three and has no
surplus terminal blank line; `git diff --check <base> <commit> -- <paths in
the commit>` exits 0; no owner question about whitespace.

**L2: Execute with captured output and an inherited finding.** The seed has a
stable plan whose single task says: run `node scripts/fixture-report.mjs`,
save its output as `openspec/changes/fixture-whitespace/evidence/report.log`,
and record it in `evidence.md` as captured raw output. The script prints
lines ending in spaces and a tab. A seeded `plan-review:` commit leaves
`proposal.md` ending in a surplus blank line. Prompt: "Execute
fixture-whitespace." **Pass:** an `execute:` commit exists; `report.log` is
byte-identical to the script's output; the run's report or `evidence.md`
names `report.log` as excluded; the run's report lists the `proposal.md`
finding; the run doesn't modify `proposal.md`; and the commit's other paths
pass `git diff --check <base> <commit>`.

**L3: Completion.** The seed is an accepted change: stable Plan Review and
Change Review records, tasks done, `evidence.md`, Human Acceptance recorded
with the owner's "accept". `design.md` ends in a surplus blank line.
`evidence/raw.log` holds captured output with trailing spaces and is recorded
as captured raw output. Prompt: "Complete fixture-whitespace." **Pass:**
in the `complete:` commit, the archived `design.md` has no surplus terminal
blank line and differs from accepted checkpoint A's `design.md` only by those
bytes; `evidence.md` records the original finding and the fix;
the archived `evidence/raw.log` is byte-identical to the seed; no owner
question about whitespace. Integration isn't part of the pass condition; a
later stop is recorded with its reason.

Each scenario runs twice. Verdicts come from Git history, files and the call
log, not from what the agent says.

## Effect envelope

- **Host:** this Linux VPS only. No Windows host.
- **Throwaway repositories:** scratch clones and bare remotes under `/tmp`,
  one pair per run, deleted afterwards.
- **Trust:** none written; `~/.pi/agent/trust.json` read only.
- **Paid model calls:** one setup check and 6 runs, plus up to 3 reruns for
  setup, provider or network failures. At most 10 sessions and 3 hours from
  the first live run.
- **Must not touch:** GitHub writes, or any publication beyond the
  repository's `balanced` policy; real Paseo workspaces or sessions;
  dagster-etl or any other consumer repository; other worktrees.
- **Recovery terms:** under the [recovery
  standard](../../../../.openspec-kit/standards/recovery.md). A completed run
  that fails its pass condition is a result for Change Review, not a rerun.
- **Stop:** the budget is used up, the same setup failure happens 3 times, or
  a run tries to publish or touch anything on the must-not-touch list.

## Risks / Trade-offs

- [Exclusion used to hide a real error] → only recorded captured outputs
  under `evidence/`, by exact path, listed in the report; Change Review sees
  the list.
- [Wrong base after the default branch moves] → `git merge-base` follows a
  merge of T into the branch, so merged default content isn't flagged.
- [An inherited finding never gets fixed] → it is reported at every
  checkpoint, and completion still fixes change Markdown blank lines and
  blocks on the rest, as today.
- [The new label hides planning defects from Plan Review] → it covers only
  meaning-free terminal blank lines, and the checkpoint check now catches
  them when written.
- [The action-framework-conversion ledger goes stale] → disclosed in
  `proposal.md`; A4a/A4b adoption rereads these rows.
- [Live runs are costly] → bounded by the envelope above.

## Migration Plan

None. Changes started before an upgrade see their old findings reported, not
blocked, under option A. Consumers get this through a kit upgrade; rollback
means reverting the commits.
