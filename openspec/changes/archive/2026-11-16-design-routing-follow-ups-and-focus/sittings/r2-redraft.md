# R2: redraft follow-ups by reference (Claude Fable 5.2, high)

## Your frame and limits

You are a work session inside the Execute stage of the governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this correction
  (Change Review CR-R2, "Approve", 2026-11-16) and its execution after Plan
  Review (`C/plan-review.md`). That approval covers this task text verbatim
  at the reviewed commit and its model pair. A separate ask before each
  launch was waived.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, run `pi`, push or publish. Never edit any of these:
  - `K/framework.md`;
  - the kit (`.openspec-kit/`, `.agents/`), the Pi extension or
    `AGENTS.md`;
  - improvement packets;
  - roadmap files (`roadmaps/action-framework-conversion/roadmap.md` and
    `roadmaps/action-framework-conversion/evidence/`);
  - any `W/conversion/*/ledger.md` or `W/conversion/drift/register.md`;
  - anything under `C/`.
- **Owner decisions.** Write them to `W/conversion/routing/for-owner.md`. Do
  not ask.
- **Committing.** Commit only on `change/design-routing-follow-ups-and-focus`.
  Do not amend, rebase, merge or reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-routing-follow-ups-and-focus/`.

You may write only these:
- `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`;
- `W/conversion/routing/for-owner.md`, `progress.md` and `held-rows.md`
  (the Placement and Draft locator cells only);
- `W/STATUS.md`.

## Read first

1. `C/design.md` D9: the meaning you draft, with its clause table and its
   list of surfaces to rewrite. D5 and D6 give context.
2. `C/confirmed-meaning.md`: the 2026-11-15 meaning, which D9 changes in
   part.
3. `C/evidence/2026-11-16-cr2-owner-review-fable-high.md`; `C/findings.md`
   from "## Round 2" to the end (CR4 to CR7, the owner-requested review and
   the CR-R2 route); and `C/plan-review.md`, "Owner answers to O-a to O-e".
4. `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, the delivered
   paragraph in `W/drafts/complete.md`,
   `W/conversion/routing/for-owner.md`, and `K/schema/action-schema.md` for
   the shape.
5. `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py` beside
   it: the bytes you must not change, and the check.

## The one hard limit

Do not change a single byte of these:
- the Statement of any of the seven `Applies: always` rules
  (`routing.owner-messages`, `routing.feedback`, `routing.working-mode`,
  `routing.target`, `routing.entry-action`, `routing.primary-idea-first`,
  `routing.focus`);
- the `session-label` Definition;
- the `routing.focus-reminder` Status line;
- any of those items' heading lines.

They are the live-tested set (`C/live-check/apparatus/run-3/rules.md`), and
no live run follows. Where one of them reads against D9, change text outside
them instead: an Intent, Notes, another rule, the preamble, a held item. If
that cannot work, write the conflict to `for-owner.md` and leave the
Statement as it is. The orchestrator checks this by re-extraction, and any
difference stops the run.

**Check it yourself before you commit:**

```sh
python3 -I openspec/changes/design-routing-follow-ups-and-focus/live-check/apparatus/run-3/extract-rules.py \
  roadmaps/action-framework-conversion/workspace/drafts/routing.md \
  | cmp - openspec/changes/design-routing-follow-ups-and-focus/live-check/apparatus/run-3/rules.md
```

It must exit 0. If it does not, put the differing bytes back as they are
in `rules.md` and run it again before you commit.

## Work (R2)

1. **Redraft.** Redraft every surface D9 lists so that the drafts carry
   D9's items 1 to 10, and nothing of the send mechanism remains.
   - **Define the fact of D9 item 3** in `drafts/routing.md`, in the
     schema's shape: a read-only fact, derived on each read, its inputs and
     what it returns.
   - **Place the common-purpose text (item 8)** as a paragraph in the
     preamble `follow-ups`, in item 8's order, with its limitation.
   - **Keep every item `draft`.**
   - **Keep the held-item style.** Each change to adopted text or to
     another draft is a held item `H-R<n>` with its exact text and target
     locator. Keep existing numbers, revise their text, add new ones after
     H-R14, and add the held items D9 names.
2. **Mapping currency.**
   - Update the departures, the part-by-part row, the gap settlements and
     the opening paragraph.
   - Add O10 for Q10.
   - Mark O3, O5, O7 and O8 with what CR-R2 did to them.
3. **`for-owner.md`.**
   - Mark Q3 and Q5 "changed by CR-R2", Q7 "answered (CR-R2 decision 2)"
     and Q8 "settled (CR-R2)", keeping their numbers.
   - Add Q11, the footer, with D9 item 10's evidence stated exactly.
   - Fix the stale sentences named in the review's Feedback Item 3 and in
     CR7.
   - Add a short section "Follow-ups by reference (CR-R2)".
   - Bring "What you are asked" up to date.
4. **Locators and status.** Fix every `held-rows.md` locator that cites
   rewritten text. Update `W/STATUS.md` with A6a's state.
5. **Record and commit.** Record in `progress.md` each D9 item and each
   surface you changed, with the item it serves. Run the check above.
   Commit `R2 redraft`.
