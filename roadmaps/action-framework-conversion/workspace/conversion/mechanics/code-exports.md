# Code exports (S2)

Written by work session S2 of change `account-for-mechanics-and-code`. One row `X<n>` for each code file (`file:` unit) and each export (`export:` unit) of today's kit, read at the base `main@9c653ade`. **Rows** names the `K` rows (`code-behaviours.md`) and `O` rows (`code-observers.md`) that carry the export's behaviour, or `none` with the reason.

These rows report what the code does. They name no home, class or preference.

## Pass 1: the Pi extension and the confirmation command

| Row | Unit | Does | Rows |
|---|---|---|---|
| X1 | `file:.openspec-kit/pi/package/extensions/index.ts` | The OSGK Pi extension: compatibility guard, progress guidance, automatic Governance delivery on each owner message, the context binding, and the replacement `bash` tool with the confirmation transport (699 lines, read in full) | K1 to K47; O1 to O6 |
| X2 | `export:.openspec-kit/pi/package/extensions/index.ts#createOsgkExtension` | Returns the extension factory: guard, progress hook, Bash bridge | K1, K2, K3, K4 |
| X3 | `export:.openspec-kit/pi/package/extensions/index.ts#FAILURE_RECOVERY` | The recovery table: code or `code:cause` to class and fix | K5; and every failure-code row K6 to K17, K28, K29, K34, K35, K38, K43, K44 |
| X4 | `export:.openspec-kit/pi/package/extensions/index.ts#failureRecovery` | Looks up `code:cause`, then `code`, else `stop` | K5 |
| X5 | `export:.openspec-kit/pi/package/extensions/index.ts#confirmationFailureDetails` | Builds the bounded diagnostic and chooses the native timeout, interruption or unresolved code | K32, K34, K43, K44 |
| X6 | `export:.openspec-kit/pi/package/extensions/index.ts#nativeFailureOf` | Normalises a native Bash failure across Pi versions | K41 |
| X7 | `export:.openspec-kit/pi/package/extensions/index.ts#registerActionBash` | Registers the session hooks, the context hook, the preparation hook and the `bash` tool, and holds the binding state | K6 to K47 (except K32, K41); O1 to O6 |
| X8 | `file:.pi/extensions/osgk.ts` | The project-local Pi discovery entry: one line that re-exports the implementation's default | K1 (what it loads) |
| X9 | `export:.pi/extensions/osgk.ts#default` | Re-export of `index.ts`'s default export | K1 |
| X10 | `file:.openspec-kit/config/agent-actions/governance/command.mjs` | The `governance.confirm-frame` command module: its declaration, routes, failure fixes, presentation and run function (134 lines, read in full) | K48 to K58; O7, O8 |
| X11 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#command` | The frozen command declaration: operations, options, effects, observations, guards (as text), routes and failure fixes | K48 |
| X12 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#selectRoute` | Picks the first matching route | K49 |
| X13 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#commandFailure` | Shapes a refusal with known outcome and fix | K51 |
| X14 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#confirmationPresentation` | Builds the command-result, action and instructions parts of the delivery | K57 |
| X15 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#renderConfirmationInstructions` | Renders `confirmationPresentation` through `renderActionDelivery` | K57 |
| X16 | `export:.openspec-kit/config/agent-actions/governance/command.mjs#runConfirmFrame` | Runs retrieve or establish: observes, validates, routes and renders | K50, K52, K53, K54, K55, K56, K58; O7, O8 |
