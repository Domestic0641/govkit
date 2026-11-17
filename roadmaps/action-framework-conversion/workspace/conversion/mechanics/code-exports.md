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

## Pass 2: `lib/agent-action-runtime/`

| Row | Unit | Does | Rows |
|---|---|---|---|
| X17 | `file:.openspec-kit/lib/agent-action-runtime/action.mjs` | Loads and checks the action family and its catalogues, computes the source identity, serves and records an invocation (120 lines, read in full) | K59 to K64; O27 |
| X18 | `export:.openspec-kit/lib/agent-action-runtime/action.mjs#containedFile` | Path guard for action sources | K59 |
| X19 | `export:.openspec-kit/lib/agent-action-runtime/action.mjs#loadAction` | Loads and checks the family | K60, K61; O27 |
| X20 | `export:.openspec-kit/lib/agent-action-runtime/action.mjs#actionSourceIdentity` | Hash of the action sources | K62; O6, O27 |
| X21 | `export:.openspec-kit/lib/agent-action-runtime/action.mjs#serveAction` | Serves one confirmation and builds its record | K63 |
| X22 | `export:.openspec-kit/lib/agent-action-runtime/action.mjs#telemetryProjection` | Telemetry view of a record | K64 |
| X23 | `file:.openspec-kit/lib/agent-action-runtime/confirmation.mjs` | Custom entry names and the delivery-receipt check (31 lines, read in full) | K65; O26 |
| X24 | `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_MESSAGE` | The custom message type `osgk.cgf` | K65 (the extension's delivery message, see Pass 1) |
| X25 | `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_DELIVERY` | The custom entry type `osgk.cgf-delivery` | K65 |
| X26 | `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#CGF_FAILURE` | The custom entry type `osgk.cgf-failed` | K65 (named with it; the extension writes it, see Pass 1) |
| X27 | `export:.openspec-kit/lib/agent-action-runtime/confirmation.mjs#nativeDeliveries` | Valid delivery ids on a branch | K65; O26 |
| X28 | `file:.openspec-kit/lib/agent-action-runtime/contracts.mjs` | Schema subset, frame, state, result and invocation validators (172 lines, read in full) | K66 to K69 |
| X29 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validatePublicSchemaValue` | Validates a value against an admitted schema | K67 |
| X30 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateFrame` | Validates a frame | K67 |
| X31 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#schemas` | The four schema identifiers (`osgk-governed-frame/v5`, `osgk-working-state/v1`, `osgk-action-invocation/v1`, `osgk-working-confirmation-result/v2`) | K67 (the names it validates) |
| X32 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingState` | Validates a state | K67 |
| X33 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingStateInput` | Validates a submission and wraps it as state | K67 |
| X34 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateWorkingResult` | Validates a confirmation result | K68 |
| X35 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateActionInvocation` | Validates an invocation record | K69 |
| X36 | `export:.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateSchemaDefinition` | Admits a schema | K66 |
| X37 | `file:.openspec-kit/lib/agent-action-runtime/facts.mjs` | The fact registry, collectors and observation context (269 lines, read in full) | K70 to K75; O9 to O18 |
| X38 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry` | The 16 registered facts | K70; O9 to O24 |
| X39 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#supplierImplementations` | Supplier names to implementing functions | K70 |
| X40 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#validateFactDefinition` | Checks a catalogue entry against the registry | K70 |
| X41 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#validateFactValue` | Checks a value | K71 |
| X42 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factValueIsFresh` | Freshness test | K75 |
| X43 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#collectRegisteredFacts` | Builds observations | K71 |
| X44 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts` | Collects named facts | K72; O9 to O16 |
| X45 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts` | Collects `baseSelection` | K73 |
| X46 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observationValue` | Returns one observation's value | none: a lookup with no rule or reading; `command.mjs` uses it |
| X47 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#observeTargetFacts` | Collects the OpenSpec facts for a change | O19 to O24 (no kit caller) |
| X48 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#factExecutionTrace` | Names the registry handlers for a fact | K70 (used by `bin/generate-agent-action-catalog.mjs`) |
| X49 | `export:.openspec-kit/lib/agent-action-runtime/facts.mjs#createObservationContext` | Per-call fact cache with recheck | K74; O7 |
| X50 | `file:.openspec-kit/lib/agent-action-runtime/governance-family.mjs` | Renders action bodies, the family catalogue and the within-turn reminder (55 lines, read in full) | K76 to K78 |
| X51 | `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderAction` | Renders an action body | K76 |
| X52 | `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#familyCatalog` | The `actions catalog` result | K77 |
| X53 | `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#withinTurnReminderSource` | Path of the reminder procedure | K78 |
| X54 | `export:.openspec-kit/lib/agent-action-runtime/governance-family.mjs#renderWithinTurnReminder` | Renders the reminder | K78 |
| X55 | `file:.openspec-kit/lib/agent-action-runtime/interfaces.mjs` | Confirmation transport, action registry, dispatcher, argument parser and CLI writers (178 lines, read in full) | K79 to K87 |
| X56 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#beginConfirmationAttempt` | Opens the transport attempt | K79 |
| X57 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#finiteRegistry` | Builds a registry with unique ids | K81 |
| X58 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#frameActionContract` | The one action contract | K81 |
| X59 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#actionRegistry` | Registry of that contract | K81, K83 |
| X60 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#TARGET_REFUSALS` | The five target refusal codes | K82; K39 |
| X61 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#establishmentInputError` | Shapes a parser refusal | K84 |
| X62 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#dispatchAction` | Dispatches `./osgk <action>` | K83 |
| X63 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#readStructuredInput` | Reads JSON input | K85 |
| X64 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#renderAgentCliResult` | Picks the text to print | K86 |
| X65 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeAgentCliSuccess` | Writes a result or transport | K86 |
| X66 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeCliSuccess` | Writes JSON or delegates | K86 |
| X67 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeCliFailure` | Writes a failure | K86 |
| X68 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#writeActionCliFailure` | Writes an action failure or refusal transport | K86 |
| X69 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#verifiedInputRejection` | Checks a refusal transport | K87; K38 |
| X70 | `export:.openspec-kit/lib/agent-action-runtime/interfaces.mjs#frameInputFromArgs` | Parses `establish` flags | K84 |
| X71 | `file:.openspec-kit/lib/agent-action-runtime/paths.mjs` | Absolute-identity test (5 lines, read in full) | K88 |
| X72 | `export:.openspec-kit/lib/agent-action-runtime/paths.mjs#ABSOLUTE_PATH_PATTERN` | The pattern | K88 |
| X73 | `export:.openspec-kit/lib/agent-action-runtime/paths.mjs#isAbsoluteIdentity` | The test | K88 |
| X74 | `file:.openspec-kit/lib/agent-action-runtime/records.mjs` | Governed record write and commit check (34 lines, read in full) | K89, K90; O29 |
| X75 | `export:.openspec-kit/lib/agent-action-runtime/records.mjs#writeGovernedRecord` | Writes a record safely | K89 |
| X76 | `export:.openspec-kit/lib/agent-action-runtime/records.mjs#verifyCommittedGovernedRecord` | Compares HEAD with expected | K90; O29 |
| X77 | `file:.openspec-kit/lib/agent-action-runtime/render.mjs` | Header, footer, heading nesting and delivery layout (74 lines, read in full) | K91 to K94 |
| X78 | `export:.openspec-kit/lib/agent-action-runtime/render.mjs#formatFrame` | Frame lines | K91 |
| X79 | `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderConfirmationHeader` | State header | K91 |
| X80 | `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderControlReturnFooter` | Control-return footer | K92 |
| X81 | `export:.openspec-kit/lib/agent-action-runtime/render.mjs#nestInstructionHeadings` | Heading nesting | K93 |
| X82 | `export:.openspec-kit/lib/agent-action-runtime/render.mjs#renderActionDelivery` | Delivery layout | K94 |
| X83 | `file:.openspec-kit/lib/agent-action-runtime/routes.mjs` | Entry-route resolution (28 lines, read in full) | K95; O28 |
| X84 | `export:.openspec-kit/lib/agent-action-runtime/routes.mjs#resolveRoute` | Resolves an entry to a skill | K95; O28 |
| X85 | `file:.openspec-kit/lib/agent-action-runtime/safe-files.mjs` | Safe directory and file helpers (109 lines, read in full) | K96 |
| X86 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateFile` | Checks a private file | K96 |
| X87 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateDirectory` | Creates or checks a private directory | K96 |
| X88 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#privateDirectoryIfPresent` | Checks a private directory if present | K96 |
| X89 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#projectDirectory` | Creates or checks a project directory | K96 |
| X90 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#containedPrivatePath` | Qualifies a new contained path | K96 |
| X91 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#existingContainedPrivatePath` | Qualifies an existing contained path | K96 |
| X92 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#projectFile` | Checks a project file | K96 |
| X93 | `export:.openspec-kit/lib/agent-action-runtime/safe-files.mjs#atomicPrivateWrite` | Atomic private write | K96 |
| X94 | `file:.openspec-kit/lib/agent-action-runtime/session.mjs` | Native context check (43 lines, read in full) | K97; O25 |
| X95 | `export:.openspec-kit/lib/agent-action-runtime/session.mjs#CONTEXT_LIMIT` | 64 KiB | K97, K110 |
| X96 | `export:.openspec-kit/lib/agent-action-runtime/session.mjs#nativeContext` | Reads and checks the envelope | K97; O25 |
| X97 | `export:.openspec-kit/lib/agent-action-runtime/session.mjs#MINIMUM_PI_VERSION` | Re-export from `lib/pi-version.mjs` | K97 (the version check it applies; the value's row is in `lib/pi-version.mjs`'s K row) |
| X98 | `file:.openspec-kit/lib/agent-action-runtime/targets.mjs` | Target discovery, qualification and placement (269 lines, read in full) | K98 to K105; O12, O17, O18 |
| X99 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#SLUG` | The identity pattern `^[a-z0-9][a-z0-9-]*$` | K99, K102 to K104; K53 |
| X100 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#targetKindForEntry` | Entry to kind | K98 |
| X101 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#branchTarget` | Current branch's change | K99; O12 |
| X102 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#targetCatalog` | The catalogue | K100, K101; O18 |
| X103 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#selectedTargetEvidence` | One target's evidence | K100, K102; O17 |
| X104 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#qualifySelectedTarget` | Qualifies against evidence | K103 |
| X105 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#qualifyTarget` | Qualifies against the catalogue | K104 |
| X106 | `export:.openspec-kit/lib/agent-action-runtime/targets.mjs#classifyPlacement` | Placement status | K105 |
| X107 | `file:.openspec-kit/lib/agent-action-runtime/template.mjs` | Template, fact and section rendering (152 lines, read in full) | K106 to K109; O27 |
| X108 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#resolveInstructionTemplate` | Fills anchors | K106 |
| X109 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#fenced` | JSON in a safe fence | K107 |
| X110 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#factPresenters` | Fact presenters | K107; K60 (presenter names checked) |
| X111 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#observationText` | One fact's text | K107 |
| X112 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#renderFacts` | The facts section | K107 |
| X113 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#renderRules` | Rule rendering | K108 |
| X114 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#readInstructionSource` | Reads a kit source | K109; O27 |
| X115 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#instructionPresent` | Presence test | K109 |
| X116 | `export:.openspec-kit/lib/agent-action-runtime/template.mjs#instructionSection` | Extracts a section | K109 |
| X117 | `file:.openspec-kit/lib/agent-action-runtime/working-session.mjs` | History projection (72 lines, read in full) | K110, K111; O26 |
| X118 | `export:.openspec-kit/lib/agent-action-runtime/working-session.mjs#projectHistory` | Prior determination from history | K110; O26 |
| X119 | `export:.openspec-kit/lib/agent-action-runtime/working-session.mjs#relevantNativeEntries` | Entries kept for projection | K111; O26 |
| X120 | `file:.openspec-kit/lib/agent-action-runtime/yaml.mjs` | Readable YAML parse and render (81 lines, read in full) | K112 |
| X121 | `export:.openspec-kit/lib/agent-action-runtime/yaml.mjs#parseReadableYaml` | Parses | K112 |
| X122 | `export:.openspec-kit/lib/agent-action-runtime/yaml.mjs#renderReadableYaml` | Renders a map as quoted readable YAML | none: no rule; used by `lib/session-handoff/profiles.mjs` |
| X123 | `file:.openspec-kit/lib/governance-qualification/suppliers.mjs` | OpenSpec fact suppliers (33 lines, read in full) | K113; O19 to O24, O30 |
| X124 | `export:.openspec-kit/lib/governance-qualification/suppliers.mjs#invokeJson` | Runs one supplier | K113; O30 |
| X125 | `export:.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction` | Runs the selected suppliers | K113; O19 to O24 |

## Pass 2, continued: the other `lib/` files

| Row | Unit | Does | Rows |
|---|---|---|---|
| X126 | `file:.openspec-kit/lib/line-endings.mjs` | Line-ending helpers used when the kit reads text | K114 |
| X127 | `export:.openspec-kit/lib/line-endings.mjs#toLf` | Turns CRLF and CR into LF | K114 |
| X128 | `export:.openspec-kit/lib/line-endings.mjs#splitLines` | Splits text into lines after `toLf` | K114 |
| X129 | `export:.openspec-kit/lib/line-endings.mjs#stripFinalNewline` | Removes one final line ending | K114 |
| X130 | `export:.openspec-kit/lib/line-endings.mjs#lineEndingKind` | Names the text's line endings: LF, CRLF, mixed or none | K114 |
| X131 | `file:.openspec-kit/lib/local-residue.mjs` | Decides whether a local branch or worktree left after integration may be removed; no kit code imports the file | K115 |
| X132 | `export:.openspec-kit/lib/local-residue.mjs#proveTerminalIntegration` | Says whether a tip is integrated, by containment in the base or by an exactly matching merged pull request | K115 |
| X133 | `export:.openspec-kit/lib/local-residue.mjs#assessLocalResidue` | Requires eight true facts, terminal integration and a known producer, else returns "retain" with the reason | K115 |
| X134 | `export:.openspec-kit/lib/local-residue.mjs#recheckLocalResidue` | Re-assesses with fresh facts and retains if they changed before removal | K115 |
| X135 | `file:.openspec-kit/lib/pi-version.mjs` | Holds the lowest Pi version the kit supports | K116 |
| X136 | `export:.openspec-kit/lib/pi-version.mjs#MINIMUM_PI_VERSION` | The lowest supported Pi version string | K116 |
| X137 | `export:.openspec-kit/lib/pi-version.mjs#isSupportedPiVersion` | Compares a Pi version with the lowest supported one | K116 |
| X138 | `file:.openspec-kit/lib/pi-trust.mjs` | Reads Pi's saved project trust | K117, O31 |
| X139 | `export:.openspec-kit/lib/pi-trust.mjs#piTrustCoverage` | Returns whether Pi's saved trust covers a folder, and from which saved entry | K117, O31 |
| X140 | `file:.openspec-kit/lib/pi-bundled-source.mjs` | Checks that the Pi extension loads from the kit's own bundled source | K118, O32 |
| X141 | `export:.openspec-kit/lib/pi-bundled-source.mjs#BUNDLED_ENTRY` | The path `.pi/extensions/osgk.ts` | K118 |
| X142 | `export:.openspec-kit/lib/pi-bundled-source.mjs#BUNDLED_SOURCE` | The path of `index.ts` | K118 |
| X143 | `export:.openspec-kit/lib/pi-bundled-source.mjs#inspectBundledSource` | Checks the bundled entry text, then the install state or, without one, the canonical source checkout; throws a named error otherwise | K118, O32 |
| X144 | `export:.openspec-kit/lib/pi-bundled-source.mjs#default` | Not an export of the module: the text `export { default }` sits inside the string `ENTRY_TEXT` at pi-bundled-source.mjs:10, the exact text the bundled entry must hold | none: not an export of the module, so no behaviour or reading belongs to it |
| X145 | `file:.openspec-kit/lib/openspec-runtime/bash-init.sh` | Defines a shell function `openspec` that runs the kit's pinned OpenSpec, and refuses when the runtime files are missing or a shadow cannot be removed | K119 |
| X146 | `file:.openspec-kit/lib/openspec-runtime/index.mjs` | Finds and checks the pinned OpenSpec runtime in the private user store | K120, K121, K122, K123, K124, O33, O34 |
| X147 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#SHARED_CONTRACT` | The contract revision `openspec-shared-v1` | K121 |
| X148 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#digest` | SHA-256 of bytes, as hex | K121 |
| X149 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#refuse` | Throws an error carrying a runtime refusal code | K120 |
| X150 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#readJson` | Reads JSON or refuses `runtime_metadata_unavailable` | K120 |
| X151 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#projectRoot` | Returns the real Git top level, or refuses `runtime_project_unqualified` | K120, O33 |
| X152 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#storeRoot` | Returns `<user data>/osgk/rt` for the platform | K122 |
| X153 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#privateStore` | Checks the store is a directory owned by and private to the user | K122 |
| X154 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#runtimeMetadata` | Reads and checks the compatibility contract, runtime descriptor, manifest and lock; returns null for the legacy contract | K121, O34 |
| X155 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#qualifyGeneration` | Checks one prepared generation's files, package and receipt against the metadata | K123 |
| X156 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#preparedRuntime` | Finds the generation in the private store and qualifies it | K123 |
| X157 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#resolveRuntime` | Resolves the project root and returns its prepared runtime, or null for the legacy contract | K123 |
| X158 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#runRuntime` | Runs the pinned OpenSpec synchronously with telemetry off | K124 |
| X159 | `export:.openspec-kit/lib/openspec-runtime/index.mjs#spawnRuntime` | Starts the pinned OpenSpec asynchronously with telemetry off; no kit caller | K124 |
| X160 | `file:.openspec-kit/lib/openspec-runtime/prepare.mjs` | Prepares one runtime generation in the private store | K125 |
| X161 | `export:.openspec-kit/lib/openspec-runtime/prepare.mjs#prepareRuntime` | With approval only, installs the exact package set into a new generation, qualifies it and writes its receipt | K125 |
| X162 | `file:.openspec-kit/lib/openspec-runtime/windows-store.mjs` | Windows check and set-up of the private store's access list | K122 |
| X163 | `export:.openspec-kit/lib/openspec-runtime/windows-store.mjs#windowsStore` | Runs a fixed PowerShell script that checks, or with `initialize` sets, owner-only access on the store | K122 |
| X164 | `file:.openspec-kit/lib/target-creation-check.mjs` | Checks GitHub for an existing target of the same kind and name before one is created | K126, K127, O35 |
| X165 | `export:.openspec-kit/lib/target-creation-check.mjs#createCreationApiReader` | Returns a GitHub reader through `gh api` that maps failures to fixed problem codes | K126, O35 |
| X166 | `export:.openspec-kit/lib/target-creation-check.mjs#inspectTargetCreation` | Scans every branch and open pull request head for the target folder and returns a status with evidence | K126, O35 |
| X167 | `export:.openspec-kit/lib/target-creation-check.mjs#renderCreationCheck` | Prints the result as text lines | K127 |
| X168 | `file:.openspec-kit/lib/branch-cleanup.mjs` | Lists, and with approval deletes, local branches already integrated into the default branch | K128, K129, K130, K131, K132, O36 |
| X169 | `export:.openspec-kit/lib/branch-cleanup.mjs#CLEANUP_SCHEMA` | The result schema name | K129 |
| X170 | `export:.openspec-kit/lib/branch-cleanup.mjs#CLEANUP_HELP` | The help text | K128 |
| X171 | `export:.openspec-kit/lib/branch-cleanup.mjs#validateEligiblePrefix` | Checks an extra branch prefix | K128 |
| X172 | `export:.openspec-kit/lib/branch-cleanup.mjs#eligibleBranch` | Says whether a branch name may be cleaned up | K128 |
| X173 | `export:.openspec-kit/lib/branch-cleanup.mjs#parseCleanupArgs` | Parses the command options | K128 |
| X174 | `export:.openspec-kit/lib/branch-cleanup.mjs#cleanupResult` | Builds an empty or refused result | K129 |
| X175 | `export:.openspec-kit/lib/branch-cleanup.mjs#cleanupBranches` | Qualifies each eligible branch and deletes or retains it, with reasons | K129, K130, K131, K132, O36 |
| X176 | `file:.openspec-kit/lib/github-repository-policy.mjs` | Reads a GitHub repository's settings that decide how work may reach the default branch | K133, K134, O37 |
| X177 | `export:.openspec-kit/lib/github-repository-policy.mjs#POLICY_SCHEMA` | The report schema name | K133 |
| X178 | `export:.openspec-kit/lib/github-repository-policy.mjs#inspectGitHubRepositoryPolicy` | Returns a route (`direct-eligible` or another) with problems from the repository, rules and protection | K133, O37 |
| X179 | `export:.openspec-kit/lib/github-repository-policy.mjs#createGhApiReader` | Returns a reader through `gh api` | K133, O37 |
| X180 | `export:.openspec-kit/lib/github-repository-policy.mjs#assessPreMergeHeadCleanup` | Returns `stop` or `merge-eligible` from the automatic-deletion setting and whether recovery state is needed; no kit caller | K134 |
| X181 | `export:.openspec-kit/lib/github-repository-policy.mjs#decidePostMergeHeadCleanup` | Returns `record-absent`, `retain` or `delete` from the ref state, clean-up authority and eligibility; no kit caller | K134 |
| X182 | `file:.openspec-kit/lib/integrate.mjs` | Integrates a topic branch into the default branch with a guarded push | K135, K136, K137, K138, K139, O38 |
| X183 | `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_SCHEMA` | The result schema name | K136 |
| X184 | `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_HELP` | The help text of `integrate` | K136 |
| X185 | `export:.openspec-kit/lib/integrate.mjs#INTEGRATE_PATHS_HELP` | The help text of `integrate-paths` | K135 |
| X186 | `export:.openspec-kit/lib/integrate.mjs#integrationPaths` | Lists the paths a topic changes, for `integrate-paths` | K135 |
| X187 | `export:.openspec-kit/lib/integrate.mjs#parseIntegrationArgs` | Parses the command options | K136 |
| X188 | `export:.openspec-kit/lib/integrate.mjs#integrationResult` | Builds an empty or refused result | K136 |
| X189 | `export:.openspec-kit/lib/integrate.mjs#git` | Runs Git and throws unless allowed to fail | K137 |
| X190 | `export:.openspec-kit/lib/integrate.mjs#remoteTip` | Reads one remote ref's tip | K137, O38 |
| X191 | `export:.openspec-kit/lib/integrate.mjs#resolveIntegrationTopology` | Finds the single remote and its default branch | K137, O38 |
| X192 | `export:.openspec-kit/lib/integrate.mjs#fetchDefault` | Fetches the default branch and checks it did not move | K137, O38 |
| X193 | `export:.openspec-kit/lib/integrate.mjs#guardedPush` | Pushes with a lease on the old tip | K139 |
| X194 | `export:.openspec-kit/lib/integrate.mjs#checkedTopicPaths` | Checks the topic's changed paths against the stated scope | K135, O38 |
| X195 | `export:.openspec-kit/lib/integrate.mjs#integrate` | Runs the whole integration | K138 |
| X196 | `file:.openspec-kit/lib/integration-check.mjs` | Runs the project's declared integration check and records the result | K140, K141, K142, K143, O39 |
| X197 | `export:.openspec-kit/lib/integration-check.mjs#DECLARATION_PATH` | The declaration file's path | K140 |
| X198 | `export:.openspec-kit/lib/integration-check.mjs#DEFAULT_TIMEOUT_SECONDS` | The default time limit | K140 |
| X199 | `export:.openspec-kit/lib/integration-check.mjs#MAXIMUM_TIMEOUT_SECONDS` | The largest time limit | K140 |
| X200 | `export:.openspec-kit/lib/integration-check.mjs#OUTPUT_TAIL_LINES` | Lines of output kept | K141 |
| X201 | `export:.openspec-kit/lib/integration-check.mjs#OUTPUT_TAIL_CHARACTERS` | Characters of output kept | K141 |
| X202 | `export:.openspec-kit/lib/integration-check.mjs#exitCodeForStatus` | Maps a check status to an exit code | K141 |
| X203 | `export:.openspec-kit/lib/integration-check.mjs#parseDeclaration` | Parses and checks the declaration | K140 |
| X204 | `export:.openspec-kit/lib/integration-check.mjs#cleanOutputTail` | Trims and cleans the kept output | K141 |
| X205 | `export:.openspec-kit/lib/integration-check.mjs#digestDeclaration` | SHA-256 of the declaration bytes | K140 |
| X206 | `export:.openspec-kit/lib/integration-check.mjs#decideReuse` | Decides whether a practice-archive result may stand for a merge | K142, O39 |
| X207 | `export:.openspec-kit/lib/integration-check.mjs#runCheck` | Runs the declared command in place or in a temporary worktree and records the outcome | K141, O39 |
| X208 | `export:.openspec-kit/lib/integration-check.mjs#matchesCheckpoint` | Compares a recorded tree with a checkpoint's tree; no kit caller | K143, O39 |
| X209 | `file:.openspec-kit/lib/governed-workspace.mjs` | Git and Paseo helpers for placing governed work in a worktree | K144, K145, K146, K147, K148, K149, K150, O40, O41 |
| X210 | `export:.openspec-kit/lib/governed-workspace.mjs#resolvePaseoLauncher` | Finds the Paseo command from `PASEO_CLI` or the path | K144 |
| X211 | `export:.openspec-kit/lib/governed-workspace.mjs#parseWorkspaceInventory` | Parses Paseo's workspace list | K145 |
| X212 | `export:.openspec-kit/lib/governed-workspace.mjs#inspectGitCheckout` | Reads one checkout's Git state | K146, O40 |
| X213 | `export:.openspec-kit/lib/governed-workspace.mjs#inspectRegisteredWorktrees` | Lists registered worktrees | K146, O40 |
| X214 | `export:.openspec-kit/lib/governed-workspace.mjs#validateBranchPrefix` | Checks a branch prefix | K147 |
| X215 | `export:.openspec-kit/lib/governed-workspace.mjs#prepareCanonicalBranch` | Checks, and with `apply` creates, a change branch at a checkpoint | K147 |
| X216 | `export:.openspec-kit/lib/governed-workspace.mjs#inspectPaseoCreationState` | Reads what creating a change workspace would start from | K147, O40 |
| X217 | `export:.openspec-kit/lib/governed-workspace.mjs#inspectPaseoComparison` | Reads Paseo's worktree metadata | K148, O41 |
| X218 | `export:.openspec-kit/lib/governed-workspace.mjs#evaluateGitPlacement` | Judges whether a checkout is the right worktree for a branch and checkpoint | K146, O40 |
| X219 | `export:.openspec-kit/lib/governed-workspace.mjs#workspaceCreateArgs` | Builds `paseo workspace create --json … --isolation worktree` arguments for the `branch-off` or `checkout-branch` route | K149 |
| X220 | `export:.openspec-kit/lib/governed-workspace.mjs#renderManualCommand` | Renders a Paseo command for the owner to run | K144 |
| X221 | `export:.openspec-kit/lib/governed-workspace.mjs#reconcileProvisioning` | Matches a requested workspace with Paseo's and Git's listings | K149 |
| X222 | `export:.openspec-kit/lib/governed-workspace.mjs#provisionWorkspace` | Creates a workspace and polls until it appears or time runs out | K149 |
| X223 | `export:.openspec-kit/lib/governed-workspace.mjs#classifyPrimaryWorkspaces` | Picks which Paseo workspace on the primary checkout to keep and which to archive; no kit caller | K150 |
| X224 | `export:.openspec-kit/lib/governed-workspace.mjs#parseProjectInventory` | Parses Paseo's project list | K145, K150 |
| X225 | `export:.openspec-kit/lib/governed-workspace.mjs#resolveProjectWorkspace` | Finds the Paseo project and workspace of a worktree | K150 |
| X226 | `export:.openspec-kit/lib/governed-workspace.mjs#resolveOrCreateProject` | Finds, or with `apply` creates, the Paseo project of a repository | K150 |
| X227 | `file:.openspec-kit/lib/session-handoff/admission.mjs` | Memory admission for starting sessions | K153, K154, O42 |
| X228 | `export:.openspec-kit/lib/session-handoff/admission.mjs#CONFIG_PATH` | The path of `session-admission.yaml` | K153 |
| X229 | `export:.openspec-kit/lib/session-handoff/admission.mjs#reportsAdmission` | Says whether a result should carry the admission report: when admission was skipped or pressure was unavailable | K154 |
| X230 | `export:.openspec-kit/lib/session-handoff/admission.mjs#checkAdmission` | Decides how many sessions fit in available memory and pressure | K153, K154, O42 |
| X231 | `file:.openspec-kit/lib/session-handoff/index.mjs` | Entry of the session-handoff helper | K151, K152 |
| X232 | `export:.openspec-kit/lib/session-handoff/index.mjs#handoffResult` | Builds a result with status, reason and fields | K151 |
| X233 | `export:.openspec-kit/lib/session-handoff/index.mjs#sessionHandoff` | Routes an operation to start, review, close, mark or return | K152 |
| X234 | `file:.openspec-kit/lib/session-handoff/launch.mjs` | Launches one Paseo session and checks it started as asked | K156, K157, K158, O44, O45 |
| X235 | `export:.openspec-kit/lib/session-handoff/launch.mjs#TITLE_LIMIT` | The title length limit | K157 |
| X236 | `export:.openspec-kit/lib/session-handoff/launch.mjs#HOLD` | The first message of a launched session: take no action, reply only `ready` | K158 |
| X237 | `export:.openspec-kit/lib/session-handoff/launch.mjs#validatePair` | Checks a provider and model pair against Paseo | K156, O44 |
| X238 | `export:.openspec-kit/lib/session-handoff/launch.mjs#KINDS` | The session kinds and their title words | K157 |
| X239 | `export:.openspec-kit/lib/session-handoff/launch.mjs#kindForEntry` | Maps a workflow entry to a session kind | K157 |
| X240 | `export:.openspec-kit/lib/session-handoff/launch.mjs#buildTitle` | Builds a numbered session title | K157 |
| X241 | `export:.openspec-kit/lib/session-handoff/launch.mjs#identityMatches` | Compares an inspected session with what was asked | K158 |
| X242 | `export:.openspec-kit/lib/session-handoff/launch.mjs#isTitleRejection` | Recognises a title refusal | K158 |
| X243 | `export:.openspec-kit/lib/session-handoff/launch.mjs#launchSession` | Runs `paseo run` and checks the result | K158, O45 |
| X244 | `file:.openspec-kit/lib/session-handoff/paseo.mjs` | Lifecycle starts, planner returns and session closing through Paseo | K163, K164, K165, K166, K167, K168, K169, K170, K171, K172, K173, K174, K175, K176, K177, K178, K179, K180, O48, O49, O50, O51, O52, O53 |
| X245 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#workLabels` | Builds the labels of a work identity | K163 |
| X246 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#workPlannerLabel` | The work planner label | K163, K175 |
| X247 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#readSourceSession` | Reads the calling session's identity | K164, O48 |
| X248 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeLifecyclePacket` | Builds a lifecycle handoff packet | K165 |
| X249 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeNonChangePacket` | Builds a roadmap or improvement packet | K165 |
| X250 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#defaultBranchOf` | Finds the default branch | K166, O49 |
| X251 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#defaultGitCommonDir` | Reads the Git common directory | K167, O50 |
| X252 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#sameRepository` | Says whether two folders share a repository | K167, O50 |
| X253 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#findLabelledAgents` | Lists agents with given labels | K163, O51 |
| X254 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#findWorkPlanners` | Lists planners of a work identity | K163, O51 |
| X255 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#findRoleAgents` | Lists agents of a change role | K163, K169, O51 |
| X256 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#deliverToPlanner` | Sends a packet to the change planner | K168 |
| X257 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeWorkPacket` | Builds a work-identity packet | K165 |
| X258 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#startProblems` | Checks start inputs | K170 |
| X259 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#startLifecycle` | Starts the next lifecycle session | K169, K171, K172, K173, K174, K175, K176, O52 |
| X260 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#closeSource` | Closes the calling session after a handoff | K177, K178, O53 |
| X261 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#markPlanner` | Labels the calling session as planner | K177, K179 |
| X262 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#composeWorkReturnPacket` | Builds a return packet for a work planner | K165 |
| X263 | `export:.openspec-kit/lib/session-handoff/paseo.mjs#returnToWorkPlanner` | Sends a return to the work planner | K177, K180 |
| X264 | `file:.openspec-kit/lib/session-handoff/profiles.mjs` | Model-role profiles for sessions | K159, K160, K161, K162, O46, O47 |
| X265 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#hostProfilePath` | The host profile path | K159, O46 |
| X266 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#loadProfiles` | Loads and merges the profile layers | K159, O46 |
| X267 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#seedHostProfile` | Writes the host profile from the kit defaults when none exists; skipped on Windows | K160, O47 |
| X268 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#selectPair` | Picks a provider and model for a role | K161 |
| X269 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#rolePair` | Returns a role's pair and source | K162 |
| X270 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#reviewWorkflow` | Maps a review entry to its workflow | K162 |
| X271 | `export:.openspec-kit/lib/session-handoff/profiles.mjs#inspectProfiles` | Reports the profiles for `profile` | K162 |
| X272 | `file:.openspec-kit/lib/session-handoff/review.mjs` | Isolated Stage 1 review sessions | K181, K182, K183, K184, K185, K186, K187, K188, O52, O54, O55, O56, O57, O58 |
| X273 | `export:.openspec-kit/lib/session-handoff/review.mjs#REVIEWER_FLAGS` | The reviewer's Pi flags | K181 |
| X274 | `export:.openspec-kit/lib/session-handoff/review.mjs#REVIEW_LABEL` | The review label | K181 |
| X275 | `export:.openspec-kit/lib/session-handoff/review.mjs#WAIT_SECONDS` | Wait per poll | K185 |
| X276 | `export:.openspec-kit/lib/session-handoff/review.mjs#POLL_INTERVAL_SECONDS` | Poll interval | K185 |
| X277 | `export:.openspec-kit/lib/session-handoff/review.mjs#STALL_SECONDS` | Log stall limit | K185 |
| X278 | `export:.openspec-kit/lib/session-handoff/review.mjs#OVERALL_SECONDS` | Overall review limit | K185 |
| X279 | `export:.openspec-kit/lib/session-handoff/review.mjs#FINISH_RESERVE_SECONDS` | Time kept back to finish | K185 |
| X280 | `export:.openspec-kit/lib/session-handoff/review.mjs#checkReviewerProfile` | Checks the reviewer provider in Paseo's configuration | K181, O54 |
| X281 | `export:.openspec-kit/lib/session-handoff/review.mjs#readStage1Contract` | Reads the Stage 1 section of the review standard | K182, O55 |
| X282 | `export:.openspec-kit/lib/session-handoff/review.mjs#reviewIdentity` | Builds the review identity | K182 |
| X283 | `export:.openspec-kit/lib/session-handoff/review.mjs#writeReviewDiff` | Writes the delivery diff for the reviewer | K182, O56 |
| X284 | `export:.openspec-kit/lib/session-handoff/review.mjs#reviewIntake` | Builds the intake text | K186 |
| X285 | `export:.openspec-kit/lib/session-handoff/review.mjs#composeReviewPacket` | Builds the review packet | K182 |
| X286 | `export:.openspec-kit/lib/session-handoff/review.mjs#validateReviewResult` | Checks the reviewer's output | K186 |
| X287 | `export:.openspec-kit/lib/session-handoff/review.mjs#coverageRefusal` | Refuses coverage values the helper does not accept | K183 |
| X288 | `export:.openspec-kit/lib/session-handoff/review.mjs#awaitReview` | Waits for the reviewer and collects its text | K185, O57 |
| X289 | `export:.openspec-kit/lib/session-handoff/review.mjs#reviewStateRoot` | The folder of saved review state | K187, O58 |
| X290 | `export:.openspec-kit/lib/session-handoff/review.mjs#startReview` | Starts a review session | K183, K184, K185, O52 |
| X291 | `export:.openspec-kit/lib/session-handoff/review.mjs#pollReview` | Continues waiting for a started review | K188, O58 |
| X292 | `file:.openspec-kit/lib/session-handoff/snapshot.mjs` | Snapshots of a reviewed worktree | K155, O43 |
| X293 | `export:.openspec-kit/lib/session-handoff/snapshot.mjs#RESIDUE_ALLOWLIST` | Paths a review may leave behind: `.pi/git/` | K155 |
| X294 | `export:.openspec-kit/lib/session-handoff/snapshot.mjs#snapshotRepository` | Takes a snapshot | K155, O43 |
| X295 | `export:.openspec-kit/lib/session-handoff/snapshot.mjs#compareSnapshots` | Lists differences between two snapshots | K155 |

## Pass 3: `bin/`, `osgk`, `osgk.cmd`

`file:.pi/extensions/osgk.ts` is X8.

| Row | Unit | Does | Rows |
|---|---|---|---|
| X296 | `file:.openspec-kit/bin/osgk.mjs` | Dispatches `./osgk <subcommand>` to the kit's command modules, and anything else to the updater | K190 |
| X297 | `file:.openspec-kit/bin/agent-action-tools.mjs` | Runs `./osgk actions …` and `./osgk presentation …` | K197, K198 |
| X298 | `export:.openspec-kit/bin/agent-action-tools.mjs#runTools` | Parses the tool arguments, runs the catalog, render or presentation operation and prints the result | K197, K198 |
| X299 | `file:.openspec-kit/bin/branch-cleanup.mjs` | Runs `./osgk branch-cleanup` | K191 |
| X300 | `export:.openspec-kit/bin/branch-cleanup.mjs#runCleanupCli` | Parses the cleanup arguments, runs the cleanup and prints its JSON report | K191 |
| X301 | `file:.openspec-kit/bin/generate-agent-action-catalog.mjs` | Generates, or with `--check` compares, the managed AGENTS block and the action catalog pages | K237, K238, K239, K240, K241, O77 |
| X302 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#render` | Renders the facts catalog Markdown | K237 |
| X303 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderEffects` | Renders the effects catalog Markdown | K237 |
| X304 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#deliveredFactAudit` | Lists the facts one invocation requested and delivered, with sizes | K238 |
| X305 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderReview` | Renders the HTML review page of the governance action | K239 |
| X306 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#rebaseInstructionLinks` | Rewrites relative links in procedure text for a page in another folder | K240 |
| X307 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#renderMarkdownProjections` | Renders the Markdown review pages of the action family | K240 |
| X308 | `export:.openspec-kit/bin/generate-agent-action-catalog.mjs#managedEntryOutputs` | Returns `AGENTS.md` with its managed block replaced by the template's block | K241 |
| X309 | `file:.openspec-kit/bin/github-repository-policy.mjs` | Prints the GitHub policy report for one repository and branch | K236 |
| X310 | `file:.openspec-kit/bin/governance-confirm-frame.mjs` | Runs `./osgk governance.confirm-frame` | K199 |
| X311 | `export:.openspec-kit/bin/governance-confirm-frame.mjs#run` | Passes the arguments to the governance command and sets the exit code | K199 |
| X312 | `file:.openspec-kit/bin/integrate.mjs` | Runs `./osgk integrate-paths` and `./osgk integrate` | K192, K193 |
| X313 | `export:.openspec-kit/bin/integrate.mjs#runIntegrationPathsCli` | Prints the paths an integration would check | K192 |
| X314 | `export:.openspec-kit/bin/integrate.mjs#runIntegrationCli` | Parses the integration arguments, runs the integration and prints its JSON result | K193 |
| X315 | `file:.openspec-kit/bin/integration-check.mjs` | Runs `./osgk integration-check` | K194 |
| X316 | `export:.openspec-kit/bin/integration-check.mjs#INTEGRATION_CHECK_USAGE` | The usage text of the command | K194 |
| X317 | `export:.openspec-kit/bin/integration-check.mjs#parseRunArgs` | Parses and checks the command's arguments | K194 |
| X318 | `export:.openspec-kit/bin/integration-check.mjs#runIntegrationCheckCli` | Runs the project's declared integration check and prints the result | K194 |
| X319 | `file:.openspec-kit/bin/openspec-archive-rehearsal.mjs` | Rehearses archiving a change and merging it with a target, in temporary space | K242, K243, K244, K245, K246, K247, O74, O75, O76 |
| X320 | `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#checkTree` | Merges a candidate commit with a target in a private object store and classifies conflicts and whitespace findings | K245, O75 |
| X321 | `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#compareSynced` | Compares the working tree's specs with saved digests | K244, O74 |
| X322 | `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#rehearseFromRef` | Archives a change from a committed source and writes the synchronized specs to a folder outside the repository | K243, O76 |
| X323 | `export:.openspec-kit/bin/openspec-archive-rehearsal.mjs#rehearse` | Archives a change in a temporary copy, validates the specs, builds a temporary merge and optionally runs the integration check | K242, O75 |
| X324 | `file:.openspec-kit/bin/openspec-native.mjs` | Runs a bare `openspec` command with the project's pinned runtime, else the global one | K222, O73 |
| X325 | `file:.openspec-kit/bin/openspec-preflight.mjs` | Checks the OpenSpec runtime, contracts and placement before governed OpenSpec work | K229, K230, K232, K233, K234, K235, O59, O60, O61 |
| X326 | `export:.openspec-kit/bin/openspec-preflight.mjs#findExecutable` | Finds a command on `PATH`, or returns null | K229, O61 |
| X327 | `export:.openspec-kit/bin/openspec-preflight.mjs#resolveExecutable` | Finds a command on `PATH`, or fails `command_missing` | K229, O61 |
| X328 | `export:.openspec-kit/bin/openspec-preflight.mjs#serializeWindowsCommand` | Builds the restricted `cmd.exe` command line for a Windows `.cmd` program | K230 |
| X329 | `export:.openspec-kit/bin/openspec-preflight.mjs#completePreflight` | Says whether a preflight report is complete | K232 |
| X330 | `export:.openspec-kit/bin/openspec-preflight.mjs#spawnPortableCommand` | Runs a program synchronously, through `cmd.exe` for a Windows `.cmd` | K230 |
| X331 | `export:.openspec-kit/bin/openspec-preflight.mjs#run` | Runs the OpenSpec runtime or another program and fails on a start error or, when checked, a non-zero exit | K230 |
| X332 | `file:.openspec-kit/bin/openspec-runtime.mjs` | Runs `./osgk runtime …` | K196, O73 |
| X333 | `export:.openspec-kit/bin/openspec-runtime.mjs#main` | Runs `runtime prepare`, `runtime status` or `runtime exec` and prints the result | K196, O73 |
| X334 | `file:.openspec-kit/bin/osgk-updater.mjs` | Installs or upgrades the kit in a project from a release or a candidate bundle | K200, K201, K202, K203, K204, K205, K206, K207, K208, K209, K210, K211, K212, K213, K214, K215, K216, K217, K218, K219, K220, K221, O62, O63, O64, O65, O66, O67, O68 |
| X335 | `export:.openspec-kit/bin/osgk-updater.mjs#REPOSITORY` | The kit's GitHub repository name | K205 |
| X336 | `export:.openspec-kit/bin/osgk-updater.mjs#STATE_SCHEMA` | The installed-state schema name | K205 |
| X337 | `export:.openspec-kit/bin/osgk-updater.mjs#MANIFEST_SCHEMA` | The release-manifest schema name | K205 |
| X338 | `export:.openspec-kit/bin/osgk-updater.mjs#COMPATIBILITY_SCHEMA` | The compatibility-manifest schema name | K205 |
| X339 | `export:.openspec-kit/bin/osgk-updater.mjs#STATE_PATH` | The path of the installed-state file | K205 |
| X340 | `export:.openspec-kit/bin/osgk-updater.mjs#BEGIN_MARKER` | The managed block's start marker | K206 |
| X341 | `export:.openspec-kit/bin/osgk-updater.mjs#END_MARKER` | The managed block's end marker | K206 |
| X342 | `export:.openspec-kit/bin/osgk-updater.mjs#canonicalize` | Serializes JSON with sorted keys | K205 |
| X343 | `export:.openspec-kit/bin/osgk-updater.mjs#sha256` | SHA-256 of bytes, as hex | K205 |
| X344 | `export:.openspec-kit/bin/osgk-updater.mjs#normalizeRepoPath` | Checks and normalizes a repository-relative path | K205 |
| X345 | `export:.openspec-kit/bin/osgk-updater.mjs#splitManagedBlock` | Splits `AGENTS.md` into the text before, inside and after the managed block | K206 |
| X346 | `export:.openspec-kit/bin/osgk-updater.mjs#validateReleaseManifest` | Checks a release manifest | K205 |
| X347 | `export:.openspec-kit/bin/osgk-updater.mjs#validateCompatibilityManifest` | Checks a compatibility manifest | K205 |
| X348 | `export:.openspec-kit/bin/osgk-updater.mjs#validateInstalledState` | Checks an installed-state record | K205 |
| X349 | `export:.openspec-kit/bin/osgk-updater.mjs#recognizeCurrentState` | Reads the managed files of the working tree or a committed tree | K207, O63 |
| X350 | `export:.openspec-kit/bin/osgk-updater.mjs#recognizeInstallation` | Compares the managed files with the installed state | K207, O63 |
| X351 | `export:.openspec-kit/bin/osgk-updater.mjs#planTransformation` | Plans which managed files to add, replace and remove | K208 |
| X352 | `export:.openspec-kit/bin/osgk-updater.mjs#applyTransformation` | Applies an upgrade plan to a worktree | K209 |
| X353 | `export:.openspec-kit/bin/osgk-updater.mjs#applyInstallation` | Applies a first installation to a worktree | K209 |
| X354 | `export:.openspec-kit/bin/osgk-updater.mjs#containedGitEnv` | Returns an environment that keeps Git inside the prepared worktree | K217 |
| X355 | `export:.openspec-kit/bin/osgk-updater.mjs#runUpdaterCommand` | Runs a command and fails with a named code on error | K217 |
| X356 | `export:.openspec-kit/bin/osgk-updater.mjs#resolveGitHubTopology` | Resolves the GitHub remote and default branch | K218, O65 |
| X357 | `export:.openspec-kit/bin/osgk-updater.mjs#prepareUpgrade` | Prepares an upgrade in a new worktree and branch | K213, O62 |
| X358 | `export:.openspec-kit/bin/osgk-updater.mjs#prepareInstall` | Prepares a first installation in a new worktree and branch | K214, O62 |
| X359 | `export:.openspec-kit/bin/osgk-updater.mjs#publishPrepared` | Publishes a prepared branch through the integration helper | K216 |
| X360 | `export:.openspec-kit/bin/osgk-updater.mjs#validateArchiveListing` | Checks a bundle's archive listing | K204 |
| X361 | `export:.openspec-kit/bin/osgk-updater.mjs#requireGitHubCliVersion` | Checks the `gh` version | K202, O66 |
| X362 | `export:.openspec-kit/bin/osgk-updater.mjs#runTarAttempt` | Runs one `tar` command | K204, O67 |
| X363 | `export:.openspec-kit/bin/osgk-updater.mjs#extractBundle` | Lists, checks and extracts a bundle | K204, O67 |
| X364 | `export:.openspec-kit/bin/osgk-updater.mjs#acquireCandidate` | Takes a local candidate bundle | K203, O67 |
| X365 | `export:.openspec-kit/bin/osgk-updater.mjs#acquireRelease` | Downloads and verifies the latest release bundle | K202, O66 |
| X366 | `export:.openspec-kit/bin/osgk-updater.mjs#attachPiCompatibility` | Adds the Pi diagnostic to a result | K220 |
| X367 | `export:.openspec-kit/bin/osgk-updater.mjs#piCompatibilityRoot` | Chooses the folder the Pi diagnostic inspects | K220 |
| X368 | `export:.openspec-kit/bin/osgk-updater.mjs#validateUpgradeSpecs` | Validates the incoming specs with OpenSpec | K219 |
| X369 | `export:.openspec-kit/bin/osgk-updater.mjs#seedsHostProfile` | Says whether an upgrade seeds a host profile | K221 |
| X370 | `export:.openspec-kit/bin/osgk-updater.mjs#runUpgradeCli` | Parses the upgrade arguments and runs the upgrade or install | K201 |
| X371 | `export:.openspec-kit/bin/osgk-updater.mjs#main` | Runs the updater and prints its result | K200 |
| X372 | `export:.openspec-kit/bin/osgk-updater.mjs#updaterFailureResult` | Turns an error into the updater's failure result | K200 |
| X373 | `file:.openspec-kit/bin/osgk-upgrade.mjs` | An older entry point that runs `bin/osgk.mjs`; no kit code or text names it | K223 |
| X374 | `file:.openspec-kit/bin/paseo-workspace.mjs` | Plans or creates the Paseo workspace for a governed branch, or checks a hosted session's placement | K226, K227, O70 |
| X375 | `file:.openspec-kit/bin/pi-compatibility-preflight.mjs` | Reports whether the installed Pi can use the kit's bundled extension | K228, K231, O71, O72 |
| X376 | `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#inspectLegacyPiSelections` | Lists older kit selections in Pi's settings | K231, O72 |
| X377 | `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#inspectPiCompatibility` | Checks the Pi version, bundled source and older selections | K228, O71 |
| X378 | `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#renderPiCompatibility` | Turns the result into one sentence | K228 |
| X379 | `export:.openspec-kit/bin/pi-compatibility-preflight.mjs#formatPiCompatibility` | Formats the result as text or JSON | K228 |
| X380 | `file:.openspec-kit/bin/session-handoff.mjs` | Command-line entry of the session-handoff helper | K224, K225, O69 |
| X381 | `export:.openspec-kit/bin/session-handoff.mjs#deriveTarget` | Reads the repository, branch, change and checkpoint from the working directory | K225, O69 |
| X382 | `export:.openspec-kit/bin/session-handoff.mjs#main` | Parses and checks the flags, then calls the helper and prints its result | K224, K225, O69 |
| X383 | `file:.openspec-kit/bin/target-creation-check.mjs` | Runs `./osgk target-creation-check` | K195 |
| X384 | `export:.openspec-kit/bin/target-creation-check.mjs#runCreationCheck` | Parses the arguments, runs the check and prints the result | K195 |
| X385 | `file:osgk` | The POSIX launcher: runs `node .openspec-kit/bin/osgk.mjs` with the arguments | K189 |
| X386 | `file:osgk.cmd` | The Windows launcher: runs `node .openspec-kit\bin\osgk.mjs` with the arguments | K189 |
