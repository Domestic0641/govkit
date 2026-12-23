# Project guide

> Copy to the project, fill in, and keep it to one page. The rules are in `govkit standard code-design`, `testing` and `test-operations`; write here only what is particular to this project.

## Layout

| Folder | Holds | May import |
|---|---|---|
| `src/app/core/` | decisions: plain functions of their inputs | the standard library, `core` |
| `src/app/io/` | files, databases, services | `core` |
| `src/app/defs/` | Dagster definitions: wiring only | `core`, `io` |
| `tests/everyday/` | tests in memory | |
| `tests/feature/`, one folder for each feature | tests with real processes or services | |
| `tests/live/` | checks against real external systems | |

## Commands

- While coding: `uv run pytest tests/everyday/test_orders.py`
- The project's check: `uv run --locked python tools/check.py`
- Before a release: the check, then every feature set.
- The check prints its failures last, because a long output is shortened.

## Settings

- Everyday budget: `check.timeout` in `govkit.yaml`.
- Feature sets and the folders they cover: `check.feature.sets` in `govkit.yaml`.
- Structure rules, limits and old breaks: `pyproject.toml` and `tools/structure-baseline.json`.
- Cleanup: `cleanup` in `govkit.yaml`.

## Example: an orders table in Dagster

| What must hold | Where it is checked |
|---|---|
| A cancelled order is left out; the newest copy of an order wins | everyday test of the plain function in `core` |
| An order id is unique and never empty; today's rows arrived | asset check on the real table |
| All definitions load | one everyday test, or a feature test if loading starts a process |
| The warehouse connection writes and reads a table | feature test, run when `io` changes |

Do not write a test for each asset, and do not copy an asset check into a fixture test.
