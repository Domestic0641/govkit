# Launch prompt: change workflow, passes 1 and 2a (converter)

Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`, **medium** reasoning.

Paste the text below into a fresh Pi session, working directory
`<workspace>`. The same prompt serves a second sitting on
these two passes if the first stops early: `conversion/change/progress.md`
says which file is next.

---

You are the **converter** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last: the entries of 2026-10-26 and 2026-10-27 change what the earlier
sections say), then `STATUS.md` (plan of record and the decision-log entries
of 2026-10-26 and 2026-10-27), `schema/action-schema.md`,
`docs/principles.md` and `conversion/change/progress.md` (its pass 0 row and
handoff note). Then read `framework.md`'s `change.write`, `change.propose`,
`review.planning` and `review.dispose` cards and its `change` and
`change-ledger` Information items, and `drafts/frame.md`'s `change`,
`change-ledger`, `plan-readiness`, `openspec-preflight` and
`openspec-archive-rehearsal` items. Work in `<workspace>`.
The kit is at `<kit>`, read-only, at
`main@fdc4dc43`.

Your assignment: the **change** workflow, **pass 1** (inventory) and
**pass 2a** (plain classification), on `conversion/change/ledger.md`. The
skeleton is written: 412 rows (103 heading and requirement items, 309
prefilled paragraph, bullet, frontmatter and intro rows), 33 heading rows
carrying 210 `carry:` pointers to the planning ledger, the frame ledger, the
earlier change-initiate ledger (read at `791b4317`) and
`provenance/rules-ledger.md`. The source set is
`conversion/change/sources.txt`; its comments say why each file or section is
there and which headings were left for the review, execute and complete sets.

What is different about this workflow:

- **One action, `change.write`, already drafted thinly in `framework.md`**
  with three steps: `does-the-written-plan` (judge; writes the specs and
  tasks), `review-plan-fidelity` (review; the self-check of the specs and
  tasks against the proposal and design, never isolated) and
  `does-the-approved-meaning` (judge; a "no" is an open finding for
  `review.dispose`). A duty of the writer that fits one of these goes to that
  label; a duty that fits none, above all the **drafting of the documents**
  (the documentation decision, the drafting from the execution path, the
  preserved drafts, the related-document set), goes `action:change.write/step:*`.
  The distiller labels that step in pass 2b; 17 frame rows under the
  documentation standard's headings already wait for it (frame G2, assumption
  A5) and their `carry:` pointers show the reading.
- **The plan's independent review is `review.planning`, not `change.write`.**
  Six judgment steps (`objective-sound`, `research-settled`,
  `solution-follows`, `done-items-reached`, `plan-faithful`,
  `envelope-and-sequence`), then `execute-now-or-hold`, the execution
  approval, with routes `plan-passed` and `hold`. Rows that state what the
  review judges, how it calibrates coverage and rigor, or the execution
  approval go to the matching `review.planning` step, not to `change.write`.
  Rows about disposing, classifying or routing a correction go to
  `review.dispose` (`verify-each`, `how-far-back-does`) or
  `rule:review.correction-routing`. The plan-review spec sections in the set
  were chosen for the writer's side; a sentence inside them that is the
  review's own still goes to the review action.
- **The proposal and design are frozen.** `change.propose` writes them whole
  after the owner's approval; `change.write` writes the specs, the tasks and
  the drafted documents from them and makes no new decision. Rows that write,
  preview, confirm or rewrite the proposal, the design or the protected
  meaning before or beside the plan go `superseded:M1` (the same-context
  rewrite is `superseded:M7`). Rows about the change folder, the scaffold,
  the branch and the worktree go `superseded:M10` or `command:worktree`
  (execution entry), and bootstrap or ordinary preflight to
  `command:openspec-preflight` and `command:admission`.
- **Re-entry is the same action.** The kit's Change Update is `change.write`
  entered again with the open items `review.dispose` addressed to it (schema
  §6b; preamble open-items fact). Its correction packet, its "qualified
  mutation", its reconciliation of the affected artifacts and its automatic
  return to Plan Review are rows of `change.write`'s steps and its
  `plan-written` route; its packet contents and classification are
  `review.dispose`'s or `rule:review.correction-routing`; its checkpoint,
  working-commit, successor, amendment-safety and lineage requirements are
  `tool:one-commit`, `superseded:M4` or `command:` (the route command makes
  the one commit; §13, 2026-10-26, route commands on any route). **The task
  ledger only moves forward** (owner 2026-10-26, STATUS decision log): on
  re-entry `change.write` sees that the proposal and design are newer than
  the specs and tasks, revises the specs, compares the repository state with
  the new design, and writes the tasks that unwind delivered work the new
  design no longer wants, with their proofs; no task is edited or undone.
  Rows about reconciling delivered work with a revised plan belong to
  `change.execute`'s re-entry step (execute workflow; `action:change.execute/step:*`).
- **M4 dissolved two plan sections.** The Evidence and Acceptance Plan is
  the intent's numbered done items (`action:idea.intent/...` or
  `information:idea`, entry intent) and each task's proof
  (`information:change`, entry tasks, named in the Note); the Documentation
  Plan is the drafted documents and the tasks that apply them. Stable label
  classes (`Automated Evidence <n>`, `Human Acceptance <n>`, `Feedback Item`,
  `Review Finding`) are `superseded:M4` or `left-to:kit-mechanics`; the
  numbers' stability is `information:change-ledger`. `plan-review.md`,
  `findings.md` and `evidence.md` are the `change-ledger`'s review and
  evidence entries.
- **Readiness is a helper.** The complete-plan readiness result, strict
  validation, `git diff --check`, status fields (`artifactPaths`,
  `actionContext`, `isPlanningComplete`), the archive rehearsal and the
  repeated-scenario comparison are `command:plan-readiness`,
  `command:openspec-archive-rehearsal`, `command:openspec-show` or
  `left-to:openspec` (M5, M11). The readiness check runs by `change.write`'s
  route command before the plan's commit and by `review.planning`'s command;
  an incomplete plan that fails it is returned to the writer, which corrects
  it in place (`does-the-written-plan`), never handed to review.
- **Names.** `planning-ledger` is `idea-ledger` and `review.plan` is
  `review.planning` (owner 2026-10-27). The kit uses neither name; the
  earlier ledgers' `carry:` notes do, so translate them when you reuse a
  reading. The §13 translation table (2026-10-25) turns the change-initiate
  ledger's retired vocabulary (`card:`, `mechanics:`, `superseded:D<n>`) into
  the current one; `change-initiate.author` is `change.write`,
  `plan-review.preflight` and `plan-review.review` are `review.planning`.
- **Ids you may use:** the actions, rules, information items, facts and
  profiles of `framework.md`; the catalogue items of `drafts/planning.md`,
  `drafts/frame.md` and `drafts/rules.md` (31 rules); and the ids declared in
  `conversion/planning/catalogue-additions.md` and
  `conversion/frame/catalogue-additions.md`. The checker resolves ids from
  `framework.md` and every `drafts/*.md`; for an id that exists only in
  another workflow's additions, or for a kit helper or fact with no id yet,
  write `review:command:<id>` or `review:fact:<id>` with the kit's own id as
  the proposed id. The distiller declares additions in 2b. Do not create
  ids, labels, rules or conflicts.
- **The register settles most of the mechanics.** M1 (approve, write,
  review), M4 (artifacts, records, the one commit, the dissolved sections),
  M5 (mechanics are commands), M10 (branch and worktree at execution), M11
  (specs stay specs; archive applicability is the specs entry's write rule),
  M12 (OpenSpec's own behaviour is `left-to:openspec`; a duty in an
  `openspec-*` skill is mapped like any other) and M14 (reviews as steps and
  the two gate actions) cover the scaffolding, preflight, worktree, artifact
  and review statements. Classify `superseded:M<n>` and raise no conflict
  when a decision wins; mark `review:conflict` only when two kit statements
  contradict each other.
- **Mark `review:` wherever a source touches what the owner has not
  decided:** (1) the **support-material** wording (bulky evidence or detail
  as files beside the artifact, named from a report or evidence entry,
  sanitized, advisory, read by nothing mechanically): rows about
  change-local support records, support briefs or substantial-draft locators
  outside the plan; (2) **front matter on `proposal.md`** (change, idea,
  item, summary; OpenSpec 1.8.0 tolerates it): rows about the proposal's
  origin section, roadmap trace or packet scan; (3) whether the **intent
  summary must name capabilities** (assumed yes): rows that read the
  capabilities a change concerns. The frame audit's `framework.md`
  observations (AU17, `conversion/frame/for-owner.md`) concern
  `change.execute`, `review.worker` and the former `review.plan`, and the
  re-entry step of `change.execute` is left to the execute workflow; none
  changes `change.write`, so inherit them as they stand and mark `review:`
  only if a row depends on one.

Do the passes as the brief states (§9). In short:

- Pass 1: cut every prefilled statement to the duty it carries, in the kit's
  words. Split a row only as the brief says (`R<n>a`, `R<n>b`). Never delete
  or renumber. Read the `carry:` pointers on each heading row (they list the
  earlier ledgers' rows for every paragraph under that heading) and reuse
  the earlier reading where it fits, saying so in the Note; the frame's
  rows for the documentation standard and `openspec-update-change`, and the
  planning and change-initiate rows for the initiate skill, were cut and
  classified at this commit or translated to it, so most need only the
  current names.
- Pass 2a: give every row a destination from §7. Where you are not sure,
  write `review:<best guess>` and move on. The testing standard's sections
  will mostly meet existing rules (`verification.by-risk`,
  `evidence.least-elaborate-method`, `verification.proportionate-tests`,
  `evidence.experiments`, `evidence.reuse-truthfully`,
  `verification.observable-completion`, `evidence.validate-relative-to-claim`);
  a sentence that describes running a check or an experiment rather than
  planning it is held for the execute workflow (`action:change.execute/step:*`
  or `action:execute.worker/step:*`), and live-check execution detail for
  the complete workflow's live-behaviour spec is `out-of-scope:execute set`
  with the alternative in the Note. The documentation standard's sections
  will mostly meet `docs.one-owner`, `docs.quality` and the drafting step.

Work file by file in the order of `sources.txt`. After each file, run
`node bin/check-mapping.mjs change` and update `progress.md` with the file
done and the counts (a converter log table as the planning and frame files
have). Commit after each file:
`mapping(change): pass 1-2a converter — <file>`. If you must stop before the
set is done, write a handoff note in `progress.md` naming the next file.

Finish when the checker reports 0 problems for the whole set (warnings on
appended rows' locators are expected; read them). Then set passes 1 and 2a
to done in `progress.md`, write a handoff note for the distiller (how many
`review:` rows, which sources were hardest to read, the ids you proposed
most often, the rows you held as `change.write/step:*`, any tooling defect),
write the distiller's pass 2b launch prompt as
`conversion/change/launch-prompt-distiller-2b.md` (Claude Fable 5.1,
`claude-fable-5-1`, **high**; model line directly before the paste text),
commit, and reply with the checker's counts, the handoff note and the full
text of that prompt in one fenced block.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `docs/`,
`drafts/`, `templates/` or any folder other than `conversion/change/`. Do
not read `drafts.md`, `sketch.md`, `actions/` or `reference.md`.
