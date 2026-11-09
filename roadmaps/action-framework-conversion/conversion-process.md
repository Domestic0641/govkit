# Conversion process: what is done and why

Support brief for the [action framework conversion roadmap](roadmap.md). It
explains the method for converting the kit's text into actions: what each
step does, why it exists, the evidence behind it and the model each operation
needs.

The step-by-step procedure that every sitting follows is the mapping brief,
`docs/mapping-brief.md` in the `osgk-design` workspace (tag
`osgk-design-final`), at `roadmaps/action-framework-conversion/workspace/docs/mapping-brief.md` after A5.
The mapping brief is canonical: when this brief and the mapping brief differ
on procedure, the mapping brief wins. This brief does not copy it.

## What the work is

The kit's reasoning about how an agent does governed work is spread over
skills, standards, specs, frame rules, a fact catalogue, helpers and model
roles. Conversion maps every element that informs or drives agent behaviour
to exactly one element of the action schema. It then distils the result into
the shortest expression that still drives the intended behaviour. The output
is a set of drafts, which A4a and A4b adopt into `framework.md`, and a mapping
ledger that serves as the evidence behind them.

## Why each step exists

The method exists to deliver three properties. Each step serves at least one
of them.

- **Coverage.** Every statement in the kit has one destination, and every
  element in a draft traces to a statement or a numbered owner decision.
  Without coverage, the new framework could silently drop a duty the kit
  enforces today.
- **Fidelity.** Every condition, exception and limit survives, or its drop
  is recorded with a reason. Most of the kit's hard-won behaviour lives in
  its conditions, not its headline duties.
- **Economy.** Each duty is stated once, in the one place the schema gives
  it. Repetition across skills is a main source of drift and reading cost in
  today's kit.

| Pass | What it does | Why |
|---|---|---|
| 1. Inventory | One row per statement, cut to the duty it carries, in the kit's own words. Rows are never deleted or renumbered. | Coverage: nothing can be lost before it is counted. Keeping the kit's words protects fidelity. |
| 2a. Classify the plain rows | A destination for every row where the choice is mechanical. Anything uncertain is marked `review:`. | Moves high-volume, checkable work to the cheaper role, and marks uncertainty explicitly so it is never guessed. |
| 2b. Classify the rest | Resolves every `review:` row; declares new rules, facts, entries, commands and profiles; raises conflicts for the owner; samples about one in twenty unmarked rows. | Judgment stays with the stronger role. The sample measures whether the split between roles is working. |
| 3. Distil | Groups rows by destination and writes one surviving statement per group. | Economy: one duty, one place. Dedup rules keep every condition. |
| 4a. Catalogue drafts | Writes the settled catalogue items (facts, commands, information, profiles). | Rule-bound work kept separate from design. |
| 4b. Action drafts | Writes each action in `framework.md`'s format, with a mapping from every step, field, record and route to its rows, and every departure from the kit with its reason. The strict check must pass. | Traceability from the draft back to the kit. |
| 5a. Independent audit | A fresh session changes nothing. It samples one row in ten against the source, checks dedup for lost conditions, and replays one real request through the drafted chain. | Catches what the drafter cannot see in their own work. The replay tests behaviour, not just text. |
| 5b. Owner sheet | At most about one page: conflicts with recommendations, material drops, departures, assumptions, tooling defects and counts. | Keeps the owner's reading to decisions only. |
| Owner review | The owner reads the drafts and the sheet and corrects. Method corrections go into the brief's errata. | Protected meaning stays the owner's. |

**How sittings keep context.** Every sitting is a fresh session that works
from files alone. It reads the status, the mapping brief, the schema and the
principles, then the workflow's progress file. It does one pass, runs the
checker until it reports 0 problems, records progress and commits only the
workflow's files. A transcript is never needed. Anything that can only be
explained from a conversation is a defect and gets written down.

**The checker.** `check-mapping` checks structure: rows, vocabulary, ids,
traces and schema invariants. It cannot check judgment. The audit and the
owner's spot-reads check judgment.

## The compressed shape and its evidence

The review, execute and complete workflows (A1a to A1c) use the compressed
shape: the same passes in three sittings per workflow.

1. Passes 0 to 2a, by the converter.
2. Passes 2b, 3, 4a and 4b, by the distiller, with one commit per pass.
3. Audit and owner sheet, by the converter in a fresh session, with a
   remediation list. This sitting fixes nothing itself.

Remediation of the audit's material findings comes before the owner reviews
the drafts.

**Evidence.** The change workflow was the trial, on 27 October 2026
(`conversion/change/audit.md`):

- Within its own ledger, the compressed sitting matched or bettered the miss
  rates of the planning and frame workflows, which ran as separate sittings.
- The misses came from rows that other ledgers had held for the change
  workflow: 60 of 89 such rows were never cited. They did not come from
  fatigue within a long sitting.

The verdict was "keep, with named adjustments". The owner rejected a cheaper
path that would drop the per-statement rows or the independent audit (open
item 36, settled on 27 October 2026).

**The adjustments.** The first four come from the trial's findings:

1. The prompt for passes 2b to 4b lists every group that earlier
   distillations hold for this workflow. Pass 3 cites or absorbs each one.
2. Pass 4b checks each departure from the card against the schema rules it
   touches, and records any knock-on.
3. Passes 3 and 4b place every statement that adds to another workflow's
   item. Each goes in as an addendum where the owner has given leave, or as a
   named held item. Notes alone never carry it.
4. The audit keeps the cross-ledger check.
5. The distiller sitting ends with a consistency check: templates, examples,
   actions and Write rules agree with each other. The audit repeats it
   independently. Added 2026-11-09: A1a's audit missed contradictions in a
   template and an example (Change Review CR3), and both assessors of the
   [S2 model comparison](evidence/2026-11-09-s2-model-comparison.md) caught
   them.

**When to simplify:** only when an audit shows that a step added nothing.

## Kit drift

The kit in use keeps changing while the conversion runs. Between the
conversion's checkpoint `fdc4dc43` (2026-10-24) and 2026-11-02, 295 commits
landed, including 15 archived changes. The planning sources barely moved;
the frame sources and the not-yet-mapped review, execute and complete
sources moved a lot.

A ledger read at an old commit can miss a duty the kit has since added, or
keep one it has since removed. Coverage and fidelity hold only against the
commit the ledger names. So every ledger names its commit, and every item
diffs its sources from that commit before it starts (see the roadmap's
principle). The method is the one used for the 2026-10-25 move from
`791b4317`: unchanged locators carry forward, and only changed text is
read again. A0 makes the first move and writes the method into the mapping
brief.

## Models for each operation

The kit's default roles in `.openspec-kit/config/model-roles.yaml` are tuned
for ordinary governed work. A cheap worker model or a low-thinking planner
would harm this work, so each conversion change's plan names the agent for
each sitting from this table. This was settled as open item 36.

| Operation | Role | Model and thinking |
|---|---|---|
| Distillation, drafting, classifying the rest, conflicts and recommendations (2b, 3, 4b, 5b) | distiller | Claude Fable 5.1 at high. Claude Opus 5.5 at high only when Fable is unavailable |
| Independent audits (5a) and the A6 design review | auditor (converter role, fresh session) | Claude Opus 5.5 at high |
| Inventory, plain classification, catalogue drafts, propagation and hygiene (1, 2a, 4a, A2) | converter | Claude Opus 5.5 at medium |
| Adoption into `framework.md` (A4a, A4b) | converter, with a distiller review of the schema wording | Opus 5.5 at medium, and Fable 5.1 or Opus 5.5 at high for the wording |
| Lifecycle review Stage 1 (Plan Review, Change Review) | reviewer | Plan Review: Opus 5.5 at medium, or higher when the plan carries judgment. Change Review: Opus 5.5 at high when the delivery applies settled text; Fable 5.1 at high only when the delivery itself required judgment |
| The kit's default `worker` role (Sonnet 5.5) | — | Never used for conversion sittings |

Spend review effort at Plan Review, before execution. In A2
(clean-planning-mapping), Plan Review Stage 1 caught the costly defects,
while a premium Change Review of pre-settled text found only small residues.

**Evidence for the distiller row (2026-11-09).** A blind comparison replayed
A1a's S2 on Opus 5.5 high and judged it against Fable 5.1 high's original
output. Both assessors, one of each model, preferred Fable's output. The token
cost was the same: Opus took twice the turns with a smaller context, so cost
follows turns × context size, not the model. One run per model suggests rather
than proves the quality difference. See the
[S2 model comparison](evidence/2026-11-09-s2-model-comparison.md).

What follows from it:
- Keep both compaction limits on the host: Opus at about 190k context, Fable at
  about 400k. Recheck the Fable limit against A1b's audit and costs.
- Do not add a routine blind second assessor: it cost about 16% of an item and
  was shallower than the audit.
- The comparison tested only the distiller sitting. For A6, drafting the
  design is distiller-type judgment, so Fable 5.1 at high is advised for it,
  with the design review kept on Opus 5.5 at high so that a different model
  checks it. This is advice, not tested.

Roles stay separate. The converter never designs, invents ids or resolves
conflicts. The distiller recommends, and the owner decides.

## Which item takes each open item

Numbers refer to `HANDOFF.md` §c.

| Item | Open items |
|---|---|
| A5 | 37, 40 (the front end keeps working) |
| A0 | kit drift since `fdc4dc43` |
| A2 | 1 to 6 |
| A3 | 10, 12 to 21, 28 |
| A4a | 23, 24, 26 and 27 for the finished workflows |
| A1a | 7, 11, 29, 30 |
| A1b | 8, 9, 31 |
| A1c | 32, 34 (the `sequence-status` condition, in the draft) |
| A6 | the held `routing-layer:<topic>` rows; 17 if A3 hands it on |
| A4b | 26 for the remaining workflows; the final drift sweep |
| Runtime roadmap | 22, 25 (tooling, C1); 33 (C4); 34 (the helper, C2); 35 (B2); 38 (B3, B6); 40 (C9) |
| This Roadmap Develop run | 36 (settled), 39 (standards check) |

## Rules that hold in every sitting

- The design sittings never modify the kit's normative text, and never
  launch agents, start services or publish anything.
- Every sitting runs in a governed change of this roadmap, so its outputs are
  committed, reviewed and integrated like any other change.
- Conflicts are recommended to the owner, never resolved by the sitting.
