# Findings

## Execution Finding 1: Fixture path was not managed — resolved

- **Observation:** The first change-then-restore fixture used `.openspec-kit/README.md`, which the minimal source fixture does not distribute, so the expected managed-gap refusal did not occur.
- **Resolution:** The case now changes and restores `.openspec-kit/GOVERNANCE.md`, an actual recorded managed identity in the fixture. The decision-bearing case then passed.
- **Effect:** Product behavior and plan meaning were unchanged; only fixture fidelity was corrected.

## Execution Finding 2: Long runner output handoff — resolved

- **Observation:** The first combined Toolkit Sync/documentation invocation continued beyond the tool's output-yield window, so its final process exit was not retained even though all visible prior cases passed.
- **Resolution:** The new rebase matrix and the remaining refusal case were run separately with observable terminal success; documentation checks completed successfully. No new coverage or repeated integration setup was introduced.

## Review Finding 1: Removed managed paths were absent from the gap guard — resolved

- **Observation:** The delivered gap scan used only final managed identities. A path removed by the original checkpoint remains in its recorded operation paths but has no final identity, so an intervening rewrite followed by replayed removal could escape that scan.
- **Resolution:** Gap inspection now uses the union of final managed identities and recorded managed operation paths. A focused fixture installs a managed file, removes it in an upgrade checkpoint, rewrites it in the rebase gap, replays the removal, and proves refusal.
- **Effect:** This closes the review-found edge case without broadening recognition or changing the user route.

## Review Finding 2: Repeated replay assertion allowed two refusal classes — resolved

- **Observation:** The repeated replay case allowed either ambiguity or managed-gap drift, so it did not identify which guard rejected the graph.
- **Resolution:** The assertion now requires `v2-rebase-gap-managed-drift`. Two otherwise identical replay candidates require an intervening managed reversal on a linear history, so the stricter edge rule rejects the graph before both can become admissible; the ambiguity check remains defensive for independently malformed candidate sets.
- **Effect:** The test now proves the actual refusal boundary without manufacturing repository state through replacement refs or weakening containment.
