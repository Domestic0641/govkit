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
Each file of kit text, and the text each action shows at each stage, has a size limit that the project's check enforces against unapproved growth, warns on when text shrinks and can be lowered, and raises only on the owner's yes (recorded at plan approval or acceptance).

#### Scenario: Text over its limit
- WHEN a change makes a file of kit text, or what an action shows at a stage, larger than its limit
- THEN the project's check fails, naming the file or stage, its size and its limit

#### Scenario: Text gets smaller
- WHEN a change makes a file of kit text smaller
- THEN the project's check warns that its limit can be lowered to the new size instead of failing the check

#### Scenario: A limit is raised
- WHEN a change raises a limit
- THEN the owner is asked about it by name, with the old and the new size, and it is merged only on their yes (whether given at plan approval for planned growth or at acceptance for unplanned growth)

#### Scenario: A new file of kit text
- WHEN a change adds a card, rule, record template or standard
- THEN it has a limit, given with the owner's yes

(plan `upstream-limit-warnings`)

### Requirement: A change to kit text proves each sentence's place (R3)
A plan whose tasks change kit text shows, for each sentence added or changed, its place by the principles and why no command or record can hold it, and the kit gives the size of each file before and after.

#### Scenario: A plan that edits a card
- WHEN a plan's tasks add or change text in a card, rule, record template or standard
- THEN the plan has a row for each sentence: its place, and why no command or record can hold it
- THEN the kit fills in each file's size before and after, and the total

#### Scenario: The proof is missing
- WHEN such a plan has no proof, or a file its tasks change has no row
- THEN the plan check refuses it, naming the file

#### Scenario: The owner is asked
- WHEN the owner is asked to approve such a plan
- THEN the ask shows the total growth, the files and their sizes, and what was removed to pay for it

#### Scenario: The reviews
- WHEN the plan review or the delivery review reads such a plan
- THEN it checks each row against the principles, and growth a command or a record could hold is a finding

(plan `kit-text-changes-show-proof`)

### Requirement: Whoever changes kit text is given its requirements (R4)
Whenever a plan changes kit text, whatever capability its items belong to, the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer.

#### Scenario: A plan filed under another capability
- WHEN a plan whose items belong to another capability names a file of kit text in its parts or its tasks
- THEN the planner, each task worker, the plan reviewer and the delivery reviewer are given the kit-text requirements with their inputs

#### Scenario: A plan that changes no kit text
- WHEN a plan names no file of kit text and its items do not belong to kit-text
- THEN no one is given the kit-text requirements for it

(plan `kit-text-changes-show-proof`)

### Requirement: An action is shown only what its stage needs (R5)
The start of an action shows only the inputs its stage reads; other relevant records are counted and can be fetched by one command.

#### Scenario: Other open follow-ups
- WHEN planning starts and shows the follow-ups due under planning’s lookup or pre-scoped rule
- THEN the start counts open follow-ups not shown and names the command that lists them

#### Scenario: Research of other work
- WHEN planning starts
- THEN the start shows the research entries that concern the capabilities the work touches, and the number of the others with the command that shows them

#### Scenario: An input the stage does not read
- WHEN an action starts at a stage that does not read an input
- THEN that input is named in one line and not printed

(plan `slim-ceremony-and-triage`)
