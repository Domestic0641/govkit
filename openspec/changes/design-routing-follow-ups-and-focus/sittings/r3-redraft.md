# R3: redraft follow-ups as a project list (Claude Fable 5.2, high)

## Your frame and limits

You are a work session inside the Execute stage of the governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this revision
  (Change Review round 3, "Approve", 2026-11-16, with D8 waived for it) and
  its execution after Plan Review (`C/plan-review.md`). That approval covers this task text verbatim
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

1. `C/design.md` D10: the meaning you draft, with its clause table and its
   list of surfaces to rewrite. D9 items 7 to 11 stay as D10 item 11
   amends them. D5 gives context.
2. `C/confirmed-meaning.md`: the 2026-11-15 meaning, which D9 and D10
   change in part.
3. `C/evidence/2026-11-16-cr3-owner-comments-packet.md` (the owner's own
   words, Part A and Part C), `C/evidence/2026-11-16-cr3-owner-review-fable-high.md`,
   and `C/findings.md` from "Owner comments after round 3" to the end.
4. `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, the delivered
   paragraph in `W/drafts/complete.md`,
   `W/conversion/routing/for-owner.md`, and `K/schema/action-schema.md` for
   the shape (§8, §8a, and how a helper is defined).
5. The sources your held items cite, so that each has exact text and a
   target locator:
   - `W/drafts/execute.md` (the blocked route and its condition, and the
     Notes on re-entry);
   - `W/drafts/review.md` (`review.dispose` and its `read-open-items`
     step);
   - in `K/framework.md`, the preamble `open-items` and the actions
     `change.propose` and `idea.propose-sequence`;
   - `W/conversion/routing/held-rows.md` and `progress.md`, which you
     update;
   - `C/findings.md`, the items C3-1 to C3-4 (search for "C3-1").
6. `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py` beside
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
no live run follows. Where one of them reads against D10, change text outside
them instead: an Intent, Notes, another rule, the preamble, or held item H-A4b-5. If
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

## Writing rule

The owner reads these drafts and could not follow parts of them. Write
rule text as plain instructions to the agent:
- say "follow-up", never "line", for a follow-up;
- put no design reasoning, review history, planning notes or "as the
  owner says" asides in a Statement, Intent or Definition. Where such a
  note is needed, put it in the mapping, the Kit source field or
  `for-owner.md`;
- delete, do not move, the five sentences the owner named (`routing.md:28`,
  `:42`, `:50` twice, `:124` at `50b00870`), and say the same thing plainly
  where it is still needed.

A fresh session (PL) checks this after you, over every rule text and the
sections of `for-owner.md` you write. The reconciling sentences of D10
item 4 are intended: list each one in the mapping as a reconciliation, so
that PL judges only its wording.

## Work (R3)

1. **Redraft.** Redraft every surface D10 lists so that the drafts carry
   D10's items 1 to 11, and nothing of D9 items 1 to 6 remains: no
   `follow-up` ledger entry, no outcome vocabulary, no fact
   `follow-ups-for`, no following of closed destinations.
   - **Define the helper `osgk follow-up`** in `drafts/routing.md` in the
     schema's helper shape: its five verbs, their inputs, what each writes
     or returns, and that the action's route commits what it wrote.
   - **Define the follow-up file** (D10 item 1): its fields, its statuses
     and the analysis note's headings.
   - **Keep every item `draft`.**
   - **Keep the held-item style.** Each change to adopted text or to
     another draft is a held item `H-R<n>` with its exact text and target
     locator. Keep existing numbers, revise their text, mark any that D10
     makes moot "withdrawn (D10)" with the reason, add new ones after the
     highest, and add the held items D10 names, including H-A4b-5 with its
     proposed text.
2. **Mapping currency.** Update the departures (state both of D10's), the
   part-by-part rows, the gap settlements, the open questions and the
   opening paragraph.
3. **`for-owner.md`.**
   - Restate Q3 and Q5 for D10, and mark Q7 and Q8 "replaced by D10",
     keeping their numbers.
   - Rewrite, or mark "replaced by D10", every passage D10's surface list
     names for this file, so that the sheet describes one design.
   - Add the session-label answer D10's surface list gives.
   - Add a short section "Project follow-up list (round 3)" that states
     the two departures and the always-on gap (D10 item 10) in plain
     words.
   - Bring "What you are asked" up to date.
4. **Locators and status.** Fix every `held-rows.md` locator that cites
   rewritten text. Update `W/STATUS.md` with A6a's state.
5. **Record and commit.** Record in `progress.md` each D10 item and each
   surface you changed, with the item it serves. Run the check above.
   Commit `R3 redraft`.
