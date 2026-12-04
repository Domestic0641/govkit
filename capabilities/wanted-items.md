# wanted-items

### R1 · A stale item is shown as stale
Every list of wanted items shows a stale item as stale, with the reason, and never as ready.

- When an item's dependencies are delivered and a requirement it changes or removes has changed since the item was approved, then the list shows the item as stale and names the requirement.
- When an item is stale for another reason `govkit open` refuses as stale (it adds a requirement whose name is now taken, or its base is not a commit of the repository), then the list shows it as stale with that reason.
- When only ready items are listed (`govkit items --ready`, "What can be planned now", "Now ready"), then a stale item is not among them.
- When the owner approves the stale item again, then the list shows it as ready.
- When an item is not stale, then its line reads as it did before.

(plan `stale-item-in-lists`)
