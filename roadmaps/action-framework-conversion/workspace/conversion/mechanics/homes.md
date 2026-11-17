# Homes

Work session F1 of change `account-for-mechanics-and-code` (roadmap item A1d), 2026-11-17.

This file gives the decided home of every row that needs one: each `M`, `FN`, `K`, `P` and `T` row, and the three `X` rows that name no `K` or `O` row (X46, X122 and X144). Start here to find where something went. The row itself is in the facts file of its kind (`steps.md`, `facts-needed.md`, `code-behaviours.md`, `code-parts.md`, `tests.md` or `code-exports.md`).

- **Home.** One word of the row's vocabulary in `README.md` (design D3).
- **Locator.** Where the home is: a command, an H item, a fact, a rule, an observer row, or the dropped `K` or `P` rows a test retires with. "Text: held H-M<n>" names the held item of `drafts/mechanics.mapping.md` that carries the row's design text.
- **Decided by.** The decisions of `decisions.md`:
  - `J<n>` is the planner's judgment and `OA<n>` the owner's answer to the same question.
  - `J<n>; settled: <locator>` is a drop the owner had already directed; the locator names that direction.
  - `J33` is a row marked `single` in `candidates.md`: it takes the one candidate its line gives.
  - `AU<n>` is the disposition of an audit item. Rows M232 to M243, FN44 to FN48, K248 and K249 were added for those items.
  - For a test decided by J29 or J30, the cell also names the decisions of the `K` and `P` rows its locator names.

Paths: `framework.md` is `openspec-kit2/framework.md`; `drafts/` is `roadmaps/action-framework-conversion/workspace/drafts/`; `roadmap.md` is `roadmaps/action-framework-conversion/roadmap.md`; `docs/rule-mechanics.md` is `openspec-kit2/docs/rule-mechanics.md`.

| Row | Home | Locator | Decided by |
|---|---|---|---|
| M1 | fact | FN2, FN3; text: held H-M1 | J19 |
| M2 | fact | FN1; text: held H-M1 | J19 |
| M3 | design-command | `command:openspec-show` (`framework.md:2573`); text: held H-M1 | J19 |
| M4 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M1 | J33 |
| M5 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33 |
| M6 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M7 | design-command | `command:follow-up` (`drafts/routing.md:648`) | J19 |
| M8 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M1 | J33 |
| M9 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M1 | J19 |
| M10 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none in the card: a stop that presents the entry; the card n") | J33 |
| M11 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M1 | J33 |
| M12 | not-mechanical | the step compares the entry it has just written with what the owner approved; no lookup is named; text: held H-M1 | J19 |
| M13 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M1 | J33 |
| M14 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M15 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M1 | J33 |
| M16 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M2 | J19 |
| M17 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33 |
| M18 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M2 | J33 |
| M19 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M2 | J33 |
| M20 | design-command | `command:session` (`drafts/sessions.md:462`), `start` and `wait`; text: held H-M2 | J19 |
| M21 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M22 | not-mechanical | what to read is the agent's judgment of the question or task; the step names no fixed file list; text: held H-M3 | J33 |
| M23 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M3 | J33 |
| M24 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M4 | J33 |
| M25 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`) | J19 |
| M26 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none: a stop; the text names no file, record or Git read or ") | J33 |
| M27 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M4 | J33 |
| M28 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M29 | design-command | `command:openspec-show` (`framework.md:2573`); text: held H-M5 | J20 |
| M30 | h-existing | `h:H3` Concurrent-work overlap (`docs/rule-mechanics.md:81`) | J20 |
| M31 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none at this step: fixes the change's name; the folder is cr") | J33 |
| M32 | fact | FN5; text: held H-M5 | J20 |
| M33 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none: a stop; names no file, record or Git read or write bey") | J33 |
| M34 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M5 | J20 |
| M35 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M5 | J33 |
| M36 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M37 | h-new | H17 Chain reader (`helpers.md`); text: held H-M6 | J20 |
| M38 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M6 | J33 |
| M39 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M6 | J20 |
| M40 | fact | FN8; text: held H-M6 | J20 |
| M41 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M42 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M6 | J33 |
| M43 | h-new | H17 Chain reader (`helpers.md`); text: held H-M7 | J21 |
| M44 | fact | FN6, FN8; text: held H-M7 | J21 |
| M45 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M7 | J21 |
| M46 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M7 | J21 |
| M47 | h-new | H17 Chain reader (`helpers.md`); text: held H-M7 | J21 |
| M48 | fact | FN8; text: held H-M7 | J21 |
| M49 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M7 | J33 |
| M50 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M7 | J21 |
| M51 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M7 | J33 |
| M52 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M7 | J33 |
| M53 | design-command | `command:session` (`drafts/sessions.md:462`), `read`; text: held H-M7 | J21 |
| M54 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M7 | J33 |
| M55 | fact | `plan.progress` (FN8); text: held H-M7 | J33 |
| M56 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M7 | J21 |
| M57 | not-mechanical | what to read is the agent's judgment of the question or task; the step names no fixed file list; text: held H-M8 | J33 |
| M58 | design-command | `command:session` (`drafts/sessions.md:462`), `start`, which delivers the packet; text: held H-M8 | J21 |
| M59 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M8 | J33 |
| M60 | h-new | H17 Chain reader (`helpers.md`); text: held H-M9 | J22 |
| M61 | fact | `sequence.item-status` (FN5); text: held H-M9 | J33 |
| M62 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M9 | J22 |
| M63 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M9 | J22 |
| M64 | fact | FN8, and the fact added for audit item A22 (FN45); text: held H-M9 | J22 |
| M65 | h-new | H19 Link inventory (`helpers.md`); text: held H-M9 | J22 |
| M66 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`) and `command:integration-check` (`drafts/complete.md:242`); text: held H-M9 | J22 |
| M67 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M9 | J22 |
| M68 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J22 |
| M69 | design-command | `command:openspec-archive` (`drafts/complete.md:259`); text: held H-M9 | J22 |
| M70 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`); text: held H-M9 | J22 |
| M71 | h-new | H19 Link inventory (`helpers.md`); text: held H-M9 | J22 |
| M72 | kit-command | `command:integration-check` (`drafts/complete.md:242`); text: held H-M9 | J22 |
| M73 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M9 | J33 |
| M74 | fact | FN14; text: held H-M9 | J22 |
| M75 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M9 | J22 |
| M76 | h-new | H17 Chain reader (`helpers.md`); text: held H-M10 | J23 |
| M77 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M10 | J23 |
| M78 | fact | FN1; text: held H-M10 | J23 |
| M79 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M80 | h-new | H17 Chain reader (`helpers.md`); text: held H-M10 | J23 |
| M81 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M82 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M83 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M84 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M10 | J33 |
| M85 | h-existing | `h:H12` Review preflight facts (`docs/rule-mechanics.md`); text: held H-M11 | J23 |
| M86 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M11 | J23 |
| M87 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M11 | J33, AU14 |
| M88 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M89 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits) | J33, AU14 |
| M90 | kit-command | `command:reviewer-dispatch` (`framework.md:2641`); text: held H-M12 | J23 |
| M91 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M12 | J33 |
| M92 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M13 | J23 |
| M93 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M13 | J33 |
| M94 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M13 | J23 |
| M95 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M14 | J23 |
| M96 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M14 | J33 |
| M97 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M14 | J33 |
| M98 | design-command | `command:record-header` (`framework.md:55`); text: held H-M14 | J23 |
| M99 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M15 | J33 |
| M100 | h-existing | `h:H6` Target state (`docs/rule-mechanics.md`); text: held H-M15 | J23 |
| M101 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M15 | J33 |
| M102 | design-command | `command:execution-stop` (`drafts/review.md:384`); text: held H-M16 | J23 |
| M103 | design-command | `command:execution-stop` (`drafts/review.md:384`); text: held H-M16 | J23 |
| M104 | not-mechanical | the fixture commits are the check's own work in a scratch copy, not a record of the change; text: held H-M17 | J21 |
| M105 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M17 | J33 |
| M106 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`); text: held H-M18 | J22 |
| M107 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`); text: held H-M18 | J22 |
| M108 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`); text: held H-M19 | J22 |
| M109 | design-command | `command:admission` (`framework.md:2385`): the limits on an archived change are refusals of a write, and today's K103 already admits an archived change only for named work; text: held H-M20 | J33, AU33 |
| M110 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M21 | J22 |
| M111 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M21 | J33 |
| M112 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M21 | J33 |
| M113 | kit-command | `command:integration-check` (`drafts/complete.md:242`); text: held H-M22 | J22 |
| M114 | kit-command | `command:integration-check` (`drafts/complete.md:242`); text: held H-M22 | J22 |
| M115 | design-command | `command:openspec-archive` (`drafts/complete.md:259`) | J22 |
| M116 | design-command | `command:openspec-archive` (`drafts/complete.md:259`) | J22 |
| M117 | fact | FN1; text: held H-M24 | J24 |
| M118 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M24 | J33 |
| M119 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M24 | J33 |
| M120 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M24 | J33 |
| M121 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M24 | J33 |
| M122 | not-mechanical | the text names no file, record or Git read or write; text: held H-M24 | J24 |
| M123 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M24 | J24 |
| M124 | not-mechanical | the text names no file, record or Git read or write; text: held H-M24 | J24 |
| M125 | fact | FN42; text: held H-M24 | J24 |
| M126 | h-existing | `h:H-A1d-1` (`drafts/routing.mapping.md:320`); text: held H-M24 | J24 |
| M127 | fact | FN9; text: held H-M25 | J24 |
| M128 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M25 | J33 |
| M129 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M25 | J33 |
| M130 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M25 | J24 |
| M131 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M26 | J24 |
| M132 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M26 | J24 |
| M133 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M27 | J33 |
| M134 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M28 | J24 |
| M135 | fact | FN10; text: held H-M28 | J24 |
| M136 | kit-command | `command:target-creation-check` (`framework.md:2692`); text: held H-M29 | J24 |
| M137 | fact | FN10; text: held H-M29 | J24 |
| M138 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M30 | J24 |
| M139 | design-command | `command:admission` (`framework.md:2385`); text: held H-M30 | J24 |
| M140 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M31 | J33 |
| M141 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M31 | J33 |
| M142 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M32 | J33 |
| M143 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M32 | J33 |
| M144 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M33 | J33 |
| M145 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M33 | J24 |
| M146 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M33 | J24 |
| M147 | design-command | `command:session-label` (`drafts/routing.md:685`); not built; text: held H-M34 | J33 |
| M148 | not-mechanical | the text names no file, record or Git read or write; text: held H-M34 | J24 |
| M149 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M34 | J24 |
| M150 | fact | FN6; text: held H-M34 | J24 |
| M151 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M35 | J24 |
| M152 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M36 | J24 |
| M153 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M36 | J24 |
| M154 | design-command | `command:record-header` (`framework.md:55`); text: held H-M36 | J24 |
| M155 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M37 | J33 |
| M156 | design-command | `command:follow-up` (`drafts/routing.md:648`); not built; text: held H-M38 | J33 |
| M157 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M39 | J24 |
| M158 | design-command | `command:follow-up` (`drafts/routing.md:648`); text: held H-M39 | J24 |
| M159 | h-existing | `h:H-A1d-1` (`drafts/routing.mapping.md:320`); text: held H-M39 | J24 |
| M160 | design-command | `command:session-label` (`drafts/routing.md:685`); not built; text: held H-M40 | J33 |
| M161 | design-command | `command:session-label` (`drafts/routing.md:685`); text: held H-M40 | J24 |
| M162 | design-command | `command:admission` (`framework.md:2385`); not built; text: held H-M41 | J33 |
| M163 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none: a table of owner intents and entry actions") | J33 |
| M164 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M42 | J33 |
| M165 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M43 | J33 |
| M166 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M44 | J33 |
| M167 | design-command | `command:session-label` (`drafts/routing.md:685`); not built; text: held H-M45 | J33 |
| M168 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none designed here: launches stay with today's session helpe"); text: held H-M46 | J33 |
| M169 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M47 | J33 |
| M170 | fact | FN8, FN22; text: held H-M47 | J25 |
| M171 | kit-command | `command:worktree` (`framework.md:2709`); text: held H-M48 | J25 |
| M172 | fact | FN41; text: held H-M48 | J25 |
| M173 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M48 | J25 |
| M174 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M48 | J33 |
| M175 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M48 | J25 |
| M176 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M49 | J33 |
| M177 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M49 | J25 |
| M178 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M49 | J33 |
| M179 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M50 | J33 |
| M180 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M50 | J25 |
| M181 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M51 | J33 |
| M182 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M51 | J33 |
| M183 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M52 | J33 |
| M184 | fact | FN29; text: held H-M52 | J25 |
| M185 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M52 | J25 |
| M186 | fact | FN10; text: held H-M52 | J25 |
| M187 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M53 | J25 |
| M188 | design-command | `command:admission` (`framework.md:2385`); text: held H-M53 | J25 |
| M189 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M54 | J33 |
| M190 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M54 | J33 |
| M191 | design-command | `command:session` (`drafts/sessions.md:462`); not built; text: held H-M54 | J33 |
| M192 | fact | FN8; text: held H-M54 | J25 |
| M193 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M55 | J33 |
| M194 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M55 | J33 |
| M195 | kit-command | `command:branch-cleanup` (`framework.md:2402`); text: held H-M56 | J25 |
| M196 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M56 | J25 |
| M197 | kit-command | `command:branch-cleanup` (`framework.md:2402`); text: held H-M56 | J25 |
| M198 | kit-command | `command:branch-cleanup` (`framework.md:2402`); text: held H-M56 | J25 |
| M199 | fact | FN42; text: held H-M57 | J25 |
| M200 | not-mechanical | the row records that the unit names no file, record or Git read or write ("none: no wait, read or close of the other session"); text: held H-M57 | J33 |
| M201 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M202 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M203 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M204 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M205 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M206 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M207 | design-command | `command:session` (`drafts/sessions.md:462`) | J25 |
| M208 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M59 | J25 |
| M209 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M59 | J25 |
| M210 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M59 | J25 |
| M211 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M60 | J25 |
| M212 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M60 | J25 |
| M213 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M60 | J25 |
| M214 | design-command | `command:session` (`drafts/sessions.md:462`); text: held H-M60 | J25 |
| M215 | h-existing | `h:H-A1d-1` (`drafts/routing.mapping.md:320`); text: held H-M61 | J24 |
| M216 | h-existing | `h:H-A1d-1` (`drafts/routing.mapping.md:320`); text: held H-M61 | J24 |
| M217 | h-existing | `h:H-A1d-1` (`drafts/routing.mapping.md:320`); text: held H-M61 | J33 |
| M218 | h-existing | `h:H14` Checkpoint publish and receive (`docs/rule-mechanics.md`), under the policy of FN30; text: held H-M61 | J24 |
| M219 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M61 | J24 |
| M220 | design-command | `command:session` (`drafts/sessions.md:462`), the packet; text: held H-M61 | J24 |
| M221 | h-existing | `h:H14` Checkpoint publish and receive (`docs/rule-mechanics.md`); text: held H-M56 | J25 |
| M222 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M15 | J23 |
| M223 | fact | FN8; text: held H-M7 | J21 |
| M224 | design-command | `command:execution-stop` (`drafts/review.md:384`); text: held H-M16 | J23 |
| M225 | framework | the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`); text: held H-M62 | J21 |
| M226 | design-command | `command:admission` (`framework.md:2385`); held H-K1; text: held H-M9 | J22 |
| M227 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2539`); today's kit has it in `bin/openspec-archive-rehearsal.mjs`; text: held H-M9 | J33 |
| M228 | kit-command | `command:integrate` (`framework.md:2471`); text: held H-M63 | J22 |
| M229 | kit-command | `command:branch-cleanup` (`framework.md:2402`); text: held H-M56 | J25 |
| M230 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M13 | J33 |
| M231 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M64 | J19 |
| M232 | h-existing | `h:H9` Ledger query (`docs/rule-mechanics.md:107`): finds the change's earlier acceptance entry by kind; text: held H-M9 | AU5 |
| M233 | fact | the open items routed to the action (FN38); text: held H-M9 | AU6 |
| M234 | framework | the record template and the route's writes (`schema/action-schema.md:214` Records, `:258` Routes, `:379` Commits); text: held H-M9 | AU6 |
| M235 | kit-command | `command:openspec-archive-rehearsal` (`framework.md:2548`), whose Definition compares each modified requirement's complete accepted scenario set with the delta; today's kit has it in `bin/openspec-archive-rehearsal.mjs`; text: held H-M9 | AU8 |
| M236 | design-command | `command:openspec-show` (`framework.md:2573`), which reads one change's artifacts; not built; text: held H-M9 | AU8 |
| M237 | h-new | H19 Link inventory (`helpers.md`), widened to links into the change folder and executable dependencies on its paths; text: held H-M9 | AU9 |
| M238 | fact | a spec path the change touched changed on the default branch (FN46), and the default branch's tip and ancestry (FN14); text: held H-M9 | AU10 |
| M239 | framework | the disposition entry's template (`schema/action-schema.md:214` Records); text: held H-M13 | AU12 |
| M240 | framework | the budget and the stop condition are fields of the research plan entry, which the action's own earlier step drafted (`schema/action-schema.md:214` Records); text: held H-M2 | AU13 |
| M241 | framework | writes to the blocker entry and the evidence entry (`schema/action-schema.md:214` Records); text: held H-M7 | AU15 |
| M242 | kit-command | `command:integration-check` (`drafts/complete.md:242`), with the text of held item H-M86, which says the command builds the tree integration will produce; today's kit has it in `lib/integration-check.mjs`; text: held H-M9 | AU30 |
| M243 | framework | the route declares its writes, and its command commits only those (`schema/action-schema.md:379` Commits); text: held H-M9 | AU31 |
| FN1 | observer-h | the record field `idea` › intent.summary, read by the action command (`framework.md:2251`); held H-M65 | J26 |
| FN2 | observer-h | `command:project-context` (`framework.md:2607`) | J26 |
| FN3 | observer-h | `command:project-context` (`framework.md:2607`), not built | J33 |
| FN4 | observer-h | `command:openspec-show` (`framework.md:2573`), not built | J33 |
| FN5 | observer-h | `command:sequence-status` (`framework.md:2658`), not built; text: held H-M66 | J33 |
| FN6 | observer-exists | O14 | J26 |
| FN7 | observer-h | `command:plan-readiness` (`framework.md:2590`) | J26 |
| FN8 | observer-exists | O24 | J26 |
| FN9 | observer-h | `command:follow-up` (`drafts/routing.md:648`), not built | J33 |
| FN10 | observer-exists | O11 | J27 |
| FN11 | observer-exists | O13 | J27 |
| FN12 | observer-exists | O49 | J27 |
| FN13 | not-a-fact | `fact:git.changes` gives it (FN6) | J27 |
| FN14 | observer-exists | O38 | J27 |
| FN15 | observer-h | `command:admission` (`framework.md:2385`); text: held H-M67 | J28 |
| FN16 | observer-h | `command:admission` (`framework.md:2385`); text: held H-M68 | J28 |
| FN17 | observer-h | `command:admission` (`framework.md:2385`); held H-K1 | J28 |
| FN18 | observer-h | `command:session`, through the adapter (`drafts/sessions.md:475`, `:710`) | J27 |
| FN19 | observer-h | `command:session` `find` (`drafts/sessions.md:473`), not built; text: held H-M69 | J33 |
| FN20 | observer-h | `command:session` `find` (`drafts/sessions.md:573`); text: held H-M70 | J27 |
| FN21 | observer-h | `command:session-label` (`drafts/routing.md:685`), not built; text: held H-M71 | J33 |
| FN22 | observer-h | `command:session` `find` and `wait` (`drafts/sessions.md:573`) | J27 |
| FN23 | observer-h | `command:session` `read` (`drafts/sessions.md:324`) | J27 |
| FN24 | not-a-fact | the Profile and Context are fields of the action card that the route's command renders; the pair comes from `command:model-roles` | J28 |
| FN25 | observer-h | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M72 | J28 |
| FN26 | observer-h | `h:H12` Review preflight facts (`docs/rule-mechanics.md`) | J28 |
| FN27 | observer-h | `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M73 | J28 |
| FN28 | observer-h | `command:execution-stop` (`drafts/review.md:384`); text: held H-M87 | J28 |
| FN29 | observer-exists | O46 | J27 |
| FN30 | observer-h | `command:project-context` (`framework.md:2607`); text: held H-M88 | J28 |
| FN31 | observer-exists | O39 | J28 |
| FN32 | not-a-fact | the result and its tree id are in the evidence and completion entries, which the step reads | J28 |
| FN33 | observer-h | `command:follow-up` `list` (`drafts/routing.md:648`), not built | J33 |
| FN34 | observer-h | `command:follow-up` `list --origin` (`drafts/routing.md:648`), not built | J33 |
| FN35 | observer-h | `command:follow-up` `list --orphaned` (`drafts/routing.md:648`), not built | J33 |
| FN36 | observer-h | `command:follow-up` `list --new-idea` (`drafts/routing.md:648`), not built | J33 |
| FN37 | observer-h | `h:H-A1d-1` (`drafts/routing.mapping.md:320`) | J28 |
| FN38 | observer-h | `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J28 |
| FN39 | observer-h | `h:H6` Target state (`docs/rule-mechanics.md`); text: held H-M74 | J28 |
| FN40 | observer-exists | O36 | J27 |
| FN41 | observer-exists | O40 | J27 |
| FN42 | observer-exists | O50 | J27 |
| FN43 | observer-exists | O19 | J27 |
| FN44 | observer-h | `h:H9` Ledger query (`docs/rule-mechanics.md:107`) | AU21 |
| FN45 | observer-exists | O38 (`integrate.mjs` reads the changed paths between two commits) | AU22 |
| FN46 | observer-exists | O38, the same reading of changed paths between the practice archive's target and the default tip | AU23 |
| FN47 | observer-h | `h:H9` Ledger query: the approval is in an entry header, found by kind | AU24 |
| FN48 | observer-exists | O17, which reads the target's markers and archives | AU25 |
| K1 | helper | the kit extension behind `session` `label` (`drafts/sessions.md:657`) | J6, OA6 |
| K2 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K3 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K4 | rule | a static rule of the instruction file; held H-M75 | J5, OA5 |
| K5 | helper | the recovery classes, returned by an `osgk` command that refuses; held H-M76 | J2, OA2 |
| K6 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K7 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K8 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K9 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K10 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K11 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K12 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K13 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K14 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K15 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K16 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K17 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K18 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K19 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K20 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K21 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K22 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K23 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K24 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K25 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K26 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K27 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J6, OA6 |
| K28 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J6, OA6 |
| K29 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J6, OA6 |
| K30 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K31 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K32 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K33 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K34 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K35 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K36 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K37 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K38 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K39 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K40 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K41 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K42 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K43 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K44 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K45 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K46 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K47 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J2, OA6 |
| K48 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K49 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K50 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K51 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K52 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K53 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J2, OA2 |
| K54 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J2, OA2 |
| K55 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J2, OA2 |
| K56 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J2, OA2 |
| K57 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K58 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K59 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K60 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K61 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K62 | drop | `drafts/routing.md:720`, `:722` | J7, OA2 |
| K63 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K64 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K65 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K66 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K67 | drop | `drafts/routing.md:720`, `:722` | J7, OA2 |
| K68 | drop | `drafts/routing.md:720`, `:722` | J7, OA2 |
| K69 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K70 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K71 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K72 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K73 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K74 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K75 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K76 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K77 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K78 | drop | `roadmap.md:86-93`; `drafts/routing.md:768` | J1; settled: `roadmap.md:86` |
| K79 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K80 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K81 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K82 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K83 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K84 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K85 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K86 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K87 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K88 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K89 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K90 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K91 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K92 | drop | `drafts/routing.mapping.md:326`; `drafts/sessions.mapping.md:916` | J3; settled: `drafts/routing.mapping.md:326` |
| K93 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K94 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K95 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K96 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K97 | drop | `drafts/routing.md:720`, `:722` | J7, OA2 |
| K98 | drop | `drafts/routing.md:720` | J4, OA4 |
| K99 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K100 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K101 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K102 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K103 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K104 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K105 | helper | `command:admission` (`framework.md:2385`); held H-M78 | J4, OA4 |
| K106 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K107 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K108 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K109 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K110 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K111 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K112 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K113 | runtime-guard | held H-M80 (evidence: `runtime.md:3-5`) | J7, OA7 |
| K114 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`); held H-M83 | J10, OA10 |
| K115 | drop | no kit code imports it (`code-parts.md`, P32) | J11, OA11 |
| K116 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K117 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K118 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J6, OA6 |
| K119 | drop | with the replacement Bash tool (`drafts/routing.md:492`) | J9, OA9 |
| K120 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K121 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K122 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K123 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K124 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K125 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K126 | helper | `command:target-creation-check` (`framework.md:2692`) | J33 |
| K127 | helper | `command:target-creation-check` (`framework.md:2692`) | J33 |
| K128 | helper | `command:branch-cleanup` (`framework.md:2402`) | J33 |
| K129 | helper | `command:branch-cleanup` (`framework.md:2402`) | J33 |
| K130 | helper | `command:branch-cleanup` (`framework.md:2402`) | J33 |
| K131 | helper | `command:branch-cleanup` (`framework.md:2402`) | J33 |
| K132 | helper | `command:branch-cleanup` (`framework.md:2402`), with the workspace list from the Paseo adapter (layout L6, `drafts/sessions.md:740`) | J15, OA15 |
| K133 | helper | `command:github-repository-policy` (`framework.md:2454`) | J33 |
| K134 | helper | `command:github-repository-policy` (`framework.md:2454`) | J33 |
| K135 | helper | `command:integrate-paths` (`framework.md:2488`) | J33 |
| K136 | helper | `command:integrate` (`framework.md:2471`) | J33 |
| K137 | helper | `command:integrate` (`framework.md:2471`) | J33 |
| K138 | helper | `command:integrate` (`framework.md:2471`) | J33 |
| K139 | helper | `command:integrate` (`framework.md:2471`) | J33 |
| K140 | helper | `command:integration-check` (`drafts/complete.md:242`) | J33 |
| K141 | helper | `command:integration-check` (`drafts/complete.md:242`) | J33 |
| K142 | helper | `command:integration-check` (`drafts/complete.md:242`) | J33 |
| K143 | helper | `command:integration-check` (`drafts/complete.md:242`) | J33 |
| K144 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K145 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K146 | helper | `command:worktree` (`framework.md:2709`) | J33 |
| K147 | helper | `command:worktree` (`framework.md:2709`) | J33 |
| K148 | helper | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K149 | helper | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K150 | helper | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K151 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K152 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K153 | helper | `command:session` `start` (`drafts/sessions.md:502`, `:713`) | J13, OA13 |
| K154 | helper | `command:session` (`drafts/sessions.md:502`) | J33 |
| K155 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K156 | helper | `command:model-roles` (`framework.md:2505`) | J18, OA18 |
| K157 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K158 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K159 | helper | `command:model-roles` (`framework.md:2505`) | J33 |
| K160 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K161 | helper | `command:model-roles` (`framework.md:2505`) | J33 |
| K162 | helper | `command:session`, the Paseo adapter (`drafts/sessions.md:274`, `:688`); held H-M84 | J13, OA13 |
| K163 | helper | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |
| K164 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K165 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K166 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K167 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K168 | helper | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |
| K169 | helper | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |
| K170 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K171 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K172 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K173 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K174 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K175 | helper | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |
| K176 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K177 | helper | `command:session`, the Paseo adapter (`drafts/sessions.md:274`, `:688`); held H-M84 | J13, OA13 |
| K178 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K179 | helper | `command:session` `find`, `return` and `label` (`drafts/sessions.md:473`, `:623`, `:717`) | J14, OA14 |
| K180 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K181 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K182 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K183 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K184 | helper | `command:session`, the Paseo adapter (`drafts/sessions.md:274`, `:688`); held H-M84 | J13, OA13 |
| K185 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K186 | helper | `command:reviewer-dispatch` (`framework.md:2641`) | J33 |
| K187 | drop | `drafts/sessions.md:473` | J16, OA16 |
| K188 | helper | `command:session` `wait` (`drafts/sessions.md:718-720`) | J16, OA16 |
| K189 | helper | the `osgk` launcher through which every command the design defines runs; the design names its commands `osgk <command>` (`drafts/routing.md:648`, `osgk follow-up`; `drafts/sessions.md:470`, `osgk session`) | J33 |
| K190 | helper | the `osgk` launcher through which every command the design defines runs; the design names its commands `osgk <command>` (`drafts/routing.md:648`, `osgk follow-up`; `drafts/sessions.md:470`, `osgk session`) | J33 |
| K191 | helper | `command:branch-cleanup` (`framework.md:2402`) | J33 |
| K192 | helper | `command:integrate-paths` (`framework.md:2488`) | J33 |
| K193 | helper | `command:integrate` (`framework.md:2471`) | J33 |
| K194 | helper | `command:integration-check` (`drafts/complete.md:242`) | J33 |
| K195 | helper | `command:target-creation-check` (`framework.md:2692`) | J33 |
| K196 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K197 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K198 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K199 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K200 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K201 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K202 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K203 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K204 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K205 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K206 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K207 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K208 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K209 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K210 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K211 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K212 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K213 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K214 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K215 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K216 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K217 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K218 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K219 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K220 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J8, OA8 |
| K221 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K222 | helper | `command:openspec-preflight` (`framework.md:2556`), the exact-version runtime entry (`drafts/complete.md:268`); held H-M82 | J9, OA9 |
| K223 | helper | a kit helper `kit-update`; held H-M81 | J8, OA8 |
| K224 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K225 | helper | `command:session` (`drafts/sessions.md:462`, `:694`); held H-M85 | J18, OA18 |
| K226 | helper | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K227 | helper | `command:worktree` (`framework.md:2709`; layout L5, `drafts/sessions.md:739`) | J18, OA18 |
| K228 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J8, OA8 |
| K229 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K230 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K231 | helper | the Pi adapter's compatibility check (`bin/pi-compatibility-preflight.mjs`); held H-M79 | J8, OA8 |
| K232 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K233 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K234 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K235 | helper | `command:openspec-preflight` (`framework.md:2556`) | J33 |
| K236 | helper | `command:github-repository-policy` (`framework.md:2454`) | J33 |
| K237 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K238 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K239 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K240 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K241 | drop | `drafts/routing.md:720`, `:722` | J2, OA2 |
| K242 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K243 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K244 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K245 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K246 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K247 | helper | `command:openspec-archive-rehearsal` (`framework.md:2539`) | J33 |
| K248 | drop | with the binding and the per-message delivery it serves (`roadmap.md:86-93`; `drafts/routing.md:768`: "The per-message delivery of instructions, the within-turn reminder and the session binding are not carried") | AU1; J1; settled: `roadmap.md:86` |
| K249 | drop | with the binding and the per-message delivery it serves (`roadmap.md:86-93`; `drafts/routing.md:768`: "The per-message delivery of instructions, the within-turn reminder and the session binding are not carried") | AU2; J1; settled: `roadmap.md:86` |
| P1 | pi-adapter | `label` (`drafts/sessions.md:657`) | J17, OA17 |
| P2 | dropped | the text moves to a static rule (K4); the hook goes | J12, OA5 |
| P3 | osgk-command | `bin/pi-compatibility-preflight.mjs` (K228); held H-M79 | J17, OA17 |
| P4 | dropped | the text moves to a static rule (K4); the hook goes | J12, OA5 |
| P5 | pi-adapter | `label` (`drafts/sessions.md:657`) | J17, OA17 |
| P6 | osgk-command | the recovery classes, returned by an `osgk` command that refuses (K5); held H-M76 | J12, OA2 |
| P7 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P8 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P9 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P10 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P11 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P12 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P13 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P14 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P15 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P16 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P17 | dropped | `roadmap.md:86-93`; `drafts/routing.md:768` | J12; settled: `roadmap.md:86` |
| P18 | dropped | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |
| P19 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P20 | dropped | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |
| P21 | dropped | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |
| P22 | dropped | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |
| P23 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P24 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P25 | dropped | with the replacement Bash tool (`drafts/routing.md:492`) | J12, OA6 |
| P26 | dropped | `drafts/routing.md:720`, `:722` | J12, OA2 |
| P27 | paseo-adapter | `start`, the caller's own reference (`drafts/sessions.md:710`) | J18, OA18 |
| P28 | retired | `drafts/routing.md:720`, `:722` | J18, OA2 |
| P29 | paseo-adapter | the caller's own reference, read at `start` (`drafts/sessions.md:710`) and written to the record header and the commit trailer (`:475`) | J13, OA13 |
| P30 | paseo-adapter | the caller's own reference, read at `start` (`drafts/sessions.md:710`) and written to the record header and the commit trailer (`:475`) | J13, OA13 |
| P31 | retired | `drafts/routing.md:720`, `:722` | J18, OA2 |
| P32 | retired | no kit code imports the file (K115) | J18, OA11 |
| P33 | paseo-adapter | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P34 | paseo-adapter | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P35 | paseo-adapter | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P36 | paseo-adapter | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P37 | paseo-adapter | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P38 | paseo-adapter | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P39 | paseo-adapter | layout L6 (`drafts/sessions.md:740`), behind `command:branch-cleanup` | J13, OA15 |
| P40 | paseo-adapter | `start`, which makes or finds the workspace (layouts L1 and L5, `drafts/sessions.md:735-739`) | J13, OA13 |
| P41 | paseo-adapter | the nine operations (`drafts/sessions.md:462`, `:694`) | J18, OA18 |
| P42 | paseo-adapter | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P43 | paseo-adapter | `start`, the pair check (`drafts/sessions.md:707`) | J13, OA13 |
| P44 | paseo-adapter | `label` and `find`; a Paseo label is a copy and never the record (`drafts/sessions.md:623`) | J18, OA14 |
| P45 | paseo-adapter | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P46 | paseo-adapter | `send` and `return` (`drafts/sessions.md:716-717`) | J18, OA18 |
| P47 | paseo-adapter | `start` (`drafts/sessions.md:705-713`) | J18, OA18 |
| P48 | paseo-adapter | the adapter's own limit (`drafts/sessions.md:274`); held H-M84 | J13, OA13 |
| P49 | paseo-adapter | `close` (`drafts/sessions.md:728-729`) | J18, OA18 |
| P50 | paseo-adapter | `label` and `find`; a Paseo label is a copy and never the record (`drafts/sessions.md:623`) | J18, OA14 |
| P51 | paseo-adapter | `send` and `return` (`drafts/sessions.md:716-717`) | J18, OA18 |
| P52 | paseo-adapter | `start` and `wait` (`drafts/sessions.md:705-720`) | J18, OA18 |
| P53 | paseo-adapter | `start` and `wait` (`drafts/sessions.md:705-720`) | J18, OA18 |
| P54 | paseo-adapter | `wait` and `close` (`drafts/sessions.md:718-729`) | J13, OA16 |
| P55 | paseo-adapter | the nine operations (`drafts/sessions.md:462`, `:694`) | J18, OA18 |
| P56 | retired | fixed text that names Paseo; it makes no Paseo call | J18, OA18 |
| P57 | retired | fixed text that names Paseo; it makes no Paseo call | J18, OA18 |
| T1 | retired-with-code | K48 to K52, K197, K198 | J2, J29, OA2 |
| T2 | retired-with-code | K6 to K47, K79 | J1, J2, J6, J29, OA2, OA6 |
| T3 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T4 | retired-with-code | K29 | J6, J29, OA6 |
| T5 | retired-with-code | K27 to K29, K119 | J6, J9, J29, OA6, OA9 |
| T6 | retired-with-code | K35, K62 | J2, J7, J29, OA2 |
| T7 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T8 | retired-with-code | K32, K34, K43, K44 | J2, J29, OA2, OA6 |
| T9 | retired-with-code | K6 to K47, K79 | J1, J2, J6, J29, OA2, OA6 |
| T10 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T11 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T12 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T13 | retired-with-code | K237, K241 | J2, J29, OA2 |
| T14 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T15 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T16 | retired-with-code | K62 | J7, J29, OA2 |
| T17 | retired-with-code | K97 | J7, J29, OA2 |
| T18 | retired-with-code | K27, K50, K52, K58, K91, K94 | J2, J6, J29, OA2, OA6 |
| T19 | gap | `design`; K64, K69, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T20 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T21 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T22 | retired-with-code | K22 | J1, J29 |
| T23 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T24 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T25 | retired-with-code | K22, K58 | J1, J2, J29, OA2 |
| T26 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T27 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T28 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T29 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T30 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T31 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T32 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T33 | retired-with-code | K58 | J2, J29, OA2 |
| T34 | retired-with-code | K58 | J2, J29, OA2 |
| T35 | retired-with-code | K6 to K47, K79 to K87 | J1, J2, J6, J29, OA2, OA6 |
| T36 | retired-with-code | K6 to K47, K79 | J1, J2, J6, J29, OA2, OA6 |
| T37 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T38 | retired-with-code | K41 | J2, J29, OA6 |
| T39 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T40 | retired-with-code | K6 to K47, K110 | J1, J2, J6, J29, OA2, OA6 |
| T41 | retired-with-code | K6 to K47, K110 | J1, J2, J6, J29, OA2, OA6 |
| T42 | covered | `command:admission` (K55, K100, K102) | J2, J4, J29, OA2, OA4 |
| T43 | gap | `design`; K60, K61, K76, K93 (held H-M80) | J7, J29, OA7 |
| T44 | covered | `command:admission` (K100 to K102, K104) | J4, J29, OA4 |
| T45 | gap | `design`; K60, K107 (held H-M80) | J7, J29, OA7 |
| T46 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T47 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T48 | retired-with-code | K6 to K47, K65 | J1, J2, J6, J29, OA2, OA6 |
| T49 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T50 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T51 | retired-with-code | K52, K58 | J2, J29, OA2 |
| T52 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T53 | retired-with-code | K6 to K47, K79 | J1, J2, J6, J29, OA2, OA6 |
| T54 | gap | `outside-conversion`: it checks this repository's `.editorconfig` and `.gitattributes` | J31 |
| T55 | gap | `design`; K109 (held H-M80) | J7, J29, OA7 |
| T56 | gap | `design`; K88 (held H-M80) | J7, J29, OA7 |
| T57 | retired-with-code | K95 | J2, J29, OA2 |
| T58 | retired-with-code | K38, K84, K86, K87 | J2, J29, OA2 |
| T59 | retired-with-code | K97 | J7, J29, OA2 |
| T60 | gap | `design`; K59, K109 (held H-M80) | J7, J29, OA7 |
| T61 | covered | `command:admission` (K100 to K102) | J4, J29, OA4 |
| T62 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T63 | gap | `design`; K60, K61, K63 (held H-M80) | J7, J29, OA7 |
| T64 | retired-with-code | K98 | J4, J29, OA4 |
| T65 | retired-with-code | K6 to K47, K110 | J1, J2, J6, J29, OA2, OA6 |
| T66 | retired-with-code | K48, K49 | J2, J29, OA2 |
| T67 | gap | `design`; K70 to K75, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T68 | retired-with-code | K51, K58 | J2, J29, OA2 |
| T69 | gap | `design`; K60, K61, K76, K93, K109 (held H-M80) | J7, J29, OA7 |
| T70 | gap | `design`; K60, K61, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T71 | retired-with-code | K6 to K47, K49 | J1, J2, J6, J29, OA2, OA6 |
| T72 | gap | `design`; K69, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T73 | covered | `command:admission` (K100, K102) | J4, J29, OA4 |
| T74 | covered | `command:admission` (K100 to K102, K104) | J4, J29, OA4 |
| T75 | gap | `design`; K60, K107 (held H-M80) | J7, J29, OA7 |
| T76 | covered | `command:admission` (K100, K101) | J4, J29, OA4 |
| T77 | retired-with-code | K58 | J2, J29, OA2 |
| T78 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T79 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T80 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T81 | retired-with-code | K78 | J1, J29 |
| T82 | covered | `command:admission` (K55, K100, K102) | J2, J4, J29, OA2, OA4 |
| T83 | covered | `command:admission` (K53) | J2, J29, OA2 |
| T84 | retired-with-code | K58 | J2, J29, OA2 |
| T85 | gap | `design`; K76 (held H-M80) | J7, J29, OA7 |
| T86 | covered | `command:admission` (K104, K105) | J4, J29, OA4 |
| T87 | covered | `command:admission` (K103, K105) | J4, J29, OA4 |
| T88 | gap | `design`; K72, K109, K112, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T89 | retired-with-code | K67 | J7, J29, OA2 |
| T90 | gap | `design`; K60, K61, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T91 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T92 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T93 | retired-with-code | K110 | J2, J29, OA2 |
| T94 | retired-with-code | K62, K110 | J2, J7, J29, OA2 |
| T95 | retired-with-code | K58, K92 | J2, J3, J29, OA2 |
| T96 | retired-with-code | K6 to K47, K97 | J1, J2, J6, J7, J29, OA2, OA6 |
| T97 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K128 to K132 | J33 |
| T98 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132, K191 | J33 |
| T99 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K128 to K132 | J33 |
| T100 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T101 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T102 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/support/git-template.mjs` (`gitFixture`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T103 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T104 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T105 | covered | `command:branch-cleanup`, the candidate helper of K128 | J33 |
| T106 | covered | `command:branch-cleanup`, the candidate helper of K128 to K129, K191 | J33 |
| T107 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T108 | covered | `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132 | J33 |
| T109 | covered | `command:branch-cleanup`, `command:session`, `command:github-repository-policy`, the candidate helper of K129 to K133 | J33 |
| T110 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/confirm-frame-eval.mjs` (`parseCapture`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T111 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/confirm-frame-eval.mjs` (`classifyPair`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T112 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/confirm-frame-eval.mjs` (`sanitizeCapture`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T113 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/confirm-frame-eval.mjs` (`unionIntervalMs`, `verifySessionContinuity`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T114 | covered | `command:integrate`, `command:branch-cleanup`, `command:session`, `command:integrate-paths`, the candidate helper of K129 to K132, K138, K192 to K193 | J33 |
| T115 | covered | `command:integrate`, the candidate helper of K139 | J33 |
| T116 | covered | `command:integrate`, `command:branch-cleanup` and `command:session`; the mark becomes `open` | J33, AU34 |
| T117 | covered | `command:integrate-paths`, `command:integrate`, the candidate helper of K135, K138, K192 | J33 |
| T118 | covered | `command:integrate-paths`, `command:integrate`, the candidate helper of K135, K192 to K193 | J33 |
| T119 | covered | `command:integrate`, `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132, K138 | J33 |
| T120 | covered | `command:integrate`, the candidate helper of K138 to K139 | J33 |
| T121 | covered | `command:integrate`, `command:integrate-paths`, the candidate helper of K135, K138 | J33 |
| T122 | covered | `command:integrate`, `command:branch-cleanup`, `command:session`, the candidate helper of K129 to K132, K138 | J33 |
| T123 | covered | `command:integrate`, the candidate helper of K136 | J33 |
| T124 | covered | `command:integrate`, `command:integrate-paths`, the candidate helper of K135 to K136, K192 to K193 | J33 |
| T125 | covered | `command:integrate`, `command:github-repository-policy`, the candidate helper of K133, K138 | J33 |
| T126 | covered | `command:integrate`, the candidate helper of K138 | J33 |
| T127 | gap | `design`; K200 to K221 (held H-M79, held H-M81) | J8, J29, OA8 |
| T128 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout `.agents/skills/`; the `osgk-*` skills' `SKILL.md` front matter), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T129 | gap | `design`; K60, K61, K112 (held H-M80) | J7, J29, OA7 |
| T130 | gap | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T131 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (No kit module is imported. The test defines `transfer` itself (`external-advisory-publicat), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T132 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (As T131 (the test's own `transfer`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T133 | retired-with-code | K84 | J2, J29, OA2 |
| T134 | gap | `design`; K93, kept as runtime guards (held H-M80) | J7, J29, OA7 |
| T135 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/support/git-isolation.mjs`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T136 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout `tests/*.mjs` (a text scan); `tests/support/git-isolation.mjs`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T137 | gap | `design`; K112 (held H-M80) | J7, J29, OA7 |
| T138 | retired-with-code | K237 to K241 | J2, J29, OA2 |
| T139 | covered | `command:admission` (K99) | J4, J29, OA4 |
| T140 | covered | `command:github-repository-policy`, the candidate helper of K133 | J33 |
| T141 | covered | `command:github-repository-policy`, the candidate helper of K134 | J33 |
| T142 | gap | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T143 | gap | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T144 | gap | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T145 | covered | `command:session` (K144) | J18, J30, OA18 |
| T146 | covered | `command:session` (K145) | J18, J30, OA18 |
| T147 | covered | `command:worktree` (K149) | J18, J30, OA18 |
| T148 | covered | `command:session`, `command:worktree` (K144, K149) | J18, J30, OA18 |
| T149 | covered | `command:worktree`, the candidate helper of K146 | J33 |
| T150 | covered | `command:worktree` (K149) | J18, J30, OA18 |
| T151 | covered | `command:worktree` (K149) | J18, J30, OA18 |
| T152 | covered | `command:worktree`, the candidate helper of K147 | J33 |
| T153 | covered | `command:worktree`, the candidate helper of K147 | J33 |
| T154 | covered | `command:worktree` (K147, K226, K227) | J18, J30, J33, OA18 |
| T155 | covered | `command:worktree`, the candidate helper of K146 to K147 | J33 |
| T156 | covered | `command:worktree`, the candidate helper of K147 | J33 |
| T157 | covered | `command:worktree` (K148, K149) | J18, J30, OA18 |
| T158 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Git itself; no kit module is called in the body (`governed-workspace.test.mjs:276-309`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T159 | covered | `command:worktree`, held H-M79 (K117, K149, K226, K227) | J6, J18, J29, OA6, OA18 |
| T160 | covered | `command:worktree` (K149, K226, K227) | J18, J30, OA18 |
| T161 | covered | `command:worktree` (K150) | J18, J30, OA18 |
| T162 | covered | `command:session`, `command:worktree` (K145, K150) | J18, J30, OA18 |
| T163 | covered | `command:worktree` (K150) | J18, J30, OA18 |
| T164 | covered | `command:worktree` (K149) | J18, J30, OA18 |
| T165 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`validatePreregistration`); data `guidance-evalua), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T166 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`classifyCandidate`); data `guidance-evaluation-f), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T167 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`createProjectionSet`, `CONDITIONS`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T168 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`aggregateCompleteMatrix`, `bindTrialScore`, `sha), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T169 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`assertVisibility`, `observeVerifyBoundary`, `ren), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T170 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`freshSessionCommand`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T171 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (`tests/guidance-evaluation-harness.mjs` (`compareEvaluatorCalibration`); data `guidance-ev), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T172 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/host-test-lock.mjs` (`acquireHostTestLock`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T173 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/host-test-lock.mjs` (`acquireHostTestLock`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T174 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The scripts `scripts/test-rules.mjs` (`runTests`, `tierOptions`), `scripts/host-test-lock.), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T175 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout `improvements/`; the packets' `improvement.md`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T176 | gap | `design`: each checks the text of a kit standard or skill that the v2 instruction files replace, and no draft names a check of instruction text | J31 |
| T177 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout `improvements/archive/2026-08-12-evaluated-writing-quality/`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T178 | covered | `command:integration-check`, the candidate helper of K140 | J33 |
| T179 | covered | `command:integration-check`, the candidate helper of K141 | J33 |
| T180 | covered | `command:integration-check`, the candidate helper of K141 | J33 |
| T181 | covered | `command:integration-check`, the candidate helper of K140 to K141 | J33 |
| T182 | covered | `command:integration-check`, the candidate helper of K141 | J33 |
| T183 | covered | `command:integration-check`, the candidate helper of K141 | J33 |
| T184 | covered | `command:integration-check`, the candidate helper of K140, K143 | J33 |
| T185 | covered | `command:integration-check`, the candidate helper of K141 | J33 |
| T186 | covered | `command:integration-check`, the candidate helper of K141 to K142, K194 | J33 |
| T187 | covered | `command:openspec-archive-rehearsal` (K114) | J10, J29, OA10 |
| T188 | covered | `command:openspec-archive-rehearsal` (K114) | J10, J29, OA10 |
| T189 | covered | `command:openspec-archive-rehearsal` (K114) | J10, J29, OA10 |
| T190 | covered | `command:openspec-archive-rehearsal` (K114) | J10, J29, OA10 |
| T191 | retired-with-code | K115 | J11, J29, OA11 |
| T192 | retired-with-code | K115 | J11, J29, OA11 |
| T193 | retired-with-code | K115 | J11, J29, OA11 |
| T194 | retired-with-code | K115 | J11, J29, OA11 |
| T195 | retired-with-code | K115 | J11, J29, OA11 |
| T196 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T197 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T198 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T199 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T200 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T201 | covered | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K123, K124, K242) | J9, J29, J33, OA9 |
| T202 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T203 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T204 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T205 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 to K247 | J33 |
| T206 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T207 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T208 | covered | `command:openspec-archive-rehearsal`, `command:integration-check`, the candidate helper of K141, K242 | J33 |
| T209 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T210 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K243 | J33 |
| T211 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 to K243 | J33 |
| T212 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T213 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T214 | covered | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K123, K124, K243 to K245) | J9, J29, J33, OA9 |
| T215 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T216 | covered | `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K124, K242 to K245) | J9, J29, J33, OA9 |
| T217 | covered | `command:integration-check`, `command:openspec-archive-rehearsal`, `command:openspec-preflight` (K124, K142, K242) | J9, J29, J33, OA9 |
| T218 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T219 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 to K247 | J33 |
| T220 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T221 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T222 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T223 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 to K247 | J33 |
| T224 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T225 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K242 | J33 |
| T226 | covered | `command:openspec-archive-rehearsal`, the candidate helper of K245 | J33 |
| T227 | covered | `command:openspec-archive` (`drafts/complete.md:259`), which relies on the OpenSpec archive behaviour these tests pin | J31 |
| T228 | covered | `command:openspec-archive` (`drafts/complete.md:259`), which relies on the OpenSpec archive behaviour these tests pin | J31 |
| T229 | covered | `command:openspec-archive` (`drafts/complete.md:259`), which relies on the OpenSpec archive behaviour these tests pin | J31 |
| T230 | covered | `command:openspec-archive` (`drafts/complete.md:259`), which relies on the OpenSpec archive behaviour these tests pin | J31 |
| T231 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230 | J33 |
| T232 | covered | `command:openspec-preflight`, the candidate helper of K232 | J33 |
| T233 | covered | `command:openspec-preflight`, the candidate helper of K229 | J33 |
| T234 | covered | `command:openspec-preflight`, the candidate helper of K230 | J33 |
| T235 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230, K232 to K235 | J33 |
| T236 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230, K232 to K235 | J33 |
| T237 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230, K232 to K235 | J33 |
| T238 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230, K232 to K235 | J33 |
| T239 | covered | `command:openspec-preflight`, the candidate helper of K229 to K230, K232 to K235 | J33 |
| T240 | covered | `command:worktree`, `command:openspec-preflight`, the candidate helper of K146, K229 to K230, K232 to K235 | J33 |
| T241 | covered | `command:openspec-preflight` (K121) | J9, J29, OA9 |
| T242 | covered | `command:openspec-preflight` (K123, K124) | J9, J29, OA9 |
| T243 | covered | `command:openspec-preflight` (K122) | J9, J29, OA9 |
| T244 | gap | `design`; K113 (held H-M80) | J7, J29, OA7 |
| T245 | covered | `command:openspec-preflight` (K124) | J9, J29, OA9 |
| T246 | covered | `command:openspec-preflight` (K121 to K123) | J9, J29, OA9 |
| T247 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/osgk-release-bundle.mjs` (`SUPPORTED_COMPATIBILITY_TAGS`, `SUPPORTED_P), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T248 | gap | `design`; K206 (held H-M81) | J8, J29, OA8 |
| T249 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/release.mjs` (`publishCandidate`, `publicationConfirmed`, `verifyPubli), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T250 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/release.mjs` (`calculateReleaseSuggestions`, `suggestReleaseTags`, `se), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T251 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/release.mjs` (`main`, `prepareCanonicalSource`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T252 | gap | `design`; K1 | J6, J29, OA6 |
| T253 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/osgk-release-bundle.mjs` (`tarOwnershipArguments`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T254 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/osgk-release-bundle.mjs` (`buildReleaseBundle`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T255 | gap | `design`; K189 | J30, J33 |
| T256 | gap | `design`; K220 (held H-M79) | J8, J29, OA8 |
| T257 | gap | `design`; K201 (held H-M81) | J8, J29, OA8 |
| T258 | gap | `design`; K205, K206 (held H-M81) | J8, J29, OA8 |
| T259 | gap | `design`; K202, K204 (held H-M81) | J8, J29, OA8 |
| T260 | gap | `design`; K200, K204, K217 (held H-M81) | J8, J29, OA8 |
| T261 | gap | `design`; K201 to K203 (held H-M81) | J8, J29, OA8 |
| T262 | gap | `design`; K216 (held H-M81) | J8, J29, OA8 |
| T263 | gap | `design`; K207, K213 (held H-M81) | J8, J29, OA8 |
| T264 | gap | `design`; K60, K61, K207 to K209 (held H-M80, held H-M81) | J7, J8, J29, OA7, OA8 |
| T265 | gap | `design`; K207, K209 (held H-M81) | J8, J29, OA8 |
| T266 | gap | `design`; K213 (held H-M81) | J8, J29, OA8 |
| T267 | gap | `design`; K213, K214 (held H-M81) | J8, J29, OA8 |
| T268 | gap | `design`; K207, K213 (held H-M81) | J8, J29, OA8 |
| T269 | gap | `design`; K200, K213, K219 (held H-M81) | J8, J29, OA8 |
| T270 | gap | `design`; K213, K216 (held H-M81) | J8, J29, OA8 |
| T271 | gap | `design`; K221 (held H-M81) | J8, J29, OA8 |
| T272 | gap | `design`; K201 (held H-M81) | J8, J29, OA8 |
| T273 | retired-with-code | K62 | J7, J29, OA2 |
| T274 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T275 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T276 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T277 | gap | `design`; K5 (held H-M76) | J2, J29, OA2 |
| T278 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T279 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T280 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T281 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T282 | retired-with-code | K6 to K47 | J1, J2, J6, J29, OA2, OA6 |
| T283 | gap | `design`; K1 to K4 (held H-M75, held H-M79) | J5, J6, J29, OA5, OA6 |
| T284 | gap | `design`; K1 to K4 (held H-M75, held H-M79) | J5, J6, J29, OA5, OA6 |
| T285 | gap | `design`; K1 to K4, K118 (held H-M75, held H-M79) | J5, J6, J29, OA5, OA6 |
| T286 | gap | `design`; K228 (held H-M79) | J8, J29, OA8 |
| T287 | gap | `design`; K228, K231 (held H-M79) | J8, J29, OA8 |
| T288 | covered | `command:openspec-preflight`, held H-M79 (K228, K230) | J8, J29, J33, OA8 |
| T289 | gap | `design`; K228, K231 (held H-M79) | J8, J29, OA8 |
| T290 | gap | `design`; K231 (held H-M79) | J8, J29, OA8 |
| T291 | gap | `design`; K116, K228 (held H-M79) | J6, J8, J29, OA6, OA8 |
| T292 | gap | `design`; K117 (held H-M79) | J6, J29, OA6 |
| T293 | gap | `design`; K117 (held H-M79) | J6, J29, OA6 |
| T294 | gap | `design`; K117 (held H-M79) | J6, J29, OA6 |
| T295 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/pre-integration-check.mjs` (`selectSuite`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T296 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/pre-integration-check.mjs` (`selectSuite`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T297 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/pre-integration-check.mjs` (`selectSuite`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T298 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout: `roadmaps/`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T299 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout: `roadmaps/archive/`), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T300 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (Repository layout: `roadmaps/archive/` (Markdown links)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T301 | covered | `command:session` (K151, K152) | J18, J30, OA18 |
| T302 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T303 | covered | `command:reviewer-dispatch`, the candidate helper of K155 | J33 |
| T304 | covered | `command:session` (K152, K165) | J18, J30, OA18 |
| T305 | covered | `command:session` (K152) | J18, J30, OA18 |
| T306 | covered | `command:session` (K152) | J18, J30, OA18 |
| T307 | covered | `command:reviewer-dispatch`, the candidate helper of K181 | J33 |
| T308 | covered | `command:reviewer-dispatch`, `command:session` (K152, K181, K182, K186) | J18, J30, J33, OA18 |
| T309 | covered | `command:reviewer-dispatch`, `command:session` (K152, K186) | J18, J30, J33, OA18 |
| T310 | covered | `command:session` (K152) | J18, J30, OA18 |
| T311 | covered | `command:reviewer-dispatch`, `command:session` (K152, K182) | J18, J30, J33, OA18 |
| T312 | covered | `command:session` (K152) | J18, J30, OA18 |
| T313 | covered | `command:session` (K164, K165) | J18, J30, OA18 |
| T314 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T315 | covered | `command:reviewer-dispatch`, the candidate helper of K182 | J33 |
| T316 | covered | `command:session` (K152) | J18, J30, OA18 |
| T317 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T318 | covered | `command:session` (K152, K165, K224, K225) | J18, J30, OA18 |
| T319 | covered | `command:reviewer-dispatch`, the candidate helper of K182 | J33 |
| T320 | covered | `command:model-roles` (K156) | J18, J30, OA18 |
| T321 | covered | `command:session` (K157) | J18, J30, OA18 |
| T322 | covered | `command:session` (K158) | J18, J30, OA18 |
| T323 | covered | `command:session` (K158) | J18, J30, OA18 |
| T324 | covered | `command:session` (K158) | J18, J30, OA18 |
| T325 | covered | `command:model-roles`, the candidate helper of K159, K161 | J33 |
| T326 | covered | `command:model-roles`, the candidate helper of K161 | J33 |
| T327 | covered | `command:model-roles`, the candidate helper of K159, K161 | J33 |
| T328 | covered | `command:session` (K162) | J13, J30, OA13 |
| T329 | covered | `command:model-roles`, the candidate helper of K159, K161 | J33 |
| T330 | covered | `command:model-roles`, the candidate helper of K159 | J33 |
| T331 | covered | `command:model-roles`, the candidate helper of K159 | J33 |
| T332 | covered | `command:model-roles`, the candidate helper of K159 | J33 |
| T333 | covered | `command:model-roles`, `command:session` (K159, K161, K162) | J13, J30, J33, OA13 |
| T334 | covered | `command:session` (K152) | J18, J30, OA18 |
| T335 | covered | `command:model-roles`, held H-M81 (K159, K160) | J8, J30, J33, OA8 |
| T336 | covered | `command:session` (K152) | J18, J30, OA18 |
| T337 | covered | `command:session` (K152) | J18, J30, OA18 |
| T338 | covered | `command:reviewer-dispatch`, `command:session` (K183 to K185) | J13, J30, J33, OA13 |
| T339 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T340 | covered | `command:session` (K153) | J13, J30, OA13 |
| T341 | covered | `command:session` (K153, K154) | J13, J30, J33, OA13 |
| T342 | covered | `command:session` (K153, K154) | J13, J30, J33, OA13 |
| T343 | covered | `command:session` (K152) | J18, J30, OA18 |
| T344 | covered | `command:session` (K152) | J18, J30, OA18 |
| T345 | covered | `command:session` (K152) | J18, J30, OA18 |
| T346 | covered | `command:session` (K152) | J18, J30, OA18 |
| T347 | covered | `command:session` (K152) | J18, J30, OA18 |
| T348 | covered | `command:session` (K152) | J18, J30, OA18 |
| T349 | covered | `command:session` (K152) | J18, J30, OA18 |
| T350 | covered | `command:session` (K152) | J18, J30, OA18 |
| T351 | covered | `command:session` (K152) | J18, J30, OA18 |
| T352 | covered | `command:session` (K177, K178) | J13, J18, J30, OA13, OA18 |
| T353 | covered | `command:session` (K152, K163, K169, K177, K179) | J13, J14, J18, J30, OA13, OA14, OA18 |
| T354 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T355 | covered | `command:session` (K152) | J18, J30, OA18 |
| T356 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T357 | covered | `command:session` (K152) | J18, J30, OA18 |
| T358 | covered | `command:session` (K152, K224, K225) | J18, J30, OA18 |
| T359 | covered | `command:session` (K152) | J18, J30, OA18 |
| T360 | covered | `command:session` (K152) | J18, J30, OA18 |
| T361 | covered | `command:session` (K152) | J18, J30, OA18 |
| T362 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T363 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T364 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T365 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T366 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T367 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T368 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T369 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T370 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T371 | covered | `command:session` (K166, K224, K225) | J18, J30, OA18 |
| T372 | covered | `command:session` (K152) | J18, J30, OA18 |
| T373 | covered | `command:session` (K152) | J18, J30, OA18 |
| T374 | covered | `command:session` (K152) | J18, J30, OA18 |
| T375 | covered | `command:session` (K177, K180) | J13, J18, J30, OA13, OA18 |
| T376 | covered | `command:session` (K177, K179) | J13, J14, J30, OA13, OA14 |
| T377 | covered | `command:session` (K177, K180) | J13, J18, J30, OA13, OA18 |
| T378 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T379 | covered | `command:session` (K177, K180) | J13, J18, J30, OA13, OA18 |
| T380 | covered | `command:session` (K152, K177, K180) | J13, J18, J30, OA13, OA18 |
| T381 | covered | `command:session` (K162) | J13, J30, OA13 |
| T382 | covered | `command:reviewer-dispatch`, the candidate helper of K185 | J33 |
| T383 | covered | `command:reviewer-dispatch`, the candidate helper of K185 | J33 |
| T384 | covered | `command:reviewer-dispatch`, the candidate helper of K185 | J33 |
| T385 | covered | `command:session` (K152) | J18, J30, OA18 |
| T386 | covered | `command:reviewer-dispatch`, `command:session` (K152, K185) | J18, J30, J33, OA18 |
| T387 | covered | `command:session` (K152) | J18, J30, OA18 |
| T388 | covered | `command:session` (K152) | J18, J30, OA18 |
| T389 | covered | `command:session` (K152) | J18, J30, OA18 |
| T390 | covered | `command:session` (K152) | J18, J30, OA18 |
| T391 | covered | `command:reviewer-dispatch`, `command:session` (K152, K182, K185) | J18, J30, J33, OA18 |
| T392 | covered | `command:session` (K152) | J18, J30, OA18 |
| T393 | covered | `command:reviewer-dispatch`, `command:session` (K152, K185) | J18, J30, J33, OA18 |
| T394 | covered | `command:session` (K224, K225) | J18, J30, OA18 |
| T395 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T396 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T397 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T398 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T399 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T400 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T401 | covered | `command:target-creation-check`, the candidate helper of K126 | J33 |
| T402 | covered | `command:target-creation-check`, the candidate helper of K126, K195 | J33 |
| T403 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T404 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T405 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T406 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T407 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T408 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T409 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T410 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`checkTestRules`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T411 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`parseBaseLimits`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T412 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`fileLimit`, `groupTimeout`, `BUDGETS`, `TIMEOUT_FACT), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T413 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`evaluateTimings`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T414 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`evaluateTimings`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T415 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`evaluateTimings`, `BUDGETS`, `TIMEOUT_FACTOR`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T416 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`selectRunnable`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| T417 | gap | `outside-conversion`; the test checks this repository's own tooling or layout (The script `scripts/test-rules.mjs` (`failureLines`)), which `.openspec-kit/distribution.txt` does not ship | J33 |
| X46 | no-behaviour | `facts.mjs#observationValue` returns one observation's value, a lookup with no rule or reading (`code-exports.md`, X46) | J33 |
| X122 | no-behaviour | `yaml.mjs#renderReadableYaml` renders a map as quoted YAML; `lib/session-handoff/profiles.mjs` uses it (`code-exports.md`, X122) | J33 |
| X144 | no-behaviour | `pi-bundled-source.mjs#default` is not an export; the text sits inside the string `ENTRY_TEXT` (`pi-bundled-source.mjs:10`) | J33 |

## Undecided

None. Every row that needs a home has one.
