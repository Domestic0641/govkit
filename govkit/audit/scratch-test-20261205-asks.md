
## Ask 1 (intent: Find notes by a word)
Item: Find notes by a word (search-word). Searching a word shows the notes containing it; nothing shown when none match. Not included: several words, patterns, capital-letter matching.
Options: approve and plan now / approve and stop / revise / withdraw.
Say yes to approve and plan now.

## Ask 2 (meaning: how it will be built)
- Add a `search <word>` command to the notes script that prints the notes containing the word; nothing printed when none match. Several words, patterns, ignoring capitals left out.
- Simplest way: one more command in the existing script. Risk: special characters read as a pattern -> word passed as fixed text.
Reviewed by a check in my own context (tiny, easy to undo).
Options: approve / revise / withdraw. Say yes to approve.

## Ask 3 (plan written; same text as Ask 2, tasks now written)
Put as shown by the check (How it will be built / Simpler alternatives / Risks / reviewed by a check). Say yes to go on to the plan check and build.

## Ask 4 (completion)
Delivered: `notes.sh search <word>` prints the notes containing the word; nothing when none match or no notes file.
Proof: the test script ran and printed ok (found, none, no-file cases).
For you to check: 1. add "buy milk" and "call Ann", run `notes.sh search milk`: only "buy milk" shows.
No follow-ups offered. Say yes to accept, merge and keep.
