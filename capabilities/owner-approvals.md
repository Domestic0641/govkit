# owner-approvals

### R1 · An approval is a plain summary
Every approval planning asks of the owner is a plain summary, and the summary is what is recorded as approved.

- When the owner is asked to approve an intent, then the ask gives each item's overview with its capability highlighted: for a new capability, what it is and why the item belongs there; for an existing one, how the item adds to it; and it says what a yes sets going.
- When the owner is asked to approve a meaning, then the ask says in plain words what will be built, what it does in practice and what a yes sets going.
- When the owner is not shown the full record text, then the records are written to match the summary, and the summary is recorded with the approval; the owner may ask to see the full text.

(plan `owner-facing-approvals`)

### R2 · A new capability needs a reason
A capability is proposed as new only when the items' requirements fit no existing capability's purpose.

- When an item's requirements fit an existing capability's purpose, then they go there, and the ask says how the item adds to it.
- When they fit none, then a new capability is proposed, and the ask says what it is and why the item belongs there.

(plan `owner-facing-approvals`)

### R3 · The minimum is shown before the approval
Before an intent or a meaning is approved, the owner is shown why it is the least that does what was asked.

- When an intent or a meaning is put to the owner, then the ask says what was considered and left out, and why each part that remains is needed.

(plan `owner-facing-approvals`)

### R4 · Planning stops only where a decision is needed
Planning stops for the owner only to settle something unclear or to approve, and proposes only the capabilities the request needs.

- When the owner's request is clear, then planning goes to its proposal with no stop to say the request back.
- When the request is truly unclear, then planning asks what is unclear, and nothing more, before it proposes.
- When capabilities are proposed, for a project with none or with some, then only those the request needs are proposed.
- When the owner chooses "approve and plan now", then the intent is recorded and planning carries on to the meaning in the same session, with no second start.
- When the intent is one small item, then the intent and the meaning are approved in one stop.

(plan `owner-facing-approvals`)

### R5 · The meaning is measured by what the owner will observe
The meaning says, for each scenario, what the owner will see or be able to do, not which test runs.

- When the meaning says how a scenario will be shown, then it names what the owner will observe, and no test, file or command.
- When a test or other implementation detail has to change during the work, then it is corrected as implementation and is not put to the owner as a change of meaning.

(plan `owner-facing-approvals`)

### R6 · What is recorded as approved is what was shown
An owner's approval is recorded only when the drafts and the approval, with the summary put to the owner, are unchanged since the check run before the owner was asked, and the approval says when that check ran.

- When the check passes, then it prints the approval's summary as the text to put to the owner.
- When a draft or the approval changed after the last check, then the owner route refuses, names what changed, and says to check again and show the owner the changed text.
- When no check was run before the owner route, then the owner route refuses and says to check first.
- When everything is unchanged since the last check, then the approval is recorded with the owner's words and the time the check ran, and nothing else is written after the answer.
- When the owner chooses a next step other than the one the approval recommends, then the route taken records the owner's choice and the approval is not rewritten.

(plan `observed-proofs-and-cheap-corrections`)

### R7 · Every ask can be answered with one word
Every ask to the owner lays out the options, recommends one, and says what a one-word yes will do, with one decision per yes.

- When the owner is asked to decide, then the ask lays out the options, recommends one, and ends by saying what a yes will do.
- When two decisions are needed, then each is asked with its own recommendation, and a yes is taken only for the decision it answers.
- When the owner is asked to accept a change, then one yes accepts it, merges it and keeps every follow-up offered to the owner during the change.

(plan `observed-proofs-and-cheap-corrections`)
