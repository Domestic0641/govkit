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
