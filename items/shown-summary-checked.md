# The summary the owner is asked to approve is checked before the ask and printed by the check; only the owner's words are written after the answer, and the approval says when the check ran.

## Why
The planning session writes the whole approval, including the summary it
will show the owner, before it asks. The check then prints that summary as
the text to put to the owner, and the approval route refuses if the summary
or anything else in the approval changed since. After the answer only the
owner's words are added, by the route. Each approval says when its check
ran, so a check made after the answer is visible.

## What changes
- (see Why; written before this layout)

## Not included
The acceptance at completion: its entry holds no summary written before the
ask, and its guard stays as it is. Proving that the owner read the summary
on screen. Tying the check to the ask through one harness's session log.

## Depends on
none

## Capability: owner-approvals

### Changed requirements

#### Requirement: What is recorded as approved is what was shown (R6)
An owner's approval is recorded only when the drafts and the approval, with the summary put to the owner, are unchanged since the check run before the owner was asked, and the approval says when that check ran.

##### Scenario: The check passes
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner

##### Scenario: A draft or approval changed after the check
- WHEN a draft or the approval changed after the last check
- THEN the owner route refuses, names what changed, and says to check again and show the owner the changed text

##### Scenario: No check before the owner route
- WHEN no check was run before the owner route
- THEN the owner route refuses and says to check first

##### Scenario: Nothing changed since the check
- WHEN everything is unchanged since the last check
- THEN the approval is recorded with the owner's words and the time the check ran, and nothing else is written after the answer

##### Scenario: A different next step chosen
- WHEN the owner chooses a next step other than the one the approval recommends
- THEN the route taken records the owner's choice and the approval is not rewritten

## Follow-ups taken up
- the-summary-the-owner-is-shown-is-finger-20261205
- the-intent-approval-entry-s-what-comes-n-20261204
- the-last-line-govkit-open-prints-names-t-20261205

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: Appprve (to both decisions as shown: the constitution wording for clauses 11, 12 and 13, and the four items, approve and plan now); confirmed: Yes
- base: e858f17f68ad43c354a612d39f8ddd63f9fb34e3
- summary: The summary the owner is asked to approve is checked before the ask and printed by the check; only the owner's words are written after the answer, and the approval says when the check ran.
- status: wanted
- note:
