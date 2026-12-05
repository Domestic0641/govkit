# wanted-items

## Requirements

### Requirement: A stale item is shown as stale (R1)
Every list of wanted items shows a stale item as stale, with the reason, and never as ready.

#### Scenario: A stale item with changed requirements
- WHEN an item's dependencies are delivered and a requirement it changes or removes has changed since the item was approved
- THEN the list shows the item as stale and names the requirement

#### Scenario: A stale item for another reason
- WHEN an item is stale for another reason `govkit open` refuses as stale (it adds a requirement whose name is now taken, or its base is not a commit of the repository)
- THEN the list shows it as stale with that reason

#### Scenario: Only ready items listed
- WHEN only ready items are listed (`govkit items --ready`, "What can be planned now", "Now ready")
- THEN a stale item is not among them

#### Scenario: A stale item approved again
- WHEN the owner approves the stale item again
- THEN the list shows it as ready

#### Scenario: An item that is not stale
- WHEN an item is not stale
- THEN its line reads as it did before

(plan `stale-item-in-lists`)

### Requirement: A wanted item is one outcome (R2)
Each wanted item is one outcome that can be delivered, shown and accepted on its own, and the items are the fewest that deliver what the owner wants.

#### Scenario: A request with several outcomes
- WHEN a request holds outcomes that could each be delivered and accepted alone
- THEN each becomes its own item, and none is a bundle joined only by timing

#### Scenario: Nothing left over
- WHEN the items for a request are put to the owner
- THEN together they deliver all of what the owner asked, with no item the request does not need

#### Scenario: One change, one item
- WHEN an item is taken to plan
- THEN the change delivers that one item, unless the owner chooses to deliver several together

#### Scenario: What an item holds
- WHEN an item is written
- THEN it holds what is needed to deliver the outcome and no more: it says what is wanted, never how it will be built

(plan `direct-20261205`)

### Requirement: The owner is told what can be done next (R3)
When what is wanted has been worked out, the owner is shown the order the items can go in and a recommendation of which to do first.

#### Scenario: Items that depend on others
- WHEN an item cannot be delivered before another
- THEN it names the item it depends on and why, or says that it depends on none

#### Scenario: The recommendation
- WHEN the items are put to the owner
- THEN the ask recommends what to work on next, from the dependencies and from what the owner has said matters most, and the owner's choice is recorded

(plan `direct-20261205`)

### Requirement: A requirement lives in one capability (R4)
Each requirement an item adds goes to the one capability that covers its area.

#### Scenario: An item that touches several capabilities
- WHEN an item adds or changes requirements in more than one capability
- THEN it lists them under each capability, and no requirement appears under two

(plan `direct-20261205`)

### Requirement: Every opportunity to improve is offered as a follow-up (R5)
Whatever the agent notices during work that could improve the project or the way it works is offered to the owner as a follow-up, and never joins the work in hand by itself.

#### Scenario: Something is noticed
- WHEN the agent notices a bug, or a way the project or its way of working could be better, that belongs to other work
- THEN it offers a follow-up for the capability it belongs to, saying what was seen and why it matters, and carries on with what it was doing

#### Scenario: The owner decides
- WHEN a follow-up is offered
- THEN it is kept only if the owner agrees, and the owner's words are recorded with it

#### Scenario: New work is planned
- WHEN planning works out what is wanted
- THEN it always reads the open follow-ups, takes up those that fit, and names them in the item

(plan `direct-20261205`)

### Requirement: The wanted items are one set, planned as a whole (R6)
The project has one set of wanted items, and their dependencies make it a single picture of what is wanted and in what order.

#### Scenario: The owner looks at what is wanted
- WHEN the owner asks what is wanted
- THEN they see every item, its state, and what it depends on, with the items that can be started now marked as ready

(plan `direct-20261205`)
