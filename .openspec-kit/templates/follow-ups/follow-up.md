entry: <id: yyyy-mm-dd-short-slug>
kind: follow-up
record: follow-ups
idea: <slug> | change: <name> (the target the item was noticed in; neither, outside GOVERNED)
action: <the action that noticed it>
route: <the route that committed it>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action was working on; outside GOVERNED, the mode>
purpose: <why it is noted>
authority: <the owner's words, when the owner raised or confirmed it; otherwise none yet>
base: <commit observed when it was noticed>
summary: <the follow-up in one line>
for: idea <slug> | change <name> | new idea: <working name>
status: unconfirmed | open | done | dropped
note: <done: what took it. dropped: the owner's words. One line for each time it was pointed at another target.>

## Primary target
New idea, existing idea or existing change, with its name, as in `for`. One line on why it is this target and not one of the related targets. If the follow-up is pointed elsewhere later, `for` governs.

## Why it matters
For an idea or a change: how this bears on its objective or plan. For a new idea: what it would achieve, for whom, and why no existing idea or change covers it. A worker writes "not checked" for the last part.

## Owner's intent
What the owner was trying to do when this came up, in the owner's words when the owner raised it.

## What happened

## Evidence
Each link to a commit, file or entry, with one line on what it shows and why it is relevant. No copies.

## Related targets
Context only: these do not receive the follow-up. Other existing ideas and changes, and proposed ideas, that this touches, and how: overlaps, depends on or aligns with. "none found" when none. A worker writes "not checked", and the action that adds the follow-up completes it.

## Likely cause
"not applicable" for a new idea that fixes no defect.

## Possible fix
For a new idea: its outline.

## Not checked
