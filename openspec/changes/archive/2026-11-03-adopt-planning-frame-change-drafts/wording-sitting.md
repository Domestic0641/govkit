# Wording sitting: adopt-planning-frame-change-drafts (A4a)

The one Fable 5.1 sitting (design D1). Wrote SR §3 to §8 in
`drafts/settled-realization.md` and this file; touched nothing else. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.

## Per item

1. **Route `Command` invariant and `when:` (SR §3).** Found already done at
   base (audit PA10): §6's `Command` field and "Route commands" paragraph,
   §8's Commands row for routes of any kind, §2's derived Commands row, §4's
   execution-approval and round-limit sentences, §6 without `Context
   transition`, §6a's example with current names, and the rewritten §10.
   Wrote: invariant 17 in §9; a `when:` paragraph in §5 (the part holds the
   condition text, the agent reads the text, the tool reads only that the
   record is conditional and never evaluates it); one clause on invariant 4.
   The drafts' Records lines keep their parenthetical conditions, as STATUS
   decision C says, until the parser reads `when:` (C1); §11 says so.
2. **Stops only where `Stop` permits (SR §4).** Wrote the rule once in
   schema §4 ("Where a step may stop"): a non-blocking stop only at a step
   whose `Stop` permits it; elsewhere the need is an open line in the review
   entry and the findings route carries it to `review.dispose`; a genuine
   blocker still takes `blocked`. `review.dispose` never asks about one item:
   it routes the need to the earliest action whose stop can ask it (the
   approval stop of the layer it bears on), and that stop asks even when the
   approved content is otherwise unchanged, because the open item is the
   question. I concluded routing covers every case: each layer the owner
   decides at has an approval stop (`idea.intent`, `idea.propose-sequence`,
   `change.propose`; `idea.research`'s stop triggers on cost, external access
   and experiments), and plan- or delivery-layer needs bear on the meaning
   or the effect envelope, which `change.propose` re-approves. So no narrow
   stop in disposition was written; a need no stop can ask is named a gap in
   the action set. Replaced the `blocked-route` sentence and its Kit source
   pointer; added one sentence and a Kit source pointer to `findings-route`.
   The route carries the need as it carries any open line (the findings
   route, the review entry; schema §6 and `findings-route`); nothing new.
3. **Item 14's shared-rule part (SR §5).** All four are Write rules
   paragraphs, none a property, because each value is per proof, per
   source or per observation. `change-ledger`: a new "Origin entry."
   paragraph (the planning-only exception; the item had no origin paragraph
   at all) and the result vocabulary appended to "Evidence entries.".
   `research`: a new "Plan entry." paragraph (the gate record, pointing to
   `evidence.experiments`) and two clauses on the report (each source's date
   or version, applicability and limitation; the exploratory or confirmatory
   label). No new Information item. The review part and execute-only parts
   stay with A1 as the task says.
4. **Draft wording adopted; §11 cleared (SR §6).** The six labels keep the
   decision date and lose "; draft wording" (`grep -c "draft wording"` is 0
   after). §11 rewritten: route commands closed except the parser (C1);
   review step type closed, its wording adopted; `when:` closed except the
   parser (C1); new closed points for stops, two-record contingencies and
   the conditional record's earlier version; the 2026-10-24 point unchanged.
5. **Context contingency in either ledger (SR §6.2, §6.3, §7).** The schema
   form is `by \`idea-ledger\` or \`change-ledger\` › review.coverage → …`,
   with invariant 12's clause. `parseContingent` in `K/bin/lib/framework.mjs`
   matches one record only and the check would report the field as "not one
   of same, fresh, fork or contingent", so `idea.intent`'s Context field is
   unchanged and only its Notes change; the parser follows in C1.
6. **Single change route's writes (SR §8).** The replacement is the route's
   own write on `idea` (a conditional record's earlier version, removed when
   the route leaves the condition unmet), stated beside the sequencing
   decision entry, which names the sequence it replaces; schema §5 and
   invariant 5a say why this is not a 5a violation. No `sets` (no property),
   no step Mutates (no step touches the artifact on that path). The route
   detail describes the artifact rewrite rather than naming "the sequence
   entry", because the checker's 5a test is a substring match on
   "<entry> entr"; §11 records that and leaves the test to C1.

## Open points

- **A1a:** `review.dispose`'s card does not mention a routed owner need; its
  steps accept and route any line by reach, so no card change is required,
  but one sentence would help. Also: on `idea.propose-sequence`'s single
  change path after a correction, no review step runs, so the routed line's
  resolution ("applied") has no review entry to land in; where it is
  recorded (the sequencing decision entry, or a line elsewhere) is for the
  review workflow or A6.
- **C1:** the parser reads `when:` and the two-record contingency; the
  checker's 5a test and invariant 17; the T5 check for invariant 4's new
  clause.
- **Templates (not written; `K/templates/` is outside this sitting):**
  `change-ledger/evidence.md`'s Result section could list the result
  vocabulary; `research/plan.md` the gate record; `change-ledger/origin.md`
  the planning-only exception; `research/report.md` the source date or
  version and the label. Owner: A1b for the evidence template, the planner
  for the others (a small follow-up change, or folded into C1's template
  work).
- **Planner:** the mapping files (`W/drafts/*.mapping.md`) were not edited,
  since the sitting may touch only the four drafts and the schema; A3 added
  a one-line header per mapping file, and an A4a line of the same kind
  would keep them complete (planning: `idea.intent` Notes, the `single
  change` route, `research` Write rules; frame: `blocked-route`,
  `findings-route`, `change-ledger` Write rules).
- **Owner, schema status:** the schema's opening paragraph still reads
  "Draft for the owner's review (agent, 2026-10-24 …) … once accepted". It
  is the document's status, not a labelled passage; left as is.
- **Observation, no action:** `change.propose`'s Context reads
  `change-ledger` only; a solution-layer line raised before the change
  exists is in the idea ledger, and the field reads `same` for it (missing
  entry). The §6a two-record form would serve it too; its Notes say the
  change ledger only. Not one of the six items; not written.
- Schema §5's "The three today" list of conditional records is stale
  (`change › drafts` and the two `idea-ledger › review` conditions are not
  listed). Not one of the six items; not written.

## Anchors

Every OLD anchor in SR §3 to §8 was checked with `grep -cF` at the base
tree and occurs once in its file: 15 in `K/schema/action-schema.md`, 6 in
`W/drafts/frame.md`, 6 in `W/drafts/planning.md`.

## Scratch results

Applied SR §2 to §8 by script to `/tmp/a4a-fable` (an archive of HEAD plus
the change folder), then ran T (`--check`, then write), `check()`,
`check-server` and `check-mapping`:

| Check | Result |
| --- | --- |
| `assemble.mjs --check` and write | every item placed; 8 pointers rewritten |
| `check()` on `framework.md` | 0 problems |
| `check-server.mjs` | 0 problems; `/api/data` 13 actions, 0 problems; `/api/drafts` 6 actions, 0 problems |
| mapping planning (normal / strict) | 0 problems, 0 warnings / 0 problems, 0 warnings |
| mapping frame (normal / strict) | 0 problems, 36 warnings / 1 problem, 36 warnings |
| mapping change (normal / strict) | 0 problems, 19 warnings / 23 problems, 19 warnings |
| `grep -c "draft wording"` on the schema | 0 |
| `grep -n "A4a's\|for A4a"` on `framework.md` and the schema | nothing |

All as design D6, with `/api/drafts` at 0 problems after SR §2. No warning
count changed.

## Stop rule

No item beyond the six was written. The judgment items found beyond them
are the open points above (fewer than five that need a decision: the
review-entry home of a resolution on the single change path, the
`change.propose` contingency, and the template lines).

Sitting complete.
