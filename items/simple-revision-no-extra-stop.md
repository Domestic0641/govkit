# Revise simple plans without unnecessary owner stops

## Why
Adding a fix-up task or updating the affected-parts list inside an already-approved simple item currently forces a second owner approval stop. Plan revisions also fail on trivial path-parsing friction when citing backticked commands or files already removed by completed tasks.

## Contributes to
- owner-approvals: Keeps simple work to one owner approval unless a revision raises ratings, adds an owner-only action, or goes outside the approved item.
- planning: Removes false plan-revision check failures on backticked commands in affected parts and on paths already removed by earlier tasks.
- Objective: Owner's time and Cost — avoids interrupting the owner and burning planner turns on routine in-scope simple-plan revisions.

## What changes
- Revising a simple plan's affected parts or tasks while staying within the approved item's scope, ratings, and approved actions proceeds without asking the owner again.
- Simple-plan revisions that raise any rating, add an action requiring owner approval, or step outside the approved item still stop and ask the owner.
- Plan-revision checks accept backticked command examples in affected parts without treating them as repository paths.
- Plan-revision checks allow citing paths that were already deleted by completed tasks on the same branch.

## Why this is the least
Simple-plan revision stops and the two plan-revision path checks are the smallest cohesive set of planning-revision fixes that stop routine fix-up tasks from interrupting the owner or bouncing in planning.

## You will see
- Adding a fix-up task and its affected file to an in-scope simple plan commits and continues without a second owner approval stop, while raising a rating or adding a restricted action still stops.
- Plan checks accept backticked commands in affected parts and paths removed by completed tasks, and the affected planning and approval-route tests pass.

## Not included
- Changing approval rules for plans beyond the simple path.
- Automatically selecting done-in-place work or scoped owner waivers (covered by the separate automatic-in-place item).

## Depends on
none

## Capability: owner-approvals
No requirement changes: aligns simple-path revision routing with the existing single-stop rule for simple work while keeping every guard on ratings, restricted actions, and item scope.

## Capability: planning
No requirement changes: fixes defects in plan-revision path parsing and validation for affected parts and already-removed files.

## Follow-ups taken up
- allow-a-plan-revision-to-cite-paths-alre-20261212
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 80533278-24e5-4b3c-b6b1-5728be674141
- authority: Yes
- base: a75aba7c2849376568085a688ad1b705b402a1af
- summary: Revise simple plans without unnecessary owner stops
- status: wanted
- note:
