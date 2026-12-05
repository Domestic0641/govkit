# Follow-up

One file per follow-up, on the records branch. The command writes the
header and lists follow-ups by printing each one's `summary` line. Only the
`status` line and the `note` line change after the file is written.

The file starts with its title, the summary line. Its header is at the
foot, under `## Record`.

## Entry kind: follow-up

```
# <the follow-up in one line>

## Why it matters
<How this bears on the target's purpose or requirements, a wanted item or a
plan.>

## What was seen
<What happened, with links to the commit, file or entry that shows it. No
copies.>

## Owner's words
<What the owner said about it, quoted. Or "none yet".>

## Possible approach
<A likely cause or a possible fix, as advice to whoever takes it up. Or
"none".>

## Not checked
<What was not looked at, or "nothing".>

## Record
- <header, as `header.md`; `summary` is the follow-up in one line>
- for: <the capability's name, or "new capability">
- seen-in: <plan, or "direct work">
- status: <offered | open | dropped | taken>
- note: <dropped: the owner's words. taken: the wanted item that took it.>
```
