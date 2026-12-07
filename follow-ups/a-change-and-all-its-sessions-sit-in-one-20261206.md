# A change and all its sessions sit in one clearly labelled workspace, and each session is named by its role first

## Why it matters
The owner could not find the planners in the main workspace: sessions one agent starts are its subagents and are hidden under it. A change's planner sits in one workspace and its workers in another, and session names start with the change's name or the word worker, so the list does not show who is planning, building, researching or reviewing.

## What was seen
2026-12-06: three planning sessions started from another session were subagents of it (they carried its agent id as parent), titled '<change>: planner (Opus)'; the kit's workers are titled 'worker · tasks 1,2 · <change>'. Corrected by hand: detached and renamed 'planning · <change>'.

## Owner's words
"when you created these planners they were subagents that weren't visible in the main workspace . Furthermore ideally each plan/chnage and its related sessions are all in the same workspace and clearly labelled . When I start working on a chnage the agent shoukd either rename the curent session and workspace Or move it . In the gui the name of the sessions shoudk t start w rhe name of the chnage but their role eg planning, execution , research , etc"

## Possible approach
Checked what Paseo allows: an agent can be renamed (paseo agent update --name), a subagent made independent (paseo agent detach), a workspace renamed (paseo workspace rename), and a session started in a named workspace; a running agent cannot be moved to another workspace. So: at open the kit renames the planning session by role and change; every session the kit starts is independent, named role first (planning, research, plan review, execution, delivery review) and started in the change's one workspace; a planning session handed to another model is started in that workspace. Whether the planner's own workspace is renamed for the change or the change's workspace is the only one is to be decided.

## Not checked
Whether renaming the main workspace is wanted when several changes are planned from it; other hosts than Paseo.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: when you created these planners they were subagents that weren't visible in the main workspace . Furthermore ideally each plan/chnage and its related sessions are all in the same workspace and clearly labelled . When I start working on a chnage the agent shoukd either rename the curent session and workspace Or move it . In the gui the name of the sessions shoudk t start w rhe name of the chnage but their role eg planning, execution , research , etc
- base: d052768de
- summary: A change and all its sessions sit in one clearly labelled workspace, and each session is named by its role first
- for: execution
- seen-in: direct work
- status: done
- note: done: Yes to all (asked: merge into the follow-up session-orchestration-one-strategy-sessi-20261207, which is kept; what this one adds is in govkit/audit/follow-ups-sorted-20261207.md, section D)
