# Design · skip-blank-rows

## Context

`importer/csv_import.py` reads a CSV file of contacts and stops with an error at the first blank row. The project's tests live in `tests/` and run with `pytest`; its testing guide states no level, so Start applies.

## Decision

`import_contacts()` skips blank rows and counts them. Its summary line, printed at the end, adds the count: "imported 12 contacts, skipped 2 blank rows".

## Claims

1. Blank rows are skipped, and the rows after them are imported.
2. The summary line reports the number of blank rows skipped.
