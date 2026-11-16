# R3f: fix the lists after the R3 redraft (Claude Fable 5.2, high)

You are the fix pass. R3 has redrafted the text, S3a has audited it and
PL has checked its plain language. **Do not redraft.** Fix only the items
on their two lists.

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

1. `W/conversion/routing/audit.md`, the section "Audit after round 3":
   S3a's findings and its remediation list.
2. `W/conversion/routing/plain-language.md`: PL's list. Apply each
   disposition as given, with PL's replacement text, unless it would
   change meaning; then write the item to `for-owner.md` with the reason.
   A "hold for A4b" item goes into held item H-A4b-6's proposed text.
3. `C/design.md` D10, with its clause table: the meaning the text must
   carry.
4. The commits `R3 redraft`, `S3a audit` and `PL plain-language check`.
5. The files the lists name, in full.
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

## Work (R3f)

1. **Fix both lists.** Fix every item on S3a's remediation list and every
   item on PL's list, within the paths above and under the hard limit. If
   you cannot fix an item, write it to `for-owner.md` with the reason.
2. **Stay inside the lists.** Do not reopen what the audit judged correct,
   and do not redraft beyond the items. New text you write follows the same
   plain-language rule PL applied.
3. **Record and commit.**
   - Record each fix in `progress.md`, with the list item it closes. For
     each PL rewrite or removal, record the text before and after, so that
     Change Review round 4 can check that the meaning did not change.
   - If you add to H-A4b-5 or H-A4b-6, update the statement of the
     always-on gap in `for-owner.md` to match.
   - Fix any `held-rows.md` locator your fixes move.
   - Run the check above.
   - Commit `R3f fixes`.
