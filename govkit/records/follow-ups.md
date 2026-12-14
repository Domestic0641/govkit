# Follow-up

One file per follow-up, on the records branch. The command writes the
header and lists follow-ups by printing each one's `summary` line. Only the
`status` line, the `note` line, and appended merge blocks change after the
file is written.

The file starts with its title, the summary line. Its header is at the
foot, under `## Record`.

## Entry kind: follow-up

```
# <the follow-up in one line>

## Why it matters
> How this bears on the target's purpose or requirements, a wanted item or a
> plan. Write what the reader at the target will need and no more. In the
> short form, `--why` is one line, without `<` or `>`.
> Any section may be answered "not applicable: <why>".

## What was seen
> What happened, with links to the commit, file or entry that shows it. Point
> to the evidence; do not copy it.

## Owner's words
> (written by the command)
> What the owner said about it, quoted, from `--owner` when the owner raised
> it; else "none yet".

## Possible approach
> A likely cause or a possible fix, as advice to whoever takes it up. Or
> "none".

## Not checked
> What was not looked at, or "nothing".

## Record
- <header, as `header.md`; `summary` is the follow-up in one line>
- for: <the capability that is the target, or "new" when no capability covers it>
- seen-in: <plan, or "direct work">
- project: <the project it came from, when it was filed from another project; else "none">
- raised-by: <owner | agent>
- status: <offered | open | dropped | taken | merged | done>
- note: <dropped: the owner said no; their words. done: how it was done or overtaken. taken: the wanted item that took it.>
```
