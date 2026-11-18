<!-- The entry the blocked route of an action that works on an idea writes to the idea's ledger (preamble `blocked-route`: what stopped, at which step, what would unblock it; append-only). `review.dispose`'s review disposition entry names the blocker in its `of`. Header as every entry (preamble record-header); the declared properties follow in the same block. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: blocker
record: idea-ledger
idea: <slug>
action: <the action that stopped>
route: blocked
date: <yyyy-mm-dd>
session: <session id>
source: <what the action was working on when it stopped>
purpose: <what it set out to do, and why>
authority: <the owner's words the work rested on, or none needed>
base: <commit observed at entry>
summary: <what is blocked, in one line>
step: <the step that named the cause>
of: <the entries this blocker concerns: the review entry whose correction was being carried out, or none>
safety: <yes when a privacy, permission, safety or containment failure stopped the work; otherwise no>

## What stopped
The exact unmet condition, and at which step; for a safety stop, the failure and the evidence.

## What was tried
Each correction tried and its result, under `recovery.bounded`; none when the cause admitted no correction.

## Best explanation

## What would unblock it
The options and a recommendation; when new authority is needed, one consolidated request, never fragmented into separate asks.
