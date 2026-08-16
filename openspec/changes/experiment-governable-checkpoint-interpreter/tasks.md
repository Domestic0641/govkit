## 1. Remove The Unaccepted Experiment

- [ ] 1.1 Remove the experiment subtree, model-maintenance command, operational
  shadow command, and focused test.
- [ ] 1.2 Verify that no runnable, indexed, or distributable experiment
  reference remains outside historical change records and Git history.

## 2. Preserve And Verify The Outcome

- [ ] 2.1 Reconcile the evidence record with the owner-selected removal and
  exact removed scope without deleting negative or invalid-run evidence.
- [ ] 2.2 Run strict OpenSpec validation, applicable repository tests, and
  `git diff --check`; distinguish any unrelated pre-existing failure.
- [ ] 2.3 Create the scoped execution checkpoint and hand the completed removal
  automatically to Change Review.
