# OSGK minimal kit

This repository builds a minimal version of the OpenSpec Governance Kit
(OSGK). It was cloned from the kit's repository (remote `legacy`) and is
developed directly, without the kit governing it.

## How to work here

- **The spec is `minimal-kit/constitution.md`.** Every card, rule, command
  and template must serve one of its clauses. Only the owner changes it.
- **The plan is `minimal-kit/PLAN.md`.** Read it at the start of a session,
  work on the step it marks as next, and update its status when a step
  finishes.
- **The owner approves in chat.** Show a draft's substance in the reply and
  wait for a yes before treating it as settled. Commit work as you go, on
  `main`, with plain commit messages.
- **`legacy/` is material, not rules.** It is the old kit (formerly
  `.openspec-kit/`): the source to reuse and the reference for the gap
  check. Nothing runs from it and nothing in it binds this repository. Do
  not edit it; copy what is reused into `minimal-kit/`.
- **Skip what is unproven.** Anything "possibly needed" goes on the parked
  list in the plan and is not built until work shows it is needed.
- **Delegate cheaply.** Inventories and mechanical work go to the cheapest
  capable worker. Judgment, recommendations and final wording are done on
  Fable 5.2 at medium effort (`claude-bridge/claude-fable-5-2`).
- **Keep test runs small.** Run only the tests that cover what changed,
  once, and no single test command for more than 10 minutes. Never rerun a
  failure to see whether it passes.

## What is where

- `minimal-kit/constitution.md`: what the kit must guarantee.
- `minimal-kit/cards/`: the six actions (purpose, planning, plan review,
  execute, delivery review, completion) and the worker, in the old kit's
  action schema.
- `minimal-kit/records/`: the record templates. They name each action's
  judgments and proofs. `records/README.md` says which are artifacts and
  which are ledgers.
- `minimal-kit/rules/`: rules shared by several actions.
- `minimal-kit/standards/`: criteria for one kind of work (tests,
  documents, live checks), given when a plan's section for it is filled.
- `minimal-kit/preamble/`: text every card shares (the default routes).
- `minimal-kit/bin/`: the kit's commands. `node minimal-kit/bin/check-cards.mjs`
  loads the files and runs the schema checks; its tests are in
  `tests/minimal/` (`node --test tests/minimal/*.test.mjs`).
  `node minimal-kit/bin/render.mjs <action>` prints a card as an agent
  will see it. `node minimal-kit/bin/kit.mjs help` shows the action
  command (`next`, `start`, `open`, `hand`, `status`, `route`); it refuses output that is piped or
  redirected.
- `minimal-kit/docs/placement.md`: where each sentence of kit text lives.
  Read it before editing a card, rule, template or standard.
- `minimal-kit/audit/`: the inventories of the old kit and the
  recommendations made from them.
- `minimal-kit/needs.md`, `trace.md`: what the cards ask of commands, and
  which clause each part serves.
- `legacy/`: the old kit. `legacy/framework.md` is its normative text and
  `legacy/bin/` its commands.
- `docs/`, `tests/`, `scripts/`, `.agents/skills/`, `.github/`: carried over
  from the old repository and not yet sorted. Many refer to paths that no
  longer exist here.
