# Units to account for (roadmap item A4b)

Collected by `openspec/changes/adopt-remaining-drafts/bin/adopt.mjs units` from the text at `03d40b79c0b5e0035c346fa69cc1e0c691c6d2af`, this change's base. Never edited by hand.

Counts: 75 draft items and template files (DI), 224 held items (HI), 433 mentions of A4b (MN), and the hunks in `hunks.md` (HK).

## Ledgers and catalogue segments

| Name | From | To | Applies to | Hunks | Checker: problems | of which "not in ledger" |
|---|---|---|---|---|---|---|
| planning | `64424a6f` | `03d40b79` | the planning ledger | 10 | 7 | 7 |
| frame | `64424a6f` | `03d40b79` | the frame ledger | 104 | 17 | 17 |
| change | `64424a6f` | `03d40b79` | the change ledger | 8 | 2 | 2 |
| review | `9fd9aedd` | `03d40b79` | the review ledger | 41 | 1 | 1 |
| execute | `d4fadebb` | `03d40b79` | the execute ledger | 40 | 3 | 3 |
| complete | `d359e0e3` | `03d40b79` | the complete ledger | 11 | 1 | 1 |
| seg1 | `2a15af7a` | `137ebaa3` | routing | 95 | — | — |
| seg2 | `137ebaa3` | `9c653ade` | routing, sessions | 34 | — | — |
| seg3 | `9c653ade` | `03d40b79` | routing, sessions, mechanics | 28 | — | — |

## Draft items

| Unit | File | Section | Item | Lines |
|---|---|---|---|---|
| DI-1 | `drafts/review.md` | Actions | `review.planning` | 95 |
| DI-2 | `drafts/review.md` | Actions | `review.delivery` | 59 |
| DI-3 | `drafts/review.md` | Actions | `review.worker` | 34 |
| DI-4 | `drafts/review.md` | Actions | `review.dispose` | 90 |
| DI-5 | `drafts/review.md` | Information | `change-ledger` | 51 |
| DI-6 | `drafts/review.md` | Information | `idea-ledger` | 42 |
| DI-7 | `drafts/review.md` | Commands | `execution-stop` | 17 |
| DI-8 | `drafts/execute.md` | Actions | `change.execute` | 69 |
| DI-9 | `drafts/execute.md` | Actions | `execute.worker` | 36 |
| DI-10 | `drafts/execute.md` | Rules | `evidence.live-behaviour-check` | 29 |
| DI-11 | `drafts/complete.md` | Actions | `change.complete` | 111 |
| DI-12 | `drafts/complete.md` | Rules | `recovery.mechanical-resolution` | 22 |
| DI-13 | `drafts/complete.md` | Rules | `recovery.spec-restoration` | 19 |
| DI-14 | `drafts/complete.md` | Rules | `recovery.archived-change` | 22 |
| DI-15 | `drafts/complete.md` | Information | `change-ledger` | 53 |
| DI-16 | `drafts/complete.md` | Commands | `integration-check` | 17 |
| DI-17 | `drafts/complete.md` | Commands | `openspec-archive` | 17 |
| DI-18 | `drafts/routing.md` | Preamble | `follow-ups` | 77 |
| DI-19 | `drafts/routing.md` | Preamble | `open-items` | 24 |
| DI-20 | `drafts/routing.md` | Actions | `idea.intent` | 36 |
| DI-21 | `drafts/routing.md` | Rules | `routing.owner-messages` | 36 |
| DI-22 | `drafts/routing.md` | Rules | `routing.feedback` | 28 |
| DI-23 | `drafts/routing.md` | Rules | `routing.working-mode` | 41 |
| DI-24 | `drafts/routing.md` | Rules | `routing.target` | 41 |
| DI-25 | `drafts/routing.md` | Rules | `routing.entry-action` | 42 |
| DI-26 | `drafts/routing.md` | Rules | `routing.primary-idea-first` | 31 |
| DI-27 | `drafts/routing.md` | Rules | `routing.close-with-a-trace` | 66 |
| DI-28 | `drafts/routing.md` | Rules | `routing.follow-up-outcomes` | 39 |
| DI-29 | `drafts/routing.md` | Rules | `routing.focus` | 41 |
| DI-30 | `drafts/routing.md` | Rules | `routing.focus-reminder` | 19 |
| DI-31 | `drafts/routing.md` | Information | `follow-ups` | 76 |
| DI-32 | `drafts/routing.md` | Information | `idea-ledger` | 5 |
| DI-33 | `drafts/routing.md` | Facts | `follow-ups.open` | 17 |
| DI-34 | `drafts/routing.md` | Commands | `follow-up` | 37 |
| DI-35 | `drafts/routing.md` | Commands | `session-label` | 37 |
| DI-36 | `drafts/routing.md` | Adapter | `A1` | 4 |
| DI-37 | `drafts/routing.md` | Adapter | `A2` | 17 |
| DI-38 | `drafts/routing.md` | Adapter | `A3` | 4 |
| DI-39 | `drafts/routing.md` | Adapter | `A4` | 11 |
| DI-40 | `drafts/routing.md` | Adapter | `A5` | 4 |
| DI-41 | `drafts/routing.md` | Adapter | `A6` | 4 |
| DI-42 | `drafts/routing.md` | Adapter | `A7` | 4 |
| DI-43 | `drafts/sessions.md` | Rules | `sessions.planner` | 23 |
| DI-44 | `drafts/sessions.md` | Rules | `sessions.planner-session` | 40 |
| DI-45 | `drafts/sessions.md` | Rules | `sessions.route-kinds` | 52 |
| DI-46 | `drafts/sessions.md` | Rules | `sessions.context` | 53 |
| DI-47 | `drafts/sessions.md` | Rules | `sessions.owner-questions` | 38 |
| DI-48 | `drafts/sessions.md` | Rules | `sessions.launches` | 66 |
| DI-49 | `drafts/sessions.md` | Rules | `sessions.from-a-follow-up` | 29 |
| DI-50 | `drafts/sessions.md` | Rules | `sessions.waiting` | 34 |
| DI-51 | `drafts/sessions.md` | Rules | `sessions.orchestration` | 34 |
| DI-52 | `drafts/sessions.md` | Rules | `sessions.cleanup` | 57 |
| DI-53 | `drafts/sessions.md` | Rules | `sessions.another-repository` | 27 |
| DI-54 | `drafts/sessions.md` | Commands | `session` | 157 |
| DI-55 | `drafts/sessions.md` | Harness adapters | `Pi` | 36 |
| DI-56 | `drafts/sessions.md` | Harness adapters | `Claude` | 25 |
| DI-57 | `drafts/sessions.md` | Harness adapters | `Paseo` | 62 |
| DI-58 | `drafts/templates/change-ledger/acceptance.md` | (file) | (whole file) | 31 |
| DI-59 | `drafts/templates/change-ledger/blocker.md` | (file) | (whole file) | 34 |
| DI-60 | `drafts/templates/change-ledger/completion.md` | (file) | (whole file) | 38 |
| DI-61 | `drafts/templates/change-ledger/evidence.md` | (file) | (whole file) | 38 |
| DI-62 | `drafts/templates/change-ledger/review-disposition.md` | (file) | (whole file) | 38 |
| DI-63 | `drafts/templates/change-ledger/review.md` | (file) | (whole file) | 40 |
| DI-64 | `drafts/templates/change/tasks.md` | (file) | (whole file) | 22 |
| DI-65 | `drafts/templates/examples/change-ledger-run.md` | (file) | (whole file) | 425 |
| DI-66 | `drafts/templates/examples/change-ledger/acceptance.md` | (file) | (whole file) | 39 |
| DI-67 | `drafts/templates/examples/change-ledger/completion.md` | (file) | (whole file) | 41 |
| DI-68 | `drafts/templates/examples/change-ledger/evidence.md` | (file) | (whole file) | 41 |
| DI-69 | `drafts/templates/examples/change-ledger/review-disposition.md` | (file) | (whole file) | 42 |
| DI-70 | `drafts/templates/examples/change-ledger/review.md` | (file) | (whole file) | 65 |
| DI-71 | `drafts/templates/examples/idea-ledger-run.md` | (file) | (whole file) | 266 |
| DI-72 | `drafts/templates/examples/idea-ledger/review.md` | (file) | (whole file) | 43 |
| DI-73 | `drafts/templates/examples/timeline.md` | (file) | (whole file) | 40 |
| DI-74 | `drafts/templates/idea-ledger/review-disposition.md` | (file) | (whole file) | 38 |
| DI-75 | `drafts/templates/idea-ledger/review.md` | (file) | (whole file) | 39 |

## Held items

One unit for each line of a mapping file that defines a held or carried item. A range is one unit.

| Unit | Mapping file | Line | Item | Marked |
|---|---|---|---|---|
| HI-1 | `drafts/review.mapping.md` | 122 | H-R1 |  |
| HI-2 | `drafts/review.mapping.md` | 123 | H-R2 |  |
| HI-3 | `drafts/review.mapping.md` | 124 | H-R3 |  |
| HI-4 | `drafts/review.mapping.md` | 125 | H-R5 |  |
| HI-5 | `drafts/review.mapping.md` | 126 | H-R7 |  |
| HI-6 | `drafts/review.mapping.md` | 127 | H-I1 |  |
| HI-7 | `drafts/review.mapping.md` | 128 | H-I2 |  |
| HI-8 | `drafts/review.mapping.md` | 129 | H-I3 |  |
| HI-9 | `drafts/review.mapping.md` | 130 | H-I4 |  |
| HI-10 | `drafts/review.mapping.md` | 131 | H-T1–H-T6 |  |
| HI-11 | `drafts/review.mapping.md` | 132 | H-C1 |  |
| HI-12 | `drafts/review.mapping.md` | 133 | H-K1 |  |
| HI-13 | `drafts/review.mapping.md` | 134 | H-K2 |  |
| HI-14 | `drafts/review.mapping.md` | 135 | H-K3 |  |
| HI-15 | `drafts/review.mapping.md` | 136 | H-K4 |  |
| HI-16 | `drafts/review.mapping.md` | 137 | H-K5 |  |
| HI-17 | `drafts/review.mapping.md` | 138 | H-K6 |  |
| HI-18 | `drafts/review.mapping.md` | 139 | H-K7 |  |
| HI-19 | `drafts/review.mapping.md` | 140 | H-K8 |  |
| HI-20 | `drafts/execute.mapping.md` | 59 | H-R1 |  |
| HI-21 | `drafts/execute.mapping.md` | 60 | H-R2 |  |
| HI-22 | `drafts/execute.mapping.md` | 61 | H-R3 |  |
| HI-23 | `drafts/execute.mapping.md` | 62 | H-R4 |  |
| HI-24 | `drafts/execute.mapping.md` | 63 | H-I1 |  |
| HI-25 | `drafts/execute.mapping.md` | 64 | H-I2 |  |
| HI-26 | `drafts/execute.mapping.md` | 65 | H-I3 |  |
| HI-27 | `drafts/execute.mapping.md` | 66 | H-F1 |  |
| HI-28 | `drafts/execute.mapping.md` | 67 | H-I4 |  |
| HI-29 | `drafts/execute.mapping.md` | 68 | H-T1–H-T6 |  |
| HI-30 | `drafts/execute.mapping.md` | 69 | H-K12 |  |
| HI-31 | `drafts/execute.mapping.md` | 70 | H-K9 |  |
| HI-32 | `drafts/execute.mapping.md` | 71 | H-K10 |  |
| HI-33 | `drafts/execute.mapping.md` | 72 | H-K11 |  |
| HI-34 | `drafts/execute.mapping.md` | 73 | H-K13 |  |
| HI-35 | `drafts/complete.mapping.md` | 65 | H-F1 |  |
| HI-36 | `drafts/complete.mapping.md` | 66 | H-K1 |  |
| HI-37 | `drafts/complete.mapping.md` | 67 | H-K2 |  |
| HI-38 | `drafts/complete.mapping.md` | 68 | H-K3 |  |
| HI-39 | `drafts/complete.mapping.md` | 69 | H-K4 |  |
| HI-40 | `drafts/complete.mapping.md` | 70 | H-I1 |  |
| HI-41 | `drafts/complete.mapping.md` | 71 | H-I2 |  |
| HI-42 | `drafts/complete.mapping.md` | 72 | H-I3 |  |
| HI-43 | `drafts/complete.mapping.md` | 73 | H-D1 |  |
| HI-44 | `drafts/complete.mapping.md` | 74 | H-D2 |  |
| HI-45 | `drafts/complete.mapping.md` | 75 | H-E1 |  |
| HI-46 | `drafts/complete.mapping.md` | 76 | H-E2 |  |
| HI-47 | `drafts/complete.mapping.md` | 77 | H-T1 to H-T6 |  |
| HI-48 | `drafts/complete.mapping.md` | 78 | H-T7 |  |
| HI-49 | `drafts/routing.mapping.md` | 176 | H-R1 |  |
| HI-50 | `drafts/routing.mapping.md` | 190 | H-R2 |  |
| HI-51 | `drafts/routing.mapping.md` | 195 | H-R3 |  |
| HI-52 | `drafts/routing.mapping.md` | 200 | H-R4 | withdrawn |
| HI-53 | `drafts/routing.mapping.md` | 201 | H-R5 |  |
| HI-54 | `drafts/routing.mapping.md` | 202 | H-R6 |  |
| HI-55 | `drafts/routing.mapping.md` | 212 | H-R7 |  |
| HI-56 | `drafts/routing.mapping.md` | 220 | H-R8 |  |
| HI-57 | `drafts/routing.mapping.md` | 226 | H-R9 |  |
| HI-58 | `drafts/routing.mapping.md` | 232 | H-R10 |  |
| HI-59 | `drafts/routing.mapping.md` | 236 | H-R11 |  |
| HI-60 | `drafts/routing.mapping.md` | 239 | H-R12 |  |
| HI-61 | `drafts/routing.mapping.md` | 240 | H-R13 |  |
| HI-62 | `drafts/routing.mapping.md` | 241 | H-R14 |  |
| HI-63 | `drafts/routing.mapping.md` | 246 | H-R15 |  |
| HI-64 | `drafts/routing.mapping.md` | 247 | H-R16 |  |
| HI-65 | `drafts/routing.mapping.md` | 248 | H-R17 |  |
| HI-66 | `drafts/routing.mapping.md` | 256 | H-R18 |  |
| HI-67 | `drafts/routing.mapping.md` | 261 | H-R19 |  |
| HI-68 | `drafts/routing.mapping.md` | 262 | H-R20 |  |
| HI-69 | `drafts/routing.mapping.md` | 271 | H-A6b-1 |  |
| HI-70 | `drafts/routing.mapping.md` | 272 | H-A6b-2 |  |
| HI-71 | `drafts/routing.mapping.md` | 273 | H-A6b-4 |  |
| HI-72 | `drafts/routing.mapping.md` | 274 | H-A6b-5 |  |
| HI-73 | `drafts/routing.mapping.md` | 275 | H-A6b-6 |  |
| HI-74 | `drafts/routing.mapping.md` | 276 | H-A4b-1 |  |
| HI-75 | `drafts/routing.mapping.md` | 277 | H-A4b-2 |  |
| HI-76 | `drafts/routing.mapping.md` | 278 | H-A4b-3 |  |
| HI-77 | `drafts/routing.mapping.md` | 279 | H-A4b-4 |  |
| HI-78 | `drafts/routing.mapping.md` | 280 | H-A4b-5 |  |
| HI-79 | `drafts/routing.mapping.md` | 287 | H-A4b-6 |  |
| HI-80 | `drafts/routing.mapping.md` | 313 | H-A6b-3 |  |
| HI-81 | `drafts/routing.mapping.md` | 314 | H-A6b-8 |  |
| HI-82 | `drafts/routing.mapping.md` | 320 | H-A1d-1 |  |
| HI-83 | `drafts/routing.mapping.md` | 326 | H-A6b-7 |  |
| HI-84 | `drafts/routing.mapping.md` | 332 | H-X1 | withdrawn |
| HI-85 | `drafts/routing.mapping.md` | 333 | H-X2 |  |
| HI-86 | `drafts/routing.mapping.md` | 334 | H-L1 |  |
| HI-87 | `drafts/routing.mapping.md` | 353 | C3-1 |  |
| HI-88 | `drafts/routing.mapping.md` | 354 | C3-2 |  |
| HI-89 | `drafts/routing.mapping.md` | 355 | C3-3 |  |
| HI-90 | `drafts/routing.mapping.md` | 356 | C3-4 |  |
| HI-91 | `drafts/sessions.mapping.md` | 158 | H-S1 |  |
| HI-92 | `drafts/sessions.mapping.md` | 173 | H-S2 |  |
| HI-93 | `drafts/sessions.mapping.md` | 190 | H-S3 |  |
| HI-94 | `drafts/sessions.mapping.md` | 196 | H-S4 |  |
| HI-95 | `drafts/sessions.mapping.md` | 205 | H-S5 |  |
| HI-96 | `drafts/sessions.mapping.md` | 214 | H-S6 |  |
| HI-97 | `drafts/sessions.mapping.md` | 223 | H-S7 |  |
| HI-98 | `drafts/sessions.mapping.md` | 232 | H-S8 |  |
| HI-99 | `drafts/sessions.mapping.md` | 241 | H-S9 |  |
| HI-100 | `drafts/sessions.mapping.md` | 250 | H-S10 |  |
| HI-101 | `drafts/sessions.mapping.md` | 259 | H-S11 |  |
| HI-102 | `drafts/sessions.mapping.md` | 269 | H-S12 |  |
| HI-103 | `drafts/sessions.mapping.md` | 279 | H-S13 |  |
| HI-104 | `drafts/sessions.mapping.md` | 288 | H-S14 |  |
| HI-105 | `drafts/sessions.mapping.md` | 302 | H-S15 |  |
| HI-106 | `drafts/sessions.mapping.md` | 316 | H-S16 |  |
| HI-107 | `drafts/sessions.mapping.md` | 340 | H-S17 |  |
| HI-108 | `drafts/sessions.mapping.md` | 349 | H-S18 |  |
| HI-109 | `drafts/sessions.mapping.md` | 363 | H-S19 |  |
| HI-110 | `drafts/sessions.mapping.md` | 369 | H-S20 |  |
| HI-111 | `drafts/sessions.mapping.md` | 375 | H-S21 |  |
| HI-112 | `drafts/sessions.mapping.md` | 403 | H-S22 |  |
| HI-113 | `drafts/sessions.mapping.md` | 417 | H-S23 |  |
| HI-114 | `drafts/sessions.mapping.md` | 434 | H-S24 |  |
| HI-115 | `drafts/sessions.mapping.md` | 467 | H-S25 |  |
| HI-116 | `drafts/sessions.mapping.md` | 498 | H-S26 |  |
| HI-117 | `drafts/sessions.mapping.md` | 520 | H-S27 |  |
| HI-118 | `drafts/sessions.mapping.md` | 531 | H-S28 |  |
| HI-119 | `drafts/sessions.mapping.md` | 555 | H-S29 |  |
| HI-120 | `drafts/sessions.mapping.md` | 598 | H-S30 |  |
| HI-121 | `drafts/sessions.mapping.md` | 910 | H-A6b-1 |  |
| HI-122 | `drafts/sessions.mapping.md` | 911 | H-A6b-2 |  |
| HI-123 | `drafts/sessions.mapping.md` | 912 | H-A6b-3 |  |
| HI-124 | `drafts/sessions.mapping.md` | 913 | H-A6b-4 |  |
| HI-125 | `drafts/sessions.mapping.md` | 914 | H-A6b-5 |  |
| HI-126 | `drafts/sessions.mapping.md` | 915 | H-A6b-6 |  |
| HI-127 | `drafts/sessions.mapping.md` | 916 | H-A6b-7 |  |
| HI-128 | `drafts/sessions.mapping.md` | 917 | H-A6b-8 |  |
| HI-129 | `drafts/sessions.mapping.md` | 918 | H-L1 |  |
| HI-130 | `drafts/sessions.mapping.md` | 919 | H-A4b-4 |  |
| HI-131 | `drafts/sessions.mapping.md` | 1000 | H-S1 to H-S30 |  |
| HI-132 | `drafts/sessions.mapping.md` | 1004 | H-S21 |  |
| HI-133 | `drafts/mechanics.mapping.md` | 9 | H-M1 to H-M64 |  |
| HI-134 | `drafts/mechanics.mapping.md` | 10 | H-M65 to H-M74 |  |
| HI-135 | `drafts/mechanics.mapping.md` | 11 | H-M75 to H-M85 |  |
| HI-136 | `drafts/mechanics.mapping.md` | 12 | H-M86 |  |
| HI-137 | `drafts/mechanics.mapping.md` | 20 | H-M1 | held |
| HI-138 | `drafts/mechanics.mapping.md` | 31 | H-M2 | held |
| HI-139 | `drafts/mechanics.mapping.md` | 42 | H-M3 | withdrawn |
| HI-140 | `drafts/mechanics.mapping.md` | 46 | H-M4 | withdrawn |
| HI-141 | `drafts/mechanics.mapping.md` | 50 | H-M5 | withdrawn |
| HI-142 | `drafts/mechanics.mapping.md` | 54 | H-M6 | held |
| HI-143 | `drafts/mechanics.mapping.md` | 65 | H-M7 | held |
| HI-144 | `drafts/mechanics.mapping.md` | 78 | H-M8 | held |
| HI-145 | `drafts/mechanics.mapping.md` | 87 | H-M9 | held |
| HI-146 | `drafts/mechanics.mapping.md` | 99 | H-M10 | held |
| HI-147 | `drafts/mechanics.mapping.md` | 110 | H-M11 | held |
| HI-148 | `drafts/mechanics.mapping.md` | 119 | H-M12 | held |
| HI-149 | `drafts/mechanics.mapping.md` | 128 | H-M13 | held |
| HI-150 | `drafts/mechanics.mapping.md` | 138 | H-M14 | held |
| HI-151 | `drafts/mechanics.mapping.md` | 145 | H-M15 | held |
| HI-152 | `drafts/mechanics.mapping.md` | 152 | H-M16 | withdrawn |
| HI-153 | `drafts/mechanics.mapping.md` | 156 | H-M17 | held |
| HI-154 | `drafts/mechanics.mapping.md` | 163 | H-M18 | held |
| HI-155 | `drafts/mechanics.mapping.md` | 170 | H-M19 | held |
| HI-156 | `drafts/mechanics.mapping.md` | 177 | H-M20 | held |
| HI-157 | `drafts/mechanics.mapping.md` | 184 | H-M21 | held |
| HI-158 | `drafts/mechanics.mapping.md` | 191 | H-M22 | withdrawn |
| HI-159 | `drafts/mechanics.mapping.md` | 195 | H-M23 | withdrawn |
| HI-160 | `drafts/mechanics.mapping.md` | 199 | H-M24 | held |
| HI-161 | `drafts/mechanics.mapping.md` | 206 | H-M25 | held |
| HI-162 | `drafts/mechanics.mapping.md` | 213 | H-M26 | held |
| HI-163 | `drafts/mechanics.mapping.md` | 220 | H-M27 | held |
| HI-164 | `drafts/mechanics.mapping.md` | 227 | H-M28 | held |
| HI-165 | `drafts/mechanics.mapping.md` | 234 | H-M29 | held |
| HI-166 | `drafts/mechanics.mapping.md` | 241 | H-M30 | held |
| HI-167 | `drafts/mechanics.mapping.md` | 248 | H-M31 | held |
| HI-168 | `drafts/mechanics.mapping.md` | 255 | H-M32 | held |
| HI-169 | `drafts/mechanics.mapping.md` | 262 | H-M33 | held |
| HI-170 | `drafts/mechanics.mapping.md` | 269 | H-M34 | held |
| HI-171 | `drafts/mechanics.mapping.md` | 276 | H-M35 | held |
| HI-172 | `drafts/mechanics.mapping.md` | 283 | H-M36 | held |
| HI-173 | `drafts/mechanics.mapping.md` | 290 | H-M37 | held |
| HI-174 | `drafts/mechanics.mapping.md` | 297 | H-M38 | held |
| HI-175 | `drafts/mechanics.mapping.md` | 304 | H-M39 | held |
| HI-176 | `drafts/mechanics.mapping.md` | 311 | H-M40 | withdrawn |
| HI-177 | `drafts/mechanics.mapping.md` | 315 | H-M41 | held |
| HI-178 | `drafts/mechanics.mapping.md` | 322 | H-M42 | held |
| HI-179 | `drafts/mechanics.mapping.md` | 329 | H-M43 | held |
| HI-180 | `drafts/mechanics.mapping.md` | 336 | H-M44 | held |
| HI-181 | `drafts/mechanics.mapping.md` | 343 | H-M45 | held |
| HI-182 | `drafts/mechanics.mapping.md` | 350 | H-M46 | withdrawn |
| HI-183 | `drafts/mechanics.mapping.md` | 354 | H-M47 | held |
| HI-184 | `drafts/mechanics.mapping.md` | 361 | H-M48 | held |
| HI-185 | `drafts/mechanics.mapping.md` | 368 | H-M49 | held |
| HI-186 | `drafts/mechanics.mapping.md` | 375 | H-M50 | held |
| HI-187 | `drafts/mechanics.mapping.md` | 382 | H-M51 | held |
| HI-188 | `drafts/mechanics.mapping.md` | 389 | H-M52 | held |
| HI-189 | `drafts/mechanics.mapping.md` | 396 | H-M53 | held |
| HI-190 | `drafts/mechanics.mapping.md` | 403 | H-M54 | held |
| HI-191 | `drafts/mechanics.mapping.md` | 410 | H-M55 | held |
| HI-192 | `drafts/mechanics.mapping.md` | 417 | H-M56 | held |
| HI-193 | `drafts/mechanics.mapping.md` | 424 | H-M57 | held |
| HI-194 | `drafts/mechanics.mapping.md` | 431 | H-M58 | withdrawn |
| HI-195 | `drafts/mechanics.mapping.md` | 435 | H-M59 | held |
| HI-196 | `drafts/mechanics.mapping.md` | 442 | H-M60 | held |
| HI-197 | `drafts/mechanics.mapping.md` | 449 | H-M61 | held |
| HI-198 | `drafts/mechanics.mapping.md` | 456 | H-M62 | held |
| HI-199 | `drafts/mechanics.mapping.md` | 463 | H-M63 | held |
| HI-200 | `drafts/mechanics.mapping.md` | 470 | H-M64 | held |
| HI-201 | `drafts/mechanics.mapping.md` | 477 | H-M65 | held |
| HI-202 | `drafts/mechanics.mapping.md` | 484 | H-M66 | held |
| HI-203 | `drafts/mechanics.mapping.md` | 491 | H-M67 | held |
| HI-204 | `drafts/mechanics.mapping.md` | 498 | H-M68 | held |
| HI-205 | `drafts/mechanics.mapping.md` | 505 | H-M69 | held |
| HI-206 | `drafts/mechanics.mapping.md` | 512 | H-M70 | held |
| HI-207 | `drafts/mechanics.mapping.md` | 519 | H-M71 | held |
| HI-208 | `drafts/mechanics.mapping.md` | 526 | H-M72 | held |
| HI-209 | `drafts/mechanics.mapping.md` | 533 | H-M73 | held |
| HI-210 | `drafts/mechanics.mapping.md` | 540 | H-M74 | held |
| HI-211 | `drafts/mechanics.mapping.md` | 547 | H-M75 | held |
| HI-212 | `drafts/mechanics.mapping.md` | 558 | H-M76 | held |
| HI-213 | `drafts/mechanics.mapping.md` | 565 | H-M77 | withdrawn |
| HI-214 | `drafts/mechanics.mapping.md` | 569 | H-M78 | held |
| HI-215 | `drafts/mechanics.mapping.md` | 576 | H-M79 | held |
| HI-216 | `drafts/mechanics.mapping.md` | 583 | H-M80 | held |
| HI-217 | `drafts/mechanics.mapping.md` | 590 | H-M81 | held |
| HI-218 | `drafts/mechanics.mapping.md` | 602 | H-M82 | held |
| HI-219 | `drafts/mechanics.mapping.md` | 609 | H-M83 | held |
| HI-220 | `drafts/mechanics.mapping.md` | 616 | H-M84 | held |
| HI-221 | `drafts/mechanics.mapping.md` | 623 | H-M85 | held |
| HI-222 | `drafts/mechanics.mapping.md` | 630 | H-M86 | held |
| HI-223 | `drafts/mechanics.mapping.md` | 637 | H-M87 | held |
| HI-224 | `drafts/mechanics.mapping.md` | 644 | H-M88 | held |

## Mentions of A4b

Every line that names A4b outside `history/`, the lines that define a held item above, and this folder.

| Unit | File | Line | Text |
|---|---|---|---|
| MN-1 | `openspec-kit2/schema/action-schema.md` | 578 | iew, execute and complete cards in `framework.md` keep their own draft marks until A1 and A4b. |
| MN-2 | `roadmaps/action-framework-conversion/roadmap.md` | 240 | item only from text adopted into `framework.md` (A4a or A4b). Every |
| MN-3 | `roadmaps/action-framework-conversion/roadmap.md` | 269 | \| Late \| A1d, then A4b \| C3 to C6 as their workflows are adopted; the idea-relationship build after A6a \| |
| MN-4 | `roadmaps/action-framework-conversion/roadmap.md` | 525 | the label re-read are held for A4b (H-A4b-3, H-A4b-4). |
| MN-5 | `roadmaps/action-framework-conversion/roadmap.md` | 606 | sittings produce are placed against A6a's design, or held for A4b. |
| MN-6 | `roadmaps/action-framework-conversion/roadmap.md` | 647 | item and is held for A4b (D6). |
| MN-7 | `roadmaps/action-framework-conversion/roadmap.md` | 655 | sessions that share the primary checkout, for A4b; the live proofs of |
| MN-8 | `roadmaps/action-framework-conversion/roadmap.md` | 691 | `session-launch`, and drafts the replacement, held for A4b. |
| MN-9 | `roadmaps/action-framework-conversion/roadmap.md` | 729 | an agent-written line is added only if A4b's live test shows the label |
| MN-10 | `roadmaps/action-framework-conversion/roadmap.md` | 828 | A4b. Owner, 2026-11-17. |
| MN-11 | `roadmaps/action-framework-conversion/roadmap.md` | 831 | drafted rewrites held for A4b. |
| MN-12 | `roadmaps/action-framework-conversion/roadmap.md` | 845 | - Nothing under `openspec-kit2/` changes; A4b carries the results there. |
| MN-13 | `roadmaps/action-framework-conversion/roadmap.md` | 858 | ### A4b. Adopt the remaining drafts |
| MN-14 | `roadmaps/action-framework-conversion/roadmap.md` | 874 | with their exact text: H-R1 to H-R20, H-A4b-1 to H-A4b-6 (the two |
| MN-15 | `roadmaps/action-framework-conversion/roadmap.md` | 875 | borderline omissions of H-A4b-6 stand) and the carried items C3-1 to |
| MN-16 | `roadmaps/action-framework-conversion/roadmap.md` | 877 | end at cutover, so A4b removes the sentence of `routing.target` that |
| MN-17 | `roadmaps/action-framework-conversion/roadmap.md` | 890 | held for it: the DIRECT wording (H-A4b-3) and the label re-read |
| MN-18 | `roadmaps/action-framework-conversion/roadmap.md` | 891 | (H-A4b-4), each proved live in the adopted rule set before cutover. |
| MN-19 | `roadmaps/action-framework-conversion/roadmap.md` | 899 | A4b's base, so the adopted text matches the kit at cutover. It also |
| MN-20 | `roadmaps/action-framework-conversion/roadmap.md` | 913 | The roadmap is complete when A4b is accepted. The runtime roadmap's cutover |
| MN-21 | `HANDOFF.md` | 13 | d change actions; the review, execute and complete actions keep their earlier cards until A4b. |
| MN-22 | `HANDOFF.md` | 56 | n both `review-disposition.md` templates (16); held items H-I1, H-I3 and H-T1 to H-T6 for A4b. The other patterns stay with A1b, A1c and C2.* *Execute pair done 2026-11 (A1b): the blocker and its deci |
| MN-23 | `HANDOFF.md` | 57 | ntry (`drafts/templates/examples/change-ledger/evidence.md`, line 18); held item H-I1 for A4b.* |
| MN-24 | `HANDOFF.md` | 60 | the disposition is written in `review.dispose`'s own `review disposition` entry; held for A4b with the templates.* |
| MN-25 | `HANDOFF.md` | 66 | iew-disposition.md` and `idea-ledger/review-disposition.md`; held items H-I2 and H-I4 for A4b. The execute part stays with A1b.* *Execute part done 2026-11 (A1b): the evidence result vocabulary is dec |
| MN-26 | `HANDOFF.md` | 92 | pping records it (`drafts/review.mapping.md` Q3, line 186). The writer's side is held for A4b as H-K6 (`change.write` purpose and `write-plan`), H-K7 (`review-plan-fidelity`) and H-K8 (the sizing crit |
| MN-27 | `HANDOFF.md` | 93 | 's `sets`); mapping, held items and departures in `drafts/review.mapping.md`. Adoption is A4b's.* |
| MN-28 | `HANDOFF.md` | 95 | ing.md`. Owner answers: `conversion/complete/for-owner.md`, questions 1 to 8. Adoption is A4b's.* |
| MN-29 | `HANDOFF.md` | 106 | d the schema's opening paragraph still calls it a draft for the owner's review. Takes it: A4b, with the last adoption. (e) With the drafts retired, `bin/check-mapping.mjs` reads `framework.md` and ski |
| MN-30 | `STATUS.md` | 81 | are held for A4b with proposed text (H-A4b-5). Live result, unchanged: |
| MN-31 | `STATUS.md` | 84 | re-read 6/6; these are limitations of the focus claim, held for A4b |
| MN-32 | `STATUS.md` | 85 | (H-A4b-3, H-A4b-4), and live testing stopped at the owner's decision A |
| MN-33 | `STATUS.md` | 90 | for A4b (H-A4b-6). AR3-1 waits for the owner's answer to Q12. No blocker |
| MN-34 | `STATUS.md` | 331 | complete actions keep their earlier cards until A4b. The renderer proof is |
| MN-35 | `STATUS.md` | 341 | The mapping, held items for A4b and departures are in |
| MN-36 | `STATUS.md` | 343 | adoption is A4b's. |
| MN-37 | `STATUS.md` | 384 | held items for A4b and departures are in `drafts/execute.mapping.md`. |
| MN-38 | `STATUS.md` | 385 | Nothing under `openspec-kit2/` changed; adoption is A4b's. |
| MN-39 | `STATUS.md` | 422 | steps (R209b to R214, R268a, held for A4b) and on review steps. |
| MN-40 | `STATUS.md` | 429 | ladder of executor levels with Fable above strong; recorded only, for A4b |
| MN-41 | `STATUS.md` | 443 | under `drafts/templates/`. The mapping, held items for A4b and departures |
| MN-42 | `STATUS.md` | 445 | changed; adoption is A4b's. The Execute orchestrator launched each sitting |
| MN-43 | `STATUS.md` | 510 | `docs/roadmap-as-idea.md`; adoption is A4b's. |
| MN-44 | `STATUS.md` | 528 | `R3f fixes`: AR3-2 to AR3-4 fixed, AR3-1 waits for Q12; 61 passages reworded, 25 held for A4b (H-A4b-6); no rule a session always carries changed \| |
| MN-45 | `STATUS.md` | 537 | - Held items for A4b: H-R1 to H-R13, with exact text. For A6b: H-A6b-1 to |
| MN-46 | `STATUS.md` | 538 | H-A6b-6. For A4b from the design review: H-A4b-1, H-A4b-2. |
| MN-47 | `STATUS.md` | 557 | - Held items for A4b: H-R1 to H-R14 (H-R14 is new). Departures: D1 to D10 |
| MN-48 | `STATUS.md` | 580 | - Held items for A4b: H-A4b-3 (live proof of the DIRECT wording) and |
| MN-49 | `STATUS.md` | 581 | H-A4b-4 (the label write shows the label it replaces) are new. |
| MN-50 | `STATUS.md` | 603 | - Held items for A4b: H-R1 to H-R15. H-R15, the fact, is new; H-R1 to |
| MN-51 | `STATUS.md` | 682 | passages that read against D10 are held for A4b with proposed text |
| MN-52 | `STATUS.md` | 683 | (H-A4b-5), and three sentences in the preamble `follow-ups` say how to |
| MN-53 | `STATUS.md` | 685 | - Held items for A4b: H-R1 to H-R18. H-R4 is withdrawn (D10). H-R16 (the |
| MN-54 | `STATUS.md` | 688 | `review.dispose`) are new, and so are H-A4b-5 and H-A4b-6 (the wording |
| MN-55 | `STATUS.md` | 722 | the live-tested set. H-A4b-6 now lists 25 of their passages for A4b, |
| MN-56 | `STATUS.md` | 723 | each with proposed text that changes wording only. H-A4b-5 still holds |
| MN-57 | `STATUS.md` | 728 | - Held items for A4b: the text of H-R3, H-R5 to H-R7, H-R11 to H-R13, |
| MN-58 | `STATUS.md` | 750 | `openspec-kit2/` and no other draft changed; adoption is A4b's. |
| MN-59 | `STATUS.md` | 823 | the text A4b adopts: |
| MN-60 | `STATUS.md` | 860 | - **A6a's held items.** H-A6b-1 to H-A6b-8, H-L1 and H-A4b-4 are settled, |
| MN-61 | `STATUS.md` | 899 | - **Held for A4b and the runtime, from F3.** The runtime builds the |
| MN-62 | `STATUS.md` | 918 | for A4b, undecided (the mapping, "Held for others"). |
| MN-63 | `STATUS.md` | 936 | adoption is A4b's. The results are in `conversion/mechanics/`: |
| MN-64 | `STATUS.md` | 941 | A4b, and 10 withdrawn because they gave no text to adopt. |
| MN-65 | `conversion/complete/audit.md` | 156 | \| Realized question not asked (A1c, A6, A4b still Proposed) \| asked only for the last item not dropped \| same \| |
| MN-66 | `conversion/complete/distillation.md` | 3 | names the item and states only what the item does not already say, as a **held item** for A4b (design D4); a group whose rows the item already states says so and adds nothing. Part E cites or absorbs |
| MN-67 | `conversion/complete/distillation.md` | 105 | lt so its Information can carry the blocker's content (tooling, as execute departure D8); A4b drops the repetition at adoption (D6). The kit's judged stop asks the owner from Completion; here the choi |
| MN-68 | `conversion/complete/distillation.md` | 347 | t states the blocked route explicitly so its Information can carry the blocker's content; A4b drops the repetition. G8. |
| MN-69 | `conversion/complete/distillation.md` | 352 | ting-layer:` rows in G12. Groups: G1 to G42 (G42 added by remediation R1). Held items for A4b: H-F1 (`plan.progress`, added by remediation R1); H-K1 (`admission`), H-K2 (`openspec-archive-rehearsal`), |
| MN-70 | `conversion/complete/for-owner.md` | 31 | - **D6 (tooling).** The blocked route is written out; A4b drops the repetition. |
| MN-71 | `conversion/complete/for-owner.md` | 76 | - **Recommendation:** keep it until adoption, then let A4b drop the parenthesis with your leave. |
| MN-72 | `conversion/complete/for-owner.md` | 153 | "One command (a kit helper) shows…" (recommended); (b) keep it until A4b; |
| MN-73 | `conversion/complete/progress.md` | 226 | om `links-and-integration-check`. R3 may not change a Commands item, so D7 records it for A4b. The distillation's G29 and the catalogue additions do name the new step, as the label rule requires, so t |
| MN-74 | `conversion/execute/audit.md` | 219 | e things are": state review 0/9 and change 0/32 (7 new: R209b–R214, R268a); note them for A4b \| no \| |
| MN-75 | `conversion/execute/audit.md` | 237 | S3 "Where things are" paragraph states change 0 / 32 (7 new: R209b–R214, R268a, held for A4b) and review 0 / 9 (all new), and the mapping's held-rows table names A4b for the seven (`conversion/execut |
| MN-76 | `conversion/execute/distillation.md` | 3 | names the item and states only what the item does not already say, as a **held item** for A4b (design D4, conversion adjustment 3); a group whose rows the item already states says so and adds nothing. |
| MN-77 | `conversion/execute/distillation.md` | 137 | the shared item in `framework.md` does not already say, as a named held item (H-R<n>) for A4b; "already stated" names the paragraph lead that carries the row. The one new rule, `evidence.live-behaviou |
| MN-78 | `conversion/execute/distillation.md` | 301 | its `of` (item 7's execute pair). Which ledger declares the entry is H-K3's question for A4b and is not redecided here. |
| MN-79 | `conversion/execute/distillation.md` | 370 | n can carry the blocker's content and the drafts render clean (as review D9, tooling T4); A4b drops the repetition at adoption. G8. |
| MN-80 | `conversion/execute/distillation.md` | 374 | in pass 4b), plus 8 `routing-layer:` rows in G17 (Part C). Groups: G1–G52. Held items for A4b: H-R1 (`owner.authority`), H-R2 (`evidence.validate-relative-to-claim`), H-R3 (`verification.observable-co |
| MN-81 | `conversion/execute/for-owner.md` | 29 | ate's live-check line and the worker's entry fields, and holds the role's declaration for A4b as H-K12. |
| MN-82 | `conversion/execute/for-owner.md` | 43 | The drafts repeat the blocked route explicitly. This is a tooling workaround, dropped at A4b. |
| MN-83 | `conversion/execute/for-owner.md` | 46 | s, isolated reviewers and route-started sessions), held for `recovery.bounded` (H-R4, for A4b; your direction in Change Review count 2 round 1, OF1). |
| MN-84 | `conversion/execute/for-owner.md` | 47 | uncommitted edits are discarded by `execution-stop` (held for A1a's command as H-K13, for A4b); the delivered work, the ticks and the evidence entries stay as they stand and the transition commit reco |
| MN-85 | `conversion/execute/for-owner.md` | 53 | Owner decision): the sentence is removed from the drafted Note; the K card keeps it until A4b adopts the draft. |
| MN-86 | `conversion/execute/for-owner.md` | 70 | tized, committed by the next route) remains. That is a held addition to A1a's command for A4b, and `are-the-tasks-done` only reads what stays and what is reverted, as drafted. If you prefer the edits |
| MN-87 | `conversion/execute/for-owner.md` | 151 | > item for A4b** in `drafts/execute.mapping.md`. Held items are additions to |
| MN-88 | `conversion/execute/for-owner.md` | 152 | > adopted rules that wait for the A4b pass. When A4b adopts it, the rule |
| MN-89 | `conversion/execute/for-owner.md` | 178 | evidence entries, a held addition for A4b; wording corrected in Change |
| MN-90 | `conversion/execute/for-owner.md` | 200 | that A4b places this part for route-started sessions. |
| MN-91 | `conversion/execute/for-owner.md` | 250 | A4b (points 1 to 3) and C1 (the schema rule, the plan's marks in the |
| MN-92 | `conversion/execute/progress.md` | 11 | for the worker's act step `do-task` and purpose, each Note prefixed `3:`. Held items for A4b: H-R1 (`owner.authority`, the envelope as the grant), H-R2 (`evidence.validate-relative-to-claim`, the per |
| MN-93 | `conversion/execute/progress.md` | 101 | 0, R211, R212, R213, R214, R268a, execute rows held at `change.write` › `write-plan`, for A4b: the mapping's held-rows table) and 25 pre-existing; review 0 problems / 9 warnings, all new with this cha |
| MN-94 | `conversion/execute/progress.md` | 155 | eads "General rule: whenever …" and "Next step after inspecting: (a) if …" inside a step; A4b may set a paragraph lead and drop the labels with the owner's leave, as H-R4 notes. (2) H-K13 widens `exec |
| MN-95 | `conversion/mechanics/README.md` | 11 | - **What does A4b adopt?** `../../drafts/mechanics.mapping.md` (the held items) and `helpers.md` (the helper list). |
| MN-96 | `conversion/mechanics/audit.md` | 381 | - A4b; |
| MN-97 | `conversion/mechanics/brief.md` | 101 | - What follows: A4b adopts H-M77 and H-M76 as far as the planner keeps them; the helper list grows. |
| MN-98 | `conversion/mechanics/brief.md` | 169 | - What follows: A4b adopts H-M75. |
| MN-99 | `conversion/mechanics/brief.md` | 223 | - What follows: A4b adopts H-M80; the guards' tests stay. |
| MN-100 | `conversion/mechanics/brief.md` | 265 | - What follows: A4b adopts H-M82. |
| MN-101 | `conversion/mechanics/brief.md` | 500 | - What follows: A4b adopts H-M85 for the kept rows. |
| MN-102 | `conversion/mechanics/brief.md` | 811 | a command defined since? No row decides this; `helpers.md` records each item's state, and A4b updates `docs/rule-mechanics.md`. |
| MN-103 | `conversion/mechanics/candidates.md` | 323 | ); it adds one static line per owner message and "verifies nothing" \| open \| Q1 \| Whether A4b's live check will need the reserve reminder \| |
| MN-104 | `conversion/mechanics/decisions.md` | 30 | carries the missing sentence for A4b. |
| MN-105 | `conversion/mechanics/decisions.md` | 115 | harness's list. A written line is added only if A4b's live test shows the |
| MN-106 | `conversion/mechanics/decisions.md` | 118 | A4b's live test brings a line back, it is new rule text and not this code. |
| MN-107 | `conversion/mechanics/decisions.md` | 146 | Whether the rule is kept always-on is A4b's to prove with the rule set; the |
| MN-108 | `conversion/mechanics/decisions.md` | 659 | H-M76, H-M79 and H-M81): the test is `gap`, kind `design`, until A4b adopts the |
| MN-109 | `conversion/mechanics/decisions.md` | 832 | **Decided.** For `helpers.md` and, through A4b, `docs/rule-mechanics.md`: |
| MN-110 | `conversion/mechanics/decisions.md` | 841 | \| H5, H8, H10, H11 \| Still listed. No row names them, and A4b decides whether to keep them. \| |
| MN-111 | `conversion/mechanics/decisions.md` | 1128 | Accepted. Each becomes a note for A4b on the held item it names, with the |
| MN-112 | `conversion/mechanics/decisions.md` | 1302 | keeps, covered only by held text until A4b adopts it, and 51 are tests of |
| MN-113 | `conversion/mechanics/decisions.md` | 1313 | - H-M72 becomes a note for A4b on steps `review.planning/read-plan` and |
| MN-114 | `conversion/mechanics/decisions.md` | 1316 | baseline already exists". Its kind becomes "a note for A4b". It no longer |
| MN-115 | `conversion/mechanics/decisions.md` | 1318 | - H-M73 becomes a note for A4b on step `review.dispose/correction-reach`: |
| MN-116 | `conversion/mechanics/decisions.md` | 1321 | (`drafts/review.mapping.md:122`)". Its kind becomes "a note for A4b". |
| MN-117 | `conversion/mechanics/decisions.md` | 1330 | reason: a held item is text for A4b to adopt, and these give none. Each |
| MN-118 | `conversion/mechanics/decisions.md` | 1421 | 2026-11-16, and that design decided on no written state line unless A4b's |
| MN-119 | `conversion/mechanics/decisions.md` | 1441 | for A4b to prove with the rest, and drop the hook that injects them. |
| MN-120 | `conversion/mechanics/for-owner.md` | 19 | s not yet cover. Of the gaps, 57 are behaviours v2 keeps, covered only by held text until A4b adopts it, and 51 are tests of this repository's own tooling, which the design does not describe. |
| MN-121 | `conversion/mechanics/for-owner.md` | 20 | - 78 pieces of draft design text are **held**: text that A4b adopts into the design (`drafts/mechanics.mapping.md`). 10 more were withdrawn, because they gave no text |
| MN-122 | `conversion/mechanics/for-owner.md` | 35 | e question of a reply line to the session design, which decided on no written line unless A4b's live test shows one is needed. |
| MN-123 | `conversion/mechanics/for-owner.md` | 72 | - Whether the reserve reminder is needed. A4b's long-session proof decides (J1). |
| MN-124 | `conversion/mechanics/helpers.md` | 3 | ts and observers". "Rows" are the rows of `candidates.md` whose candidates name the unit. A4b uses this file to update `openspec-kit2/docs/rule-mechanics.md`. Work session F1, 2026-11-17, applied the |
| MN-125 | `conversion/mechanics/helpers.md` | 40 | base. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it. |
| MN-126 | `conversion/mechanics/helpers.md` | 43 | line. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it. |
| MN-127 | `conversion/mechanics/helpers.md` | 45 | sult. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it. |
| MN-128 | `conversion/mechanics/helpers.md` | 46 | tate. Today's kit: not built. Rows: none. State (J32): Still listed. No row names it, and A4b decides whether to keep it. Decided use: none; no decided home uses it. |
| MN-129 | `conversion/mechanics/progress.md` | 251 | tem targets, identifiers, row lists and quoted design text were kept as they are, because A4b needs the exact locators. \| |
| MN-130 | `conversion/mechanics/progress.md` | 338 | Held items:** AU38 (H-M1 to H-M64: `Ref:` names only catalogue ids, H items in a note for A4b), AU39, AU40 to AU49 as above, AU50 (the kind of H-M14, H-M15 and H-M21). |
| MN-131 | `conversion/mechanics/progress.md` | 346 | formation and facts)". \| Quoted Statements, catalogue ids and locators were kept, because A4b adopts them as written. \| |
| MN-132 | `conversion/mechanics/progress.md` | 350 | , each now one "Withdrawn:" line in H-M23's form; H-M72 and H-M73, rewritten as notes for A4b in J35's words; "Still open", now one line saying nothing is open. \| — \| |
| MN-133 | `conversion/mechanics/progress.md` | 375 | - H-M72: kind "a note for A4b", on steps `review.planning/read-plan` and `review.delivery/read-delivery`, with J35's text; no text for ` |
| MN-134 | `conversion/mechanics/progress.md` | 376 | - H-M73: kind "a note for A4b", on step `review.dispose/correction-reach`, with J35's text; no text for `Ref:`. Decided by: J28, J35. |
| MN-135 | `conversion/review/audit.md` | 217 | ramework.md`. Neither new entry has a Template field. That is intended: H-I2 and H-I4 say A4b adds it when it moves the template. |
| MN-136 | `conversion/review/audit.md` | 293 | ch-plan` (725b, 1835b, 1836) or `outcome-evidenced` (1806a) are held as a re-pointing for A4b (mapping line 137). This is correct: a split, not a rename. |
| MN-137 | `conversion/review/audit.md` | 320 | gers (lines 324, 367); templates `*/review-disposition.md`; H-I2, H-I4 (Template field at A4b) \| **Done.** The evidence vocabulary is A1b's \| |
| MN-138 | `conversion/review/audit.md` | 488 | mpletion. In the replay, CR4 would surface only after acceptance \| Add held item H-K4 for A4b, on the `openspec-archive-rehearsal` Definition: every run (readiness, delivery review, completion) applie |
| MN-139 | `conversion/review/audit.md` | 489 | t is stated, but `openspec-apply-instructions` has no store text \| Add held item H-K5 for A4b, on the `openspec-apply-instructions` Definition: verify the CLI's store support when a store is named or |
| MN-140 | `conversion/review/audit.md` | 498 | - **AF-1.** Remediated: held item H-K4 added for A4b on the `openspec-archive-rehearsal` Definition (the full-tree whitespace policy on every run, a proven pre |
| MN-141 | `conversion/review/audit.md` | 499 | removes stores), so R94b, R347 and R348 keep their destination; held item H-K5 added for A4b on the `openspec-apply-instructions` Definition (verify store support, propagate `--store`, fail closed fo |
| MN-142 | `conversion/review/catalogue-additions.md` | 3 | esign: the drafts (`drafts/review.md`, passes 4a and 4b) carry the agent-facing text, and A4b adopts them. The two Information declarations below add entries and a property to items `framework.md` alr |
| MN-143 | `conversion/review/catalogue-additions.md` | 23 | rafted at `drafts/templates/change-ledger/review-disposition.md`, no Template field until A4b moves it into `templates/`; Properties: of, reach, coverage, round, route). Written by `review.dispose`, o |
| MN-144 | `conversion/review/distillation.md` | 3 | names the item and states only what the item does not already say, as a **held item** for A4b (design D4, conversion adjustment 3); a group whose rows the item already states says so and adds nothing. |
| MN-145 | `conversion/review/distillation.md` | 77 | k `review-plan-fidelity`, the criterion stated once beside `work.delegation`) is held for A4b: review mapping H-K6, H-K7, H-K8. |
| MN-146 | `conversion/review/distillation.md` | 297 | the shared item in `framework.md` does not already say, as a named held item (H-R<n>) for A4b; "already stated" names the paragraph lead that carries the row. |
| MN-147 | `conversion/review/distillation.md` | 415 | records); Write: append; Properties: of, reach, coverage, round, route; Template added by A4b. |
| MN-148 | `conversion/review/distillation.md` | 429 | and no effect (R97, `review.delivery`, G20); the routes repeat the preamble's default and A4b drops them. |
| MN-149 | `conversion/review/distillation.md` | 535 | ) and the five decision rows R775–R779. Groups: G1–G72 (G19 points at G2). Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7 (rules), H-I1–H-I4 (the two ledger items), H-K4 and H-K5 (the `openspec-arch |
| MN-150 | `conversion/review/for-owner.md` | 17 | lready stated" in `framework.md` but are not there. Fixed as held items H-K4 and H-K5 for A4b; neither needed you. |
| MN-151 | `conversion/review/for-owner.md` | 75 | The blocker entry the blocked route writes is declared by neither ledger; declaring it is A4b's (H-K3). |
| MN-152 | `conversion/review/for-owner.md` | 99 | - Drafted as (a); A4b adds the Template fields. |
| MN-153 | `conversion/review/for-owner.md` | 104 | Knock-on: those actions' Context contingencies read `review disposition.coverage` (H-K1, A4b or A6). |
| MN-154 | `conversion/review/for-owner.md` | 109 | once per workflow's additions file. `review.delivery` reads its record, so it depends on A4b adopting it. |
| MN-155 | `conversion/review/for-owner.md` | 143 | \| Held items for A4b after R2 \| H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K8 \| |
| MN-156 | `conversion/review/for-owner.md` | 168 | - **Held items for A4b** (in `openspec-kit2/framework.md`, which this |
| MN-157 | `conversion/review/for-owner.md` | 177 | apping record the decision and the pending mark is cleared; the writer's side is held for A4b as H-K6 (`change.write` Purpose and `write-plan`), H-K7 (`review-plan-fidelity`) and H-K8 (the sizing crit |
| MN-158 | `conversion/review/progress.md` | 11 | urn` and purpose, and the `revise meaning` route, each Note prefixed `3:`. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7 (five shared rules), H-I1–H-I4 (the two ledger items). Part H cites or absor |
| MN-159 | `conversion/review/progress.md` | 18 | egation`), G8 and the mapping updated, the pending mark cleared, held items H-K6–H-K8 for A4b (`e6f65317`). Question 2 applied: H-R1's delivery-count sentence in the mapping and G36, the change-ledger |
| MN-160 | `conversion/review/progress.md` | 182 | c-apply-instructions`; the propagation to status also reaches `openspec-preflight`, which A4b places. |
| MN-161 | `conversion/review/progress.md` | 190 | e 25 warnings (T3). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K5. Departures D1–D10. |
| MN-162 | `conversion/review/progress.md` | 198 | g record the decision; no "pending the owner" mark remains. The writer's side is held for A4b: H-K6 (`change.write`'s Purpose stops handing decomposition to the executor; `write-plan` writes the tasks |
| MN-163 | `conversion/review/progress.md` | 206 | plates/` and the disposition example show the entry shape. H-K6 to H-K8 are proposals for A4b, not adopted text. |
| MN-164 | `conversion/review/progress.md` | 208 | e 25 warnings (T3). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K8. Departures D1–D10. |
| MN-165 | `conversion/routing/audit.md` | 264 | \| 7. Design-review gaps 1, 4, 5, 6, 9 settled; 2, 7, 8 to A6b; 3, 10 to A4b \| **present** \| mapping › "Design-review gap settlements" and "Held items for A6b and A4b". The gap 1 cite |
| MN-166 | `conversion/routing/audit.md` | 707 | \| 10. Always-on text held \| H-A4b-5 (a) to (d), with proposed text; H-A4b-6 (empty, for PL); for-owner "The gap in the rules a session alway |
| MN-167 | `conversion/routing/audit.md` | 708 | e moved to Kit source; "Outside GOVERNED"; byte identity (part 5); C3-1 = H-R18, C3-2 = H-A4b-5 (a), C3-3 offered at acceptance, C3-4 moot ("Carried items from Change Review round 3") \| present \| |
| MN-168 | `conversion/routing/audit.md` | 715 | R11 and H-R12 need nothing), H-A1d-1, H-L1, H-X1 (withdrawn), H-X2; new H-R16 to H-R18, H-A4b-5, H-A4b-6, H-A6b-8; departures D7, D8, D10 to D13; "Confirmed meaning, part by part"; open questions O12 |
| MN-169 | `conversion/routing/audit.md` | 723 | t` › "The other sides" (line 345: "later or now?", "when the line reaches it"), held as H-A4b-5 (a) and reconciled inside actions by the preamble › "The other sides of a merge". This is departed and h |
| MN-170 | `conversion/routing/audit.md` | 866 | with-a-trace` with its table; each other side a follow-up file (always-on wording held, H-A4b-5 (a)); each open follow-up of a closing idea done, dropped or pointed \| |
| MN-171 | `conversion/routing/drift.md` | 80 | Publication and cleanup are `command:integrate` and `command:branch-cleanup` matters for A4b's final sweep. |
| MN-172 | `conversion/routing/drift.md` | 93 | he progress-line format belongs to `drafts/execute.md` (`do-task`, `verify-units`) and is A4b's sweep. This change is after the execute ledger's base `d4fadebb`. |
| MN-173 | `conversion/routing/drift.md` | 105 | low itself is not carried (M2), and its cleanup and publication are command mechanics for A4b's sweep. One sentence is close to routing and is recorded here so it is not lost: on a review-only entry t |
| MN-174 | `conversion/routing/for-owner.md` | 20 | 16, when you chose option A: stop testing and record the misses. Both misses are held for A4b (H-A4b-3, H-A4b-4 in `drafts/routing.mapping.md`). "Live check outcome (after 3r2)" below has the detail. |
| MN-175 | `conversion/routing/for-owner.md` | 61 | - **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together wit |
| MN-176 | `conversion/routing/for-owner.md` | 62 | esign note. Changing them changes no meaning. One is the "later or now?" paragraph that H-A4b-5 already holds. Held item H-A4b-6 lists the other 25 for A4b, each with proposed text. Two of them wait f |
| MN-177 | `conversion/routing/for-owner.md` | 126 | be a new rule that every session carries. It would need live proof, so it is held with H-A4b-3. |
| MN-178 | `conversion/routing/for-owner.md` | 128 | 6b-2). A display costs no rule and needs no live proof. Add an agent-written line only if A4b's live proof shows the label is not kept in view without it. |
| MN-179 | `conversion/routing/for-owner.md` | 129 | - Alternative: ask now for the agent-written line. It reopens M4 and adds live proof to A4b. |
| MN-180 | `conversion/routing/for-owner.md` | 138 | - **N12. The work held for A4b is more than A4b's scope allows.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it |
| MN-181 | `conversion/routing/for-owner.md` | 196 | g message to be edited. The sentence for the acceptance stop is therefore a held item for A4b, not an edit. |
| MN-182 | `conversion/routing/for-owner.md` | 243 | *N5. Changes to adopted text are held, not made.** Twenty held items (H-R1 to H-R20) give A4b the exact text for `framework.md`, `drafts/execute.md`, `drafts/review.md` and the parts of `drafts/comple |
| MN-183 | `conversion/routing/for-owner.md` | 353 | n follows, because live testing stopped at your decision A. The wording is proved live at A4b (H-A4b-3), with the label re-read (H-A4b-4). |
| MN-184 | `conversion/routing/for-owner.md` | 358 | pproval has already been given" ("Working mode"). Either answer is held for live proof at A4b (H-A4b-3). The DIRECT bullet of `routing.working-mode` stays as drafted. |
| MN-185 | `conversion/routing/for-owner.md` | 367 | sting stopped at your decision A, and 3r2 was the last live run. Both misses are held for A4b: H-A4b-3 (live proof of the DIRECT wording, as you answer Q10) and H-A4b-4 (the label write shows the labe |
| MN-186 | `conversion/routing/for-owner.md` | 402 | - **What waits for A4b:** 26 passages in the rules a session always carries. Those rules cannot change in this change, so the pas |
| MN-187 | `conversion/routing/for-owner.md` | 427 | 2. **The names end at cutover.** A4b removes the sentence when it adopts the rule. |
| MN-188 | `conversion/routing/for-owner.md` | 431 | in this change. The sentence is in the rules a session always carries, so it is held for A4b. |
| MN-189 | `conversion/routing/for-owner.md` | 433 | Plain-language list: D11. Mapping: held item H-A4b-6 (D11), open question O16. |
| MN-190 | `conversion/routing/for-owner.md` | 435 | 2026-11-16): option 2.** The names end at cutover and are not applied to earlier records. A4b removes the sentence. The pasted "Common purpose" paragraph now says "sequence" where it said "roadmap". |
| MN-191 | `conversion/routing/for-owner.md` | 456 | 1. **Reword now, and settle the list at A4b.** |
| MN-192 | `conversion/routing/for-owner.md` | 459 | - A4b then places what is still needed: the entry table where `routing.entry-action` can point at it, and the tr |
| MN-193 | `conversion/routing/for-owner.md` | 461 | it after it. The pointer "Adapter A2" in the always-carried rule would lead nowhere until A4b. |
| MN-194 | `conversion/routing/for-owner.md` | 482 | ck proposed: 41 in `drafts/routing.md`, 2 in `drafts/complete.md`, 8 in the text held for A4b and 10 in this file. |
| MN-195 | `conversion/routing/for-owner.md` | 483 | always carries. Those rules cannot change in this change, so the passages are listed for A4b in held item H-A4b-6, each with proposed text. |
| MN-196 | `conversion/routing/for-owner.md` | 484 | - 1 was already held for A4b (H-A4b-5), and 1 waits for your answer to Q13. |
| MN-197 | `conversion/routing/plain-language.md` | 13 | - The exact text of the held items H-R1 to H-R18 and the proposed text of H-A4b-5 in `drafts/routing.mapping.md`. |
| MN-198 | `conversion/routing/plain-language.md` | 23 | d "design D8" inside the reminder's Status line. They cannot change here and are held for A4b. |
| MN-199 | `conversion/routing/plain-language.md` | 34 | \| D. The rules a session always carries \| 26 \| Held for A4b: R3f copies each into held item H-A4b-6, except D21, which H-A4b-5 already holds. D11 also waits for the o |
| MN-200 | `conversion/routing/plain-language.md` | 61 | - **hold for A4b (H-A4b-6)**: the passage is in the rules a session always carries, which cannot change in this change; |
| MN-201 | `conversion/routing/plain-language.md` | 121 | A4b merges this text by string, so each replacement is the whole new string. |
| MN-202 | `conversion/routing/plain-language.md` | 130 | \| C6 \| H-A4b-5 (a), proposed text (272) \| «Note and report one the owner raised, and ask before noting one you raised ( |
| MN-203 | `conversion/routing/plain-language.md` | 131 | \| C7 \| H-A4b-5 (c), proposed text (274) \| «Enter the latest admitted action of the target's workflow, which is the acti |
| MN-204 | `conversion/routing/plain-language.md` | 132 | draft's opening, and no held item places it in `framework.md` \| rewrite \| Add to H-R12: "A4b places the paragraph "What the routing layer is" from the draft's opening in `framework.md`, with the rule |
| MN-205 | `conversion/routing/plain-language.md` | 134 | ## D. The rules a session always carries: hold for A4b (H-A4b-6) |
| MN-206 | `conversion/routing/plain-language.md` | 136 | he live-tested set and cannot change here. Every row has the same disposition, **hold for A4b (H-A4b-6)**, so the table has no Disposition column. R3f copies each row into held item H-A4b-6, with its |
| MN-207 | `conversion/routing/plain-language.md` | 138 | \| # \| Locator \| Exact words \| Kind \| Proposed text for A4b \| |
| MN-208 | `conversion/routing/plain-language.md` | 149 | ty, publication, and artifact ownership (only the action that owns a record changes it)." A4b checks the two explanations against the rules it adopts. \| |
| MN-209 | `conversion/routing/plain-language.md` | 155 | apter A2)" with the entry table itself, or with a pointer the session can follow (Q15). H-A4b-5 (c) holds the sentence on "latest". \| |
| MN-210 | `conversion/routing/plain-language.md` | 160 | is used for a follow-up, and "later or now?" is the replaced question \| No second text. H-A4b-5 (a) already holds this paragraph, with proposed text. C6 gives the wording of that text. \| |
| MN-211 | `conversion/routing/plain-language.md` | 161 | in the same sentence is the person \| "or the overlap is unclear or split between ideas". A4b confirms this reading. \| |
| MN-212 | `conversion/routing/plain-language.md` | 164 | Kit source and to H-A6b-2. H-A6b-2 calls the file a stand-in for the live check only, so A4b may remove that sentence instead. \| |
| MN-213 | `conversion/routing/plain-language.md` | 167 | D21 adds no new text, so H-A4b-6 gains 25 passages. |
| MN-214 | `conversion/routing/plain-language.md` | 182 | \| E8 \| "Notes from CR-R2", N12 (124) \| «Work held for A4b strains its boundary.» \| Hard to understand: a figure of speech where a plain statement is meant \| rewrite |
| MN-215 | `conversion/routing/plain-language.md` | 254 | 7 to H-R10 and H-R14 to H-R16; in H-R17 and H-R18, the text that C4 and C5 do not name; H-A4b-5 (b) and (d). |
| MN-216 | `conversion/routing/progress.md` | 76 | ts locator. Items 2, 7 and 8 are held for A6b (H-A6b-4 to H-A6b-6) and items 3 and 10 for A4b (H-A4b-1, H-A4b-2). |
| MN-217 | `conversion/routing/progress.md` | 208 | st drafted. The held items' quoted text and the rule names were kept as they are, because A4b merges them by exact string. |
| MN-218 | `conversion/routing/progress.md` | 219 | - **New for A4b:** held item H-R14 (`idea.propose-sequence` › `approve-sequence`), and additions to H-R1 and H-R4 to H-R8 |
| MN-219 | `conversion/routing/progress.md` | 269 | \| Opening paragraph \| names the 2026-11-16 updates (O9, H-A4b-3, H-A4b-4) and R2's (CR6, FI2) \| list \| |
| MN-220 | `conversion/routing/progress.md` | 325 | as first drafted. The held items' quoted text and the rule names were kept exact, because A4b merges them by string. |
| MN-221 | `conversion/routing/progress.md` | 341 | - **New for A4b:** H-R15. **New for A1d:** H-A1d-1. **New for A6b:** H-A6b-7. **Unowned:** H-X1, H-X2 and the held line H- |
| MN-222 | `conversion/routing/progress.md` | 468 | \| 10. Always-on text held for A4b \| no always-on Statement changed ("Checks"); mapping H-A4b-5 with proposed text and H-A4b-6; for-owner, "T |
| MN-223 | `conversion/routing/progress.md` | 514 | \| H-A4b-5, H-A4b-6 (new) \| the always-on passages that read against D10, with proposed text; the place for PL's fi |
| MN-224 | `conversion/routing/progress.md` | 576 | nd in the always-on Statement of `routing.primary-idea-first`, which R3 may not change (H-A4b-5). |
| MN-225 | `conversion/routing/progress.md` | 578 | ge check is PL's. The held items' quoted text and the rule names were kept exact, because A4b merges them by string. |
| MN-226 | `conversion/routing/progress.md` | 585 | ys-on Statement reads against D10, R3 changed text outside it and listed the passage in H-A4b-5, with proposed text. For-owner states the gap. |
| MN-227 | `conversion/routing/progress.md` | 594 | .** The three reconciling sentences are listed in the mapping, "Reconciling sentences". H-A4b-6 is empty and waits for PL's findings on the always-on set. |
| MN-228 | `conversion/routing/progress.md` | 597 | - **New for A4b:** H-R16 to H-R18, H-A4b-5 and H-A4b-6. **Revised for A1d:** H-A1d-1. **New for A6b:** H-A6b-8. **Withdraw |
| MN-229 | `conversion/routing/progress.md` | 620 | r PL.** No plain-language finding is reported here. The three reconciling sentences and H-A4b-6 are as R3 left them. |
| MN-230 | `conversion/routing/progress.md` | 628 | md` that `R3 redraft` changed; the exact text of H-R1 to H-R18 and the proposed text of H-A4b-5; and, for plain language only, the sections of `for-owner.md` that R3 wrote or rewrote. `plain-language. |
| MN-231 | `conversion/routing/progress.md` | 633 | - D (26): the rules a session always carries, held for A4b. R3f copies 25 of them into H-A4b-6 with their proposed text. D21 is already in H-A4b-5 (a). |
| MN-232 | `conversion/routing/progress.md` | 648 | - H-A4b-6 would hold 25 wording items for A4b, which adds to note N12 on A4b's boundary. |
| MN-233 | `conversion/routing/progress.md` | 793 | D. The rules a session always carries \| 26 \| none changed. 25 are copied into held item H-A4b-6 with their proposed text; D21 is already in H-A4b-5 (a). D11 waits for Q14 and D16 for Q15 \| |
| MN-234 | `conversion/routing/progress.md` | 1472 | > One sentence for A4b and C1 to place in §5: "A follow-up is a conditional record of every action, stated once in the preamble ( |
| MN-235 | `conversion/routing/progress.md` | 1476 | > Two sentences for A4b and C1 to place in §5: "Like the blocker entry, a follow-up is a conditional record of every action that i |
| MN-236 | `conversion/routing/progress.md` | 1498 | - **C6** · `drafts/routing.mapping.md`, H-A4b-5 (a), proposed text. |
| MN-237 | `conversion/routing/progress.md` | 1508 | - **C7** · `drafts/routing.mapping.md`, H-A4b-5 (c), proposed text. |
| MN-238 | `conversion/routing/progress.md` | 1526 | ` in adopted routes and rules stay as they are; the draft's opening says what each means. A4b places the paragraph "What the routing layer is" from the draft's opening in `framework.md`, with the rule |
| MN-239 | `conversion/routing/progress.md` | 1635 | > - **N12. Work held for A4b strains its boundary.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it for live pr |
| MN-240 | `conversion/routing/progress.md` | 1639 | > - **N12. The work held for A4b is more than A4b's scope allows.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it |
| MN-241 | `conversion/routing/progress.md` | 1665 | ### Part D: the list in H-A4b-6 |
| MN-242 | `conversion/routing/progress.md` | 1667 | - **D1 to D26 (D21 excepted)** · `drafts/routing.mapping.md`, H-A4b-6, filled. |
| MN-243 | `conversion/routing/progress.md` | 1671 | > - **H-A4b-6 · the wording of the always-on set.** New (R3, design D10 item 10). It holds the findings of the plain-l |
| MN-244 | `conversion/routing/progress.md` | 1675 | > - **H-A4b-6 · the wording of the always-on set.** New (R3, design D10 item 10). R3 left it empty, and R3f filled it |
| MN-245 | `conversion/routing/progress.md` | 1679 | - **H-A4b-6** · `for-owner.md`, "The gap in the rules a session always carries", a new last point (the statement fol |
| MN-246 | `conversion/routing/progress.md` | 1683 | > - **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together wit |
| MN-247 | `conversion/routing/progress.md` | 1687 | > - **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together wit |
| MN-248 | `conversion/routing/progress.md` | 1688 | esign note. Changing them changes no meaning. One is the "later or now?" paragraph that H-A4b-5 already holds. Held item H-A4b-6 lists the other 25 for A4b, each with proposed text. Two of them wait f |
| MN-249 | `conversion/routing/progress.md` | 1698 | > Plain-language list: D11. Mapping: held item H-A4b-6 (D11), open question O16. |
| MN-250 | `conversion/routing/progress.md` | 1722 | held text of H-R3, H-R5 to H-R7, H-R11 to H-R13, H-R17 and H-R18, the proposed text of H-A4b-5 (a) and (c), the list in H-A4b-6, the first reconciling sentence, the `record-completion` row of the edi |
| MN-251 | `conversion/routing/progress.md` | 1745 | t" stay in use as names after cutover. The sentence is in a rule every session carries (H-A4b-6, D11). |
| MN-252 | `conversion/routing/progress.md` | 1761 | disposition entry. Written by …" in `drafts/review.md`). R3f applied PL's text as given. A4b may set it plain when it merges H-R3. |
| MN-253 | `conversion/routing/progress.md` | 1772 | hat you are asked"; the statement of the gap in the rules a session always carries, for H-A4b-6; what R3f did or did not do under Q12, Q13, Q14 and Q15; and a new section, "Fixes after the audit and t |
| MN-254 | `conversion/routing/progress.md` | 1782 | r texts recorded above from the same data. It also checked that every passage quoted in H-A4b-6 as "Now" is in `drafts/routing.md` word for word. |
| MN-255 | `conversion/routing/progress.md` | 1785 | .md` and `for-owner.md`: 554 checked, 0 unresolved (527 before R3f; the new ones are in H-A4b-6 and the open questions). S3a's `sq.mjs`: 18 single-quoted leads, 0 unresolved. R3's `locators.py`: 565 c |
| MN-256 | `conversion/routing/progress.md` | 1797 | s text (A 41, B 2, C 8, E 10). 25 passages of the rules a session always carries are in H-A4b-6 with proposed text, and D21 stays in H-A4b-5 (a). A17 waits for Q13. |
| MN-257 | `conversion/routing/progress.md` | 1802 | - H-A4b-6 now holds 25 wording items for A4b, which adds to for-owner note N12 on A4b's boundary. |
| MN-258 | `conversion/sessions/README.md` | 49 | - `held-text`: carried by replacement text held for A4b; the locator names the held item in `drafts/sessions.mapping.md`. |
| MN-259 | `conversion/sessions/README.md` | 56 | - `replaced`: replacement text is held for A4b; the locator names the held item. |
| MN-260 | `conversion/sessions/audit.md` | 316 | t2/templates/`. The drafted templates in `W/drafts/templates/` are a separate copy, which A4b adopts ("Drafted templates", `drafts/review.mapping.md:103`). That copy differs from K's, and it carries t |
| MN-261 | `conversion/sessions/audit.md` | 419 | drafts/` (mapping line 508), but its items 9 to 13 cover only `openspec-kit2/templates/`. A4b adopts the drafted copy in `W/drafts/templates/` ("Drafted templates", `drafts/review.mapping.md:103`). Th |
| MN-262 | `conversion/sessions/for-owner.md` | 13 | Four words used below. **A4b** is the later step that adopts this design into the framework's text; until then this is draft text. **He |
| MN-263 | `conversion/sessions/for-owner.md` | 136 | or a cleanup finds another session's unsaved work there. Both cases are written down for A4b, with what the adopted text already says about each (`drafts/sessions.mapping.md`, "Held for others"). Not |
| MN-264 | `conversion/sessions/for-owner.md` | 229 | None is waiting for your answer. One matter is left undecided for a later step, A4b, and is not asked of you now: what holds when several sessions work in the main checkout at the same time |
| MN-265 | `conversion/sessions/for-owner.md` | 240 | hich launch" and "The model"). The marks themselves are added to the plan by later steps, A4b and the change that designs the executor levels. The note held for those steps now says that the preview m |
| MN-266 | `conversion/sessions/for-owner.md` | 250 | the choice of model is kept apart from the profile. *Done:* the profile is held text for A4b, and the launch rule and the profile both say that a profile never fixes a model ("The executor's profile" |
| MN-267 | `conversion/sessions/for-owner.md` | 262 | e first draft had ten. The rest is a second rule, shown only with the steps that need it. A4b proves the always-on text live before cutover. |
| MN-268 | `conversion/sessions/for-owner.md` | 265 | *Your answer: fine.* *Done:* it stays held text for A4b. |
| MN-269 | `conversion/sessions/mentions.md` | 34 | fts/sessions.mapping.md`, H-S17). Any later edit is the conversion roadmap's, at cutover (A4b). \| |
| MN-270 | `conversion/sessions/mentions.md` | 35 | oday's launches go through Paseo. Any later edit is the conversion roadmap's, at cutover (A4b). \| |
| MN-271 | `conversion/sessions/mentions.md` | 36 | and says nothing about sessions. Any later edit is the conversion roadmap's, at cutover (A4b). \| |
| MN-272 | `conversion/sessions/mentions.md` | 37 | othing about this kit's sessions. Any later edit is the conversion roadmap's, at cutover (A4b). \| |
| MN-273 | `conversion/sessions/progress.md` | 41 | - 22 held items, H-S1 to H-S22, each with its exact target and the text A4b adopts. The nine lines of `mentions.md` that name Paseo or `session-launch` in adopted or drafted text are |
| MN-274 | `conversion/sessions/progress.md` | 44 | - the settlement of H-A6b-1 to H-A6b-8, H-L1, H-A4b-4 and design-review items 2, 7 and 8, each with a locator; |
| MN-275 | `conversion/sessions/progress.md` | 45 | - 12 drafting choices with their reasons, 4 departures, 14 lines of items held for A4b, C1, A1d, the runtime and the roadmap, and 5 inputs read and not taken. |
| MN-276 | `conversion/sessions/progress.md` | 170 | 2 drafted) and four lines for the two default routes. The lines marked "(Q7)" assume that A4b has applied the owner's Q7 answer. Until then `change.execute` runs in the planner session, and those rout |
| MN-277 | `conversion/sessions/progress.md` | 221 | e owner's example of a different model for each planning step. Two lines are new, one for A4b and one for the runtime, and one more is for the plan's marks, which is question N1 for the owner. |
| MN-278 | `conversion/sessions/progress.md` | 527 | last one is still H-S30. H-S4 and H-S7 are changed. The roadmap note changes no text that A4b adopts, so it has no `H-S<n>` number: it is in the mapping's "Held for others", as D5 asks, under the head |
| MN-279 | `conversion/sessions/progress.md` | 534 | eaves that checkout's default branch behind. F3 did not change the clause. It is held for A4b, and the owner's sheet names it as a consequence. |
| MN-280 | `conversion/sessions/progress.md` | 581 | \| D, item 1: a held item for A4b on sessions that share the primary checkout \| applied \| The mapping, "Held for others": the row "Sessions |
| MN-281 | `conversion/sessions/progress.md` | 639 | th a note below the table, and has no `H-S<n>` number.** An `H-S<n>` item gives text that A4b adopts, and this one decides nothing and gives none. F3 did the same for the roadmap. The row alone would |
| MN-282 | `conversion/sessions/progress.md` | 641 | er, and the sheet now says that. It also names the one matter that is left undecided, for A4b, because the reviewer's finding was that the sheet called everything settled when it was not. |
| MN-283 | `drafts/complete.mapping.md` | 3 | ue items, each drafted template and example under `drafts/templates/`, the held items for A4b with their exact text, the renames (none), the 53 rows the other ledgers hold for `change.complete` with t |
| MN-284 | `drafts/complete.mapping.md` | 61 | ## Held items for A4b (exact text) |
| MN-285 | `drafts/complete.mapping.md` | 63 | Additions to adopted or already drafted items. A4b merges each; this workflow edits none of those items. |
| MN-286 | `drafts/complete.mapping.md` | 140 | - **D6 (tooling). The blocked route is explicit.** As execute departure D8; A4b drops the repetition. |
| MN-287 | `drafts/complete.md` | 117 | while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops the repetition at adoption. Like every action, change.complete runs its whole procedure on re-entry: |
| MN-288 | `drafts/complete.md` | 238 | (its H-I1 to H-I3) and this workflow's H-I3 (the blocker entry at change.complete), which A4b merges with the review draft's own held items. The review draft's Kit source, kept: The adopted item of `f |
| MN-289 | `drafts/execute.mapping.md` | 3 | the one drafted rule, each drafted template under `drafts/templates/`, the held items for A4b (additions to adopted items, with their exact text; H-R4 and H-K13 added by R2 from the owner's answers of |
| MN-290 | `drafts/execute.mapping.md` | 10 | Execute: fresh executor session"); the owner has since directed fresh (Q7, point 1), for A4b \| |
| MN-291 | `drafts/execute.mapping.md` | 21 | 9 (Change Review round 1), when it was removed (D3 resolves it; the K card keeps it until A4b); the drafting note is agent wording and carries D3 (the open re-entry step is not added) and the C3 tick |
| MN-292 | `drafts/execute.mapping.md` | 38 | A1; `Applies: linked`; the `change.write` citation (`write-plan`) is a held citation for A4b, since the planning action is adopted (H-K9 below) \| |
| MN-293 | `drafts/execute.mapping.md` | 53 | ## Held items for A4b (exact text) |
| MN-294 | `drafts/execute.mapping.md` | 81 | \| R209b, R210, R211, R212, R213, R214, R268a \| `change.write` › `write-plan` \| A4b, the adopted change workflow (the seven cross-ledger warnings the change checker gained with this change; |
| MN-295 | `drafts/execute.mapping.md` | 133 | `. The owner has since directed that the pair become one delegate step (Q7, point 2), for A4b and C1; the draft keeps the pair until the schema rule exists. |
| MN-296 | `drafts/execute.mapping.md` | 140 | reads topics from `framework.md` alone, renders them clean (review tooling T4). Knock-on: A4b drops the route at adoption (H-K10); its Information lines are the blocker entry's content (H-I2). |
| MN-297 | `drafts/execute.mapping.md` | 143 | R4; owner, 2026-11-09, Change Review count 2 round 1, OF1: "It's part of recovery."), and A4b applies it to every delegating and isolating action, the review drafts included; the audit's replay item 1 |
| MN-298 | `drafts/execute.mapping.md` | 156 | - **Q7 (owner; A4b and C1).** How execution chooses each task's context and executor (owner, 2026-11-09, Change Review count |
| MN-299 | `drafts/execute.mapping.md` | 162 | Owners: A4b applies points 1 to 3 at adoption, and the same pair change in `idea.research`; C1 owns the schema rule of |
| MN-300 | `drafts/execute.md` | 74 | r decision), so that sentence is removed from the drafted Note; the K card keeps it until A4b adopts this draft. The supervising agent ticks the tasks entry after verifying each unit; workers never ca |
| MN-301 | `drafts/execute.md` | 141 | : the role, the alias recorded with its build unknown; the role's declaration is held for A4b as H-K12), repeated here so the rule reads whole; `conversion/execute/catalogue-additions.md` `rule:eviden |
| MN-302 | `drafts/mechanics.mapping.md` | 5 | This file holds draft design text that A4b can adopt. Each item is `held` or `withdrawn`. Its "Decided by" line names what settled it: the planner's |
| MN-303 | `drafts/mechanics.mapping.md` | 14 | rewrite, `Ref:` names only ids that are in a catalogue. An H item is named in a note for A4b, "needs helper H<n>, to build", and not in `Ref:`. `Produces:` names the step's own record entry. Row ids |
| MN-304 | `drafts/mechanics.mapping.md` | 58 | - Step `read-approved-meaning`: no `Ref:` change. Note for A4b: needs helper H17 Chain reader, to build. |
| MN-305 | `drafts/mechanics.mapping.md` | 69 | evidence, unchanged: the record template and the route's writes carry the write. Note for A4b: needs helper H17 Chain reader, to build; needs helper H9 Ledger query, to build. |
| MN-306 | `drafts/mechanics.mapping.md` | 91 | ceptance, unchanged: the record template and the route's writes carry the write. Note for A4b: needs helper H17 Chain reader, to build; needs helper H9 Ledger query, to build. |
| MN-307 | `drafts/mechanics.mapping.md` | 92 | and whether the default is the completion's ancestor" (not yet in a catalogue). Note for A4b: needs helper H19 Link inventory, to build. |
| MN-308 | `drafts/mechanics.mapping.md` | 94 | `:258`, `:379`); the command's Definition gains the sentence of held item H-M86. Note for A4b: needs helper H19 Link inventory, to build. |
| MN-309 | `drafts/mechanics.mapping.md` | 103 | › review, unchanged: the record template and the route's writes carry the write. Note for A4b: needs helper H17 Chain reader, to build. |
| MN-310 | `drafts/mechanics.mapping.md` | 105 | - Step `solution-follows`: no `Ref:` change. Note for A4b: needs helper H17 Chain reader, to build. |
| MN-311 | `drafts/mechanics.mapping.md` | 114 | › review, unchanged: the record template and the route's writes carry the write. Note for A4b: needs helper H12 Review preflight facts, to build. |
| MN-312 | `drafts/mechanics.mapping.md` | 132 | - Step `read-open-items`: no `Ref:` change. Note for A4b: needs helper H9 Ledger query, to build. |
| MN-313 | `drafts/mechanics.mapping.md` | 134 | › review, unchanged: the record template and the route's writes carry the write. Note for A4b: needs helper H9 Ledger query, to build. |
| MN-314 | `drafts/mechanics.mapping.md` | 148 | ord template's and the route's (`schema/action-schema.md:214`, `:258`, `:379`)." Note for A4b: needs helper H6 Target state, to build. |
| MN-315 | `drafts/mechanics.mapping.md` | 202 | and fact `idea.summary`; its writes are the record template's and the route's." Note for A4b: the text also reads the fact "Whether a checkout is another repository", with no catalogue id yet. Note f |
| MN-316 | `drafts/mechanics.mapping.md` | 230 | the read or write out: "This reads and writes through command `session-label`." Note for A4b: the text also reads the fact "Current branch", with no catalogue id yet. |
| MN-317 | `drafts/mechanics.mapping.md` | 237 | d or write out: "This reads and writes through command `target-creation-check`." Note for A4b: the text also reads the fact "Current branch", with no catalogue id yet. |
| MN-318 | `drafts/mechanics.mapping.md` | 307 | s this command itself, whose Definition already spells the reads and writes out. Note for A4b: needs helper H-A1d-1, to build. |
| MN-319 | `drafts/mechanics.mapping.md` | 357 | out: "This reads and writes through command `session` and fact `plan.progress`." Note for A4b: the text also reads the fact "Session state", with no catalogue id yet. |
| MN-320 | `drafts/mechanics.mapping.md` | 364 | e out: "This reads and writes through command `worktree` and command `session`." Note for A4b: the text also reads the fact "Where a write lands", with no catalogue id yet. |
| MN-321 | `drafts/mechanics.mapping.md` | 392 | spells the read or write out: "This reads and writes through command `session`." Note for A4b: the text also reads the fact "`launch-approval` setting" and the fact "Current branch", with no catalogue |
| MN-322 | `drafts/mechanics.mapping.md` | 420 | "This reads and writes through command `branch-cleanup` and command `session`." Note for A4b: needs helper H14 Checkpoint publish and receive, to build. |
| MN-323 | `drafts/mechanics.mapping.md` | 427 | - Text: no added sentence. Note for A4b: the text also reads the fact "Whether a checkout is another repository", with no catalogue id yet. |
| MN-324 | `drafts/mechanics.mapping.md` | 452 | - Text: Note for A4b on H-A1d-1: "Each of the three held parts has one carrier. Writing a follow-up file for the `ideas` branch |
| MN-325 | `drafts/mechanics.mapping.md` | 459 | - Text: Note for A4b on H-K11: "The evidence entry that moves into the Records section is written through the record template a |
| MN-326 | `drafts/mechanics.mapping.md` | 466 | - Text: Note for A4b on H-K3: "Command `integrate` carries the local integration that H-K3 adds." |
| MN-327 | `drafts/mechanics.mapping.md` | 473 | - Text: Note for A4b on H-K1: "Reading `review disposition.coverage`, a field found by the entry's kind, needs helper H9 Ledger |
| MN-328 | `drafts/mechanics.mapping.md` | 527 | - Kind: a note for A4b. |
| MN-329 | `drafts/mechanics.mapping.md` | 528 | -plan` (`review.md:27`) and `review.delivery/read-delivery` (`review.md:122`), a note for A4b on each. |
| MN-330 | `drafts/mechanics.mapping.md` | 529 | - Text: Note for A4b: "needs helper H9, to build: the query `--kind review --of <baseline>` says whether a review entry for thi |
| MN-331 | `drafts/mechanics.mapping.md` | 534 | - Kind: a note for A4b. |
| MN-332 | `drafts/mechanics.mapping.md` | 535 | rsion/workspace/drafts/review.md:218`, step `review.dispose/correction-reach`, a note for A4b. |
| MN-333 | `drafts/mechanics.mapping.md` | 536 | - Text: Note for A4b: "needs helper H9, to build: review rounds so far, counted over the review entries of both ledgers since t |
| MN-334 | `drafts/mechanics.mapping.md` | 662 | entory are added, and H18, H20, H21 and H22 are not (`decisions.md`, principles 3 and 4). A4b uses that file to update `openspec-kit2/docs/rule-mechanics.md`. |
| MN-335 | `drafts/review.mapping.md` | 3 | ch catalogue item and each drafted template under `drafts/templates/`; the held items for A4b (additions to adopted items, with their exact text); the departures from the kit and from the cards, each |
| MN-336 | `drafts/review.mapping.md` | 23 | eview.dispose (explicit) \| G11, G58 \| R52e \| Repeats the preamble's default (tooling T4); A4b drops it \| |
| MN-337 | `drafts/review.mapping.md` | 39 | review.dispose (explicit) \| G20, G58 \| R97 \| Repeats the preamble's default (tooling T4); A4b drops it \| |
| MN-338 | `drafts/review.mapping.md` | 91 | isposition (Write append, Properties of, reach, coverage, round, route; no Template until A4b) \| G31, G56 \| R66c, R67c, R285b \| Held item H-I2 \| |
| MN-339 | `drafts/review.mapping.md` | 114 | md` is not replaced: it summarizes entries and names "review-delivery pass" for entry 12; A4b's rewording ("three lines") is one phrase, listed under H-T5. |
| MN-340 | `drafts/review.mapping.md` | 116 | ## Held items for A4b (exact text) |
| MN-341 | `drafts/review.mapping.md` | 142 | in Part H of the distillation and listed here as a held re-pointing for the frame ledger (A4b's sweep), not changed. |
| MN-342 | `drafts/review.mapping.md` | 177 | ` check and the mapping checker merge no preamble topic from `framework.md` (tooling T4). A4b drops them (H-C1); no design content. |
| MN-343 | `drafts/review.mapping.md` | 184 | edgers. Decided by the owner on 2026-11-09 as drafted (for-owner question 3, option (a)); A4b adds the Template fields. |
| MN-344 | `drafts/review.md` | 3 | the `of` property); the mapping's held items H-I1 to H-I4 name exactly what differs, and A4b adopts the differences and adds the Template fields when it moves the drafted templates (`drafts/templates |
| MN-345 | `drafts/review.md` | 102 | e drafts render clean while the tool reads topics from `framework.md` alone (tooling T4); A4b drops it at adoption. The action leaves only by plan passed, hold, the default findings route (an open lin |
| MN-346 | `drafts/review.md` | 161 | e drafts render clean while the tool reads topics from `framework.md` alone (tooling T4); A4b drops it at adoption. The action leaves only by delivery passed, the default findings route or the default |
| MN-347 | `drafts/review.md` | 338 | nce from the adopted text; the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`. Adopted text: `con |
| MN-348 | `drafts/review.md` | 380 | H-I4 in `drafts/review.mapping.md` name every difference; the Template field is added by A4b when it moves `drafts/templates/idea-ledger/review-disposition.md` into `templates/`. Adopted text: `conve |
| MN-349 | `drafts/routing.mapping.md` | 3 | rows, the held amendment items `H-R<n>` with their exact text, the held items for A6b and A4b, the one edit to `drafts/complete.md`, the departures, the confirmed meaning part by part, the design-revi |
| MN-350 | `drafts/routing.mapping.md` | 172 | ## Held amendment items for A4b (exact text) |
| MN-351 | `drafts/routing.mapping.md` | 174 | carry. S1 edits none of them (design D5.3, RF7). "Where" names the item and the element; A4b merges each. R3 revised these items for design D10 (the project follow-up list): an item that design D10 m |
| MN-352 | `drafts/routing.mapping.md` | 269 | ## Held items for A6b and A4b |
| MN-353 | `drafts/routing.mapping.md` | 284 | - (d) Candidates (Plan Review finding RF8). A4b decides whether each needs a change. |
| MN-354 | `drafts/routing.mapping.md` | 297 | ty, publication, and artifact ownership (only the action that owns a record changes it)." A4b checks the two explanations against the rules it adopts. |
| MN-355 | `drafts/routing.mapping.md` | 303 | with the entry table itself, or with a pointer the session can follow (for-owner Q15). H-A4b-5 (c) holds the sentence on "latest". |
| MN-356 | `drafts/routing.mapping.md` | 308 | ame sentence is the person. Proposed: "or the overlap is unclear or split between ideas". A4b confirms this reading. |
| MN-357 | `drafts/routing.mapping.md` | 311 | Kit source and to H-A6b-2. H-A6b-2 calls the file a stand-in for the live check only, so A4b may remove that sentence instead. |
| MN-358 | `drafts/routing.mapping.md` | 331 | gent-written line would be a new always-on rule and need live proof, so it is held with H-A4b-3. |
| MN-359 | `drafts/routing.mapping.md` | 351 | Round 3 carried four items to the owner and to A4b (the change's `findings.md`, "Round 3"). Design D10 item 11 places each: |
| MN-360 | `drafts/routing.mapping.md` | 360 | 10 while an action runs, because the always-on Statements cannot change in this change (H-A4b-5). They are intended. The plain-language check judges only their wording. |
| MN-361 | `drafts/routing.mapping.md` | 368 | verifies it and settles it" (preamble `open-items`, "What to do with one"). Both are in H-A4b-5 (a). |
| MN-362 | `drafts/routing.mapping.md` | 395 | ation are A1d's (H-A1d-1), and the always-on sentences that read against D10 are held for A4b with no live run (H-A4b-5). |
| MN-363 | `drafts/routing.mapping.md` | 405 | follow-up for the affected idea, now a file of the list (the always-on wording is held, H-A4b-5); each open follow-up for a closing idea is done, dropped or pointed (`routing.close-with-a-trace` › "Ot |
| MN-364 | `drafts/routing.mapping.md` | 411 | d`. A6a settles items 1, 4, 5, 6 and 9. Items 2, 7 and 8 are A6b's and items 3 and 10 are A4b's (held above). |
| MN-365 | `drafts/routing.mapping.md` | 438 | let of `routing.working-mode` keeps the say-back. Either answer is held for live proof at A4b (H-A4b-3). |
| MN-366 | `drafts/routing.mapping.md` | 450 | ). Answered: option 2.** The names end at cutover and are not applied to earlier records. A4b removes the sentence (H-A4b-6, D11), and the pasted "Common purpose" paragraph no longer says "roadmap". |
| MN-367 | `drafts/routing.md` | 3 | r any of their heading lines. Nothing here is accepted design; every item is `draft`, and A4b adopts. |
| MN-368 | `drafts/routing.md` | 112 | topic is `framework.md` `open-items`; held item H-R2 of the mapping gives the exact text A4b adds to it. |
| MN-369 | `drafts/sessions.mapping.md` | 7 | - the held items `H-S<n>`, each with its exact target and the text A4b adopts; |
| MN-370 | `drafts/sessions.mapping.md` | 13 | - the items held for A1d, A4b, C1, the runtime and the roadmap; |
| MN-371 | `drafts/sessions.mapping.md` | 37 | , R2361, R2379b, REG1, DR6, SD2, SD4, SD5, SD6, SD9. Settles H-A6b-2 and H-A6b-7; gives H-A4b-4 what it asks \| A2 (`branch` and `send`); A8 (the overlap check of `start`, and `--unit`); A10 (the condi |
| MN-372 | `drafts/sessions.mapping.md` | 140 | ## Held items for A4b (exact text) |
| MN-373 | `drafts/sessions.mapping.md` | 142 | Each item names its target exactly, gives the passage as it stands and the text A4b adopts. No replacement text names a harness. Items H-S3, H-S6, H-S11, H-S19 and H-S20 cover lines whose wo |
| MN-374 | `drafts/sessions.mapping.md` | 162 | - **Text A4b adopts:** |
| MN-375 | `drafts/sessions.mapping.md` | 167 | - **Text A4b adopts:** |
| MN-376 | `drafts/sessions.mapping.md` | 176 | - **Text A4b adopts**, two lines added to the trailer block after `Osgk-Target:`: |
| MN-377 | `drafts/sessions.mapping.md` | 199 | - **Text A4b adopts:** |
| MN-378 | `drafts/sessions.mapping.md` | 208 | - **Text A4b adopts:** |
| MN-379 | `drafts/sessions.mapping.md` | 226 | - **Text A4b adopts:** |
| MN-380 | `drafts/sessions.mapping.md` | 235 | - **Text A4b adopts:** |
| MN-381 | `drafts/sessions.mapping.md` | 244 | - **Text A4b adopts:** |
| MN-382 | `drafts/sessions.mapping.md` | 253 | - **Text A4b adopts:** |
| MN-383 | `drafts/sessions.mapping.md` | 263 | - **Text A4b adopts:** |
| MN-384 | `drafts/sessions.mapping.md` | 273 | - **Text A4b adopts:** |
| MN-385 | `drafts/sessions.mapping.md` | 282 | - **Text A4b adopts:** |
| MN-386 | `drafts/sessions.mapping.md` | 291 | - **Text A4b adopts:** |
| MN-387 | `drafts/sessions.mapping.md` | 296 | - **Text A4b adopts:** |
| MN-388 | `drafts/sessions.mapping.md` | 305 | - **Text A4b adopts:** |
| MN-389 | `drafts/sessions.mapping.md` | 310 | - **Text A4b adopts:** |
| MN-390 | `drafts/sessions.mapping.md` | 314 | - **Why:** points 6 and 7, and A6a's H-A6b-2 and H-A4b-4. The last sentence of (a) is the stand-in that A6a's plain-language item D25 proposed to keep. A4b may r |
| MN-391 | `drafts/sessions.mapping.md` | 319 | - **Text A4b adopts:** |
| MN-392 | `drafts/sessions.mapping.md` | 324 | - **Text A4b adopts:** |
| MN-393 | `drafts/sessions.mapping.md` | 329 | - **Text A4b adopts:** |
| MN-394 | `drafts/sessions.mapping.md` | 334 | - **Text A4b adopts:** |
| MN-395 | `drafts/sessions.mapping.md` | 343 | - **Text A4b adopts:** |
| MN-396 | `drafts/sessions.mapping.md` | 352 | - **Text A4b adopts:** |
| MN-397 | `drafts/sessions.mapping.md` | 357 | - **Text A4b adopts:** |
| MN-398 | `drafts/sessions.mapping.md` | 361 | says "How a session is started in another repository is roadmap item A6b's"; at adoption A4b points it at `sessions.another-repository`. |
| MN-399 | `drafts/sessions.mapping.md` | 377 | rget (a):** `W/drafts/execute.md`, `change.execute`, the Context and Profile fields, when A4b applies the owner's Q7 answer, point 1 (H-A4b-1 of `drafts/routing.mapping.md`). |
| MN-400 | `drafts/sessions.mapping.md` | 378 | - **Text A4b adopts:** |
| MN-401 | `drafts/sessions.mapping.md` | 387 | - **Text A4b adopts:** |
| MN-402 | `drafts/sessions.mapping.md` | 406 | - **Text A4b adopts:** |
| MN-403 | `drafts/sessions.mapping.md` | 411 | - **Text A4b adopts:** |
| MN-404 | `drafts/sessions.mapping.md` | 415 | th sentences are in the always-on set that A6a tested live, so they are held with A6a's H-A4b-5 and proved live by A4b with the rest of that set. |
| MN-405 | `drafts/sessions.mapping.md` | 421 | - **Text A4b adopts:** |
| MN-406 | `drafts/sessions.mapping.md` | 427 | - **Text A4b adopts:** |
| MN-407 | `drafts/sessions.mapping.md` | 438 | - **Text A4b adopts:** |
| MN-408 | `drafts/sessions.mapping.md` | 453 | - **Text A4b adopts:** |
| MN-409 | `drafts/sessions.mapping.md` | 471 | - **Text A4b adopts:** |
| MN-410 | `drafts/sessions.mapping.md` | 486 | - **Text A4b adopts:** |
| MN-411 | `drafts/sessions.mapping.md` | 502 | - **Text A4b adopts:** |
| MN-412 | `drafts/sessions.mapping.md` | 508 | - **Text A4b adopts:** |
| MN-413 | `drafts/sessions.mapping.md` | 513 | - **Text A4b adopts:** |
| MN-414 | `drafts/sessions.mapping.md` | 524 | - **Text A4b adopts:** |
| MN-415 | `drafts/sessions.mapping.md` | 537 | - **Text A4b adopts:** |
| MN-416 | `drafts/sessions.mapping.md` | 543 | - **Text A4b adopts:** |
| MN-417 | `drafts/sessions.mapping.md` | 548 | - **Text A4b adopts:** |
| MN-418 | `drafts/sessions.mapping.md` | 557 | pec-kit2/templates/`. `W/drafts/templates/` holds a drafted copy of the same files, which A4b adopts (`drafts/review.mapping.md`, "Drafted templates"). Its line numbers differ, and it has one more exa |
| MN-419 | `drafts/sessions.mapping.md` | 559 | \| # \| Target \| As it stands \| Text A4b adopts \| |
| MN-420 | `drafts/sessions.mapping.md` | 601 | - **Text A4b adopts**, for each action: |
| MN-421 | `drafts/sessions.mapping.md` | 799 | "From" is the session that takes the route. Until A4b applies the owner's Q7 answer (H-A4b-1, with H-S21), `change.execute` is `same` and `planner`: it runs in |
| MN-422 | `drafts/sessions.mapping.md` | 933 | rule `sessions.planner-session`. An always-on rule needs live proof, so this is held for A4b ("Held for others"). |
| MN-423 | `drafts/sessions.mapping.md` | 1001 | \| `sessions.planner` joins the always-on set \| A4b \| A new always-on rule needs the live proof A4b gives that set, with A6a's H-A4b-3 to H-A4b-6. Since F1 it |
| MN-424 | `drafts/sessions.mapping.md` | 1002 | \| Which Ref lines cite the pasted rules \| A4b \| `sessions.planner-session`, `sessions.context` and the other pasted rules are shown with the actions tha |
| MN-425 | `drafts/sessions.mapping.md` | 1003 | \| A written state line \| A4b \| Decision 1: added only if A4b's live test shows that the agent loses track of the label without one \| |
| MN-426 | `drafts/sessions.mapping.md` | 1005 | \| The order in which `model-roles` resolves a pair \| A4b, C1 \| `sessions.launches` › "The model" puts the pair the plan or an agreed orchestration names before the |
| MN-427 | `drafts/sessions.mapping.md` | 1021 | , when the integration runs from the primary checkout \| Decided by the owner, 2026-11-16. A4b adopts the text; the runtime builds it \| **Decided, and no longer held.** When the cleanup runs from the p |
| MN-428 | `drafts/sessions.mapping.md` | 1022 | \| Sessions that share the primary checkout \| A4b, with the complete drafts \| Several sessions work in the primary checkout at the same time: the planner se |
| MN-429 | `drafts/sessions.mapping.md` | 1023 | \| The plan's marks for each task's context and executor level \| A4b, C1 \| The owner's Q7 answer of 2026-11-09 says that "the owner's execution approval covers them". After C3 |
| MN-430 | `drafts/sessions.mapping.md` | 1094 | For A4b, when it adopts these drafts together with the complete drafts (`W/drafts/complete.md` and its mapping). N |
| MN-431 | `drafts/sessions.md` | 374 | ion), the owner's Q7 answer on executor levels (`drafts/execute.mapping.md`, Q7, held for A4b and C1). Baseline for "A project's own sessions": `.openspec-kit/standards/harness-workspaces.md#Work sess |
| MN-432 | `drafts/sessions.md` | 617 | bel` settles A6a's held items H-A6b-2 and H-A6b-7, and returns the label it replaces as H-A4b-4 asks (`drafts/routing.mapping.md`). Baseline it replaces at cutover: `.openspec-kit/bin/session-handoff. |
| MN-433 | `drafts/templates/change-ledger/blocker.md` | 1 | ed `blocker` as the schema names it. Which ledger declares it is A1a's held item H-K3 for A4b and is not decided here; the file sits under change-ledger/ because change.execute's blocked route writes |

## Rows held for the routing layer

| Ledger | Rows with a `routing-layer:` destination |
|---|---|
| planning | 91 |
| frame | 230 |
| change | 25 |
| review | 24 |
| execute | 8 |
| complete | 6 |
