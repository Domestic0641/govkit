# kit-text

## Requirements

### Requirement: Kit text is placed by its principles (R1)
Every sentence of kit text is placed by seven principles: a command does or checks it before a sentence states it; judgments and proofs live in a record's template; a card shows the minimum the work in hand needs; text two or more actions need lives once, in a shared rule; a rule not always needed is fetched when needed; a sentence is kept only on evidence that it solves a problem; and each addition needs a reason.

#### Scenario: A sentence a command already does
- WHEN a review finds a sentence of kit text that says what a built command does, checks or prints
- THEN it is a finding, whose correction removes the sentence

#### Scenario: Text said in two places
- WHEN a review finds the same instruction in two cards, or in a card and a rule
- THEN it is a finding, whose correction keeps one copy, in a shared rule when two or more actions need it

#### Scenario: A sentence with no evidence
- WHEN a change adds a sentence of kit text with no follow-up, finding, run or owner's words that shows the problem it solves
- THEN it is a finding

(plan `kit-text-principles`)

### Requirement: Kit text cannot grow without the owner's yes (R2)
Each file of kit text, and the text each action shows at each stage, has a size limit that the project's check enforces, that falls when the text shrinks, and that rises only on the owner's yes.

#### Scenario: Text over its limit
- WHEN a change makes a file of kit text, or what an action shows at a stage, larger than its limit
- THEN the project's check fails, naming the file or stage, its size and its limit

#### Scenario: Text gets smaller
- WHEN a change makes a file of kit text smaller
- THEN its limit is lowered to the new size in the same change

#### Scenario: A limit is raised
- WHEN a change raises a limit
- THEN the owner is asked about it by name, with the old and the new size, and it is merged only on their yes

#### Scenario: A new file of kit text
- WHEN a change adds a card, rule, record template or standard
- THEN it has a limit, given with the owner's yes

(plan `kit-text-principles`)
