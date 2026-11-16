# Sessions conversion (A6b)

Base: `137ebaa3`. Collected at: `1aaac999cc125f8c5cededf395aa47a45c7b2e97`. Command: `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs` from the worktree root. The same script with `--check` checks the filled files and the drafts.

## Rows

34 rows (`rows.md`).

- frame: 21
- planning: 2
- drift: 9
- drift-register: 2

By kind:

- held: 21
- note-only: 2
- drift: 9
- register: 2

## Mentions

31 lines (`mentions.md`): 9 in adopted and drafted text, 22 in background documents.

- openspec-kit2/framework.md: 7
- roadmaps/action-framework-conversion/workspace/drafts/review.mapping.md: 1
- roadmaps/action-framework-conversion/workspace/drafts/review.md: 1
- openspec-kit2/docs/infrastructure-requirements.md: 9
- openspec-kit2/docs/kit-map.md: 4
- openspec-kit2/docs/rule-mechanics.md: 9

## Sources

37 files (`sources.md`): 30 changed between `64424a6f` and the base, 12 of them after `2a15af7a`. 26 changes were archived in the range.

## Ledger rows whose Destination names a command this design redefines

The ledgers are not edited. The replacement text keeps these rows covered (design D5, clause tables).

- session-launch: {"change":3,"complete":3,"execute":5,"frame":58,"planning":1,"review":15}
- worktree: {"change":4,"complete":2,"execute":8,"frame":40,"review":3}
- branch-cleanup: {"complete":28,"frame":11}
- model-roles: {"complete":1,"execute":2,"frame":24,"review":12}
- reviewer-dispatch: {"frame":25,"review":47}

## Home vocabulary (`rows.md`)

- `drafted`: carried by an item of `drafts/sessions.md`; the locator names it.
- `held-text`: carried by replacement text held for A4b; the locator names the held item in `drafts/sessions.mapping.md`.
- `carried`: already carried by adopted or drafted text that stays as it is; the locator names it.
- `retired`: not carried after cutover; the locator gives the reason and the owner direction.
- `after-cutover`: belongs to a later item; the locator names its owner.

## Disposition vocabulary (`mentions.md`)

- `replaced`: replacement text is held for A4b; the locator names the held item.
- `kept`: still correct under this design; the reason says why. Never used for a line that names Paseo or `session-launch` in adopted or drafted text.
- `background`: a non-normative document outside adoption; the reason names what it describes and who owns any later edit.
