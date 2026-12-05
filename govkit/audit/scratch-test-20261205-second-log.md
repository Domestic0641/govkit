# log
- ERROR: item submit said 'Capability: notes: missing' (exit?) though I wrote it in the draft; message gave the section command but not why
- guess: removed '(R2)' from the added requirement name (added ones have no number in template); unclear if that was the cause
- fixed: that was the cause; error message didn't say why (suggest: name the problem line)
- ERROR bad-kind: card says record 'governance-ledger'; submit needs kind 'intent-approval' (message listed kinds, fixed it). ERROR no-draft for 'approval' - the draft is called intent-approval
- unclear: the ask text — I paraphrased the printed text into asks.md rather than pasting verbatim (could the command append it?)
- ERROR plan-invalid: Read needs backticked paths; message told me how (fixed). Template for Read didn't say backticks
- unclear: after 'open' the card says route 'plan written' with --owner; I reused the owner's yes from the meaning ask (no second ask)
- ERROR unchanged-refused: I tried --unchanged on plan-review passed by guess; message said it belongs to 'plan written' (not needed). Check output didn't say which flags needed
- note: for 'observed:' I used 'accepted without observing: yes' per the task's yes rule; typed by hand though command could fill from the owner words
- typed by hand that the command could have written: the whole item text, the approval's 6 sections, the plan Meaning, the review/evidence/completion text; all via editing the draft file with a script (not --section). The item's capability name/requirement list, the scenario table's first cells and 'observed:' line could be prefilled from the owner's yes.
- unclear: card for planning says record 'governance-ledger' › approval but the kind is 'intent-approval'; 'record show' also rejects 'governance-ledger'.
- unclear: the Tests section asks for 4 things joined by dots; Documentation 'none' form fine.
- unclear: plan-review level 'check' note said 'consider review' for an unchecked assumption; I kept check (no guidance on how strongly).
- no refusals on the owner stops: asks were written to asks.md and I answered yes myself.
- ./govkit commands run: about 42 (counted from my history; error ones included).
- Five suggestions:
  1. When submit says a section is 'missing' though the heading exists, name the offending line (here '(R2)' on an added requirement).
  2. Use one name for a record kind on cards and commands (card says governance-ledger approval; command wants intent-approval).
  3. Let `route ... --check` or the route itself append the 'Put this to the owner' text to a file/ask so I need not retype it.
  4. Say in the plan template that Read paths need backticks, and that added requirements take no (R<n>) number.
  5. Prefill the Scenarios 'observed:' and the evidence/review summaries from the owner's words and the command's own results; and print which flags a route takes (--owner vs --unchanged) in the check output.
