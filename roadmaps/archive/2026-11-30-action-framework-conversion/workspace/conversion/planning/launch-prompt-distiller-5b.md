# Launch prompt: planning, owner decisions and pass 5b (distiller)

Paste the text below into a fresh Pi session running Claude Fable 5.1, working
directory `<workspace>`. The sitting has two parts, each with
its own commit: first it applies the owner's decisions made after the 5a
audit, then it runs pass 5b. If it takes more than one sitting, the handoff
note in `progress.md` says where to resume.

---

You are the **distiller** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last). Then read:
- `STATUS.md`, especially the two decision log entries dated 2026-10-25
  "after the planning pass 5a audit";
- `schema/action-schema.md`;
- `docs/principles.md`;
- `conversion/planning/progress.md`, especially the converter's 5a handoff
  and the "owner decisions after the 5a audit" note below it;
- `conversion/planning/audit.md`.

Work in `<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md`.

## Part 1. Apply the owner's decisions of 2026-10-25 (after the 5a audit)

The owner has approved these decisions, and they are recorded in the
`STATUS.md` decision log. Apply them as the earlier 2026-10-25 decisions were
applied: to the register and brief, the schema, `framework.md` (dated edits,
with agent wording marked draft), the templates, the ledger, the
distillation, the drafts and the mapping. For this part only, you may edit
`framework.md`, `schema/`, `docs/` and `templates/`. Do not edit `bin/`; if
a check needs a change there, report it under Tooling. Edit `framework.md`'s
other workflows only where a decision names them.

1. **Rename `idea.propose` to `change.propose`.**
   - Rename it everywhere it means the live action, including the ledger's
     destinations and notes, `framework.md`, the schema, the brief, the
     docs, the drafts, the mapping, the distillation, the catalogue
     additions and `for-owner.md`.
   - Do not rename it in records of what happened: decision log entries,
     `audit.md`, progress logs and launch prompts.
   - Match with `idea\.propose(?![-\w])`, so `idea.propose-sequence` is
     untouched.
   - Do the ledger, the drafts and `framework.md` together, so
     `--strict` matches before you commit.
   - Then list each remaining occurrence of the old name and say why it
     stays.
2. **Item status is derived, never written.**
   - The statuses are derived as follows:
     - **not started:** no change names the item;
     - **underway:** a change's origin entry names the item, and the change
       has no completion entry;
     - **delivered:** that change has a completion entry;
     - **dropped:** stays part of the sequence's content and changes only
       through `idea.propose-sequence`.
   - Remove the sequence write from:
     - `change.propose`'s `write-meaning` (its text and Mutates) and its
       `meaning written` route;
     - `change.complete`'s `record-completion` (its text, Mutates, Produces
       and record line).
   - Remove the item status field from `templates/idea/sequence.md` and the
     `idea › sequence` entry.
   - Rewrite `roadmap.relationship` (the framework rule and the draft) and
     G53: status is derived, and statuses neither qualify nor block.
   - The owner's condition: one command shows each sequence's items with
     their latest derived status and the change behind each one. It is a
     kit helper (M5) that reads active and archived changes. Add it to
     `docs/infrastructure-requirements.md`. Name it as what the dependency
     check and `review.delivery.dispose`'s `sequence-realized` read.
   - Settles audit miss 1. It needs no departure, since the kit's "MAY set
     … Done" is permissive.
3. **Questions to the owner.**
   - `owner.requests` reads: group every owner question or decision that
     can be asked at the same point into a single request; ask separately
     only when an earlier answer could change or reframe a later question,
     or when the owner asks to go step by step.
   - Remove "one at a time … batch only when the owner asks" from
     `planning.explore-stance`; keep the rest of the stance.
   - Close D2 (A1 in `for-owner.md`).
4. **A single change writes a ledger entry, not a sequence.**
   - `idea.propose-sequence`'s `single change` route writes a
     `planning-ledger` entry of a new kind, "sequencing decision" (single
     change, and why), needing no approval.
   - Add the entry to the `planning-ledger` Information item, with a
     template `templates/planning-ledger/sequencing-decision.md`.
   - `idea › sequence` becomes a conditional record (schema §11), written
     only when the work is a sequence.
   - Settles audit finding C. Q4 still covers `change.propose`'s
     "several after all".

Update the ledger rows and their destinations, the distillation (Cut and
Departure lines), the drafts and the mapping, so that every changed element
traces. Update `STATUS.md`'s workflow table and its "Next step" section,
which still names pass 3. Run `node bin/check-mapping.mjs planning --strict`
until it reports 0 problems. Commit with the message
`design: propagate owner decisions of 2026-10-25 after the planning 5a audit`
and one line on what changed.

## Part 2. Pass 5b, as the brief states it (§9)

1. **Apply the remaining audit fixes** (5a handoff, findings 4 and 5):
   - drop the retry clause from `delegate-research`'s Blocked if;
   - restore R1002's material readability finding in
     `review.correction-routing`;
   - restore "read-only work … needs no confirmation" in
     `planning.protected-meaning`;
   - restore R1111's "unavailable observations" in `evidence.experiments`;
   - cite rows for, or remove, the two unsupported `assess` sentences;
   - note the `write-sequence` status change against the framework (now
     moot if the status field is gone, so check);
   - tighten the `check-solution` citation (R199–R204).
   R810b's destination and the R1175–R1185 source tags are notes for the
   change workflow and §13, not edits, unless you judge otherwise and say
   why.
2. **Complete `for-owner.md`, at most about one page**, with:
   - the conflicts, now all decided;
   - material drops and superseded rows the owner might want back;
   - the departures still standing (D1, D3, D4, F1–F6, and any your
     Part 1 edits create);
   - the assumptions;
   - the open questions Q1–Q9, updated by Part 1 (each with your
     recommendation, in plain words);
   - the tooling defects;
   - the counts.

   Write it for an owner who decides from it without opening the ledger.
   Each item says what happens, what you recommend and why, in concrete
   terms.
3. **Mark the workflow ready for owner review** in `progress.md`.

Run `node bin/check-mapping.mjs planning --strict` again; it must report 0
problems. Update `progress.md` with the 5b status and a handoff note for the
owner review. Commit with the message `mapping(planning): pass 5b distiller`
and one line on what was done.

Reply with:
- the checker's counts;
- what Part 1 changed, file by file;
- the remaining occurrences of the old name and why they stay;
- the open questions that need the owner, each with your recommendation.

## Limits

- Do not modify the kit, or `bin/`.
- Outside Part 1, do not modify `framework.md`, `schema/`, `docs/` (other
  than §13 of the brief) or `templates/`.
- Do not draft actions of other workflows beyond the edits the decisions
  name.
- Do not read `drafts.md`, `sketch.md`, `actions/` or `reference.md`.
- If a decision conflicts with the schema or another decision in a way it
  does not settle, stop at that point, record it in `for-owner.md` as a
  conflict with options and a recommendation, and do not guess.
