# Templates (planner's draft, after the meaning correction)

## T1 · `.openspec-kit/templates/change/tasks.md`, a new section before the first group (section insertion)

Before:
> ## 1. <working result or prerequisite>

After:
> ## Tests
>
> <!-- Rule `verification.testing-standard`, at the project's level. -->
>
> - **Tests that prove it works**: <each test that proves what the change promises: the promise, the test and its size (and why, when it is not small), and the task that commits it, which comes before the task that changes the code it proves; for a bug fix, the test that fails on the old code; for a promise with no test, the reason, such as the other method that proves it. Not the executor's tests of other new behaviour, which it adds while writing the code>
> - **Large tests**: <each large test, as `Large test: <path>`, with why no smaller test proves its claim and who runs it before the delivery review; or none>
> - **For the owner's decision**: <each decision the rule keeps for the owner ("What the owner decides") that the change needs, with its measurement and where the approved design holds it; or none>
>
> <When the plan names no test, no large test and no decision for the owner, the section is one line instead: `None: <the reason>`.>
>
> ## 1. <working result or prerequisite>

## T2 · `.openspec-kit/templates/project/testing-guide.md`, a new file

A complete new file: `drafts/templates/project/testing-guide.md`, copied whole. `apply-edits` changes existing files only.
