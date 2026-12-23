"""The project's check (copy to tools/check.py): Ruff, import-linter, the everyday tests and jscpd. Standard library only.

Run `uv run --locked python tools/check.py`. BASELINE lists old Ruff breaks as a count per file and rule: a higher count fails,
a lower one fails until `--shrink` lowers it, `--start` writes it only when there is none. Limit: fixing one break while adding
another of the same rule in the same file keeps the count; the diff still shows it to the reviewer.
"""

import json
import os
import subprocess
import sys
import tempfile
from collections import defaultdict
from pathlib import Path

FOLDERS = ["src", "tests"]  # all that is looked at, so the .venv that uv builds is never read
EVERYDAY = "tests/everyday"
BASELINE = Path("tools/structure-baseline.json")
LONG_FILE = 400


def run(*command, **options):
    env = {**os.environ, "PYTHONPATH": "src"}  # check this copy's code, not an installed one
    sys.stdout.flush()
    return subprocess.run(command, check=False, env=env, **options)


def captured(*command):
    result = run(*command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    return result.returncode == 0, result.stdout.rstrip()


def ruff_breaks(folders):
    options = ["--no-cache", "--exit-zero", "--output-format=json"]
    result = run(sys.executable, "-m", "ruff", "check", *options, *folders, capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"Ruff could not run:\n{result.stderr}")
    found = defaultdict(list)
    for item in json.loads(result.stdout):
        path = Path(item["filename"]).resolve().relative_to(Path.cwd()).as_posix()
        found[path, item["code"] or "syntax"].append(f"{path}:{item['location']['row']}: {item['message']}")
    return found


def listed():
    table = json.loads(BASELINE.read_text()) if BASELINE.exists() else {}
    return {(path, rule): n for path, rules in table.items() for rule, n in rules.items()}


def write_list(counts):
    table = defaultdict(dict)
    for (path, rule), n in sorted(counts.items()):
        if n:
            table[path][rule] = n
    BASELINE.parent.mkdir(parents=True, exist_ok=True)
    BASELINE.write_text(json.dumps(table, indent=2) + "\n")


def ruff(folders, mode):
    found, old, out = ruff_breaks(folders), listed(), []
    if mode == "--start" and BASELINE.exists():
        return False, f"{BASELINE} already exists; --start never replaces it. Fix the new breaks, or use --shrink."
    elif mode:
        lowered = {key: min(n, len(found.get(key, []))) for key, n in old.items()}
        old = {key: len(lines) for key, lines in found.items()} if mode == "--start" else lowered
        write_list(old)
    ok = True
    for key in sorted(set(found) | set(old)):
        now, allowed, (path, rule) = len(found.get(key, [])), old.get(key, 0), key
        if now == allowed:
            continue
        ok = False
        counts = f"Ruff {rule} in {path}: {now} found, {allowed} listed."
        if now > allowed:
            out.append(f"{counts} Fix the new break (split a complex function; else do as the message says):")
            out += [f"  {line}" for line in found[key]]
        else:
            out.append(f"{counts} Run `python tools/check.py --shrink`.")
    return ok, "\n".join(out)


def duplicates(folders):
    if not (tool := Path("node_modules/.bin/jscpd")).exists():
        print("review: duplicate code was not checked; add jscpd: npm install --save-dev --save-exact jscpd@5.4.4")
        return
    with tempfile.TemporaryDirectory() as out:
        result = run(str(tool), "--silent", "--format", "python", "--reporters", "json", "--output", out, *folders, capture_output=True)
        report = Path(out, "jscpd-report.json")
        if result.returncode != 0 or not report.exists():
            print("review: duplicate code was not checked; jscpd failed")
            return
        prefix = f"{folders[0]}/" if len(folders) == 1 else ""  # jscpd drops the folder when given only one
        for clone in json.loads(report.read_text())["duplicates"]:
            first, second = (f"{prefix}{f['name']}:{f['start']}-{f['end']}" for f in (clone["firstFile"], clone["secondFile"]))
            print(f"review: duplicate code {first} and {second}")


def long_files(folders):
    for path in sorted(p for folder in folders for p in Path(folder).rglob("*.py")):
        if (lines := len(path.read_bytes().splitlines())) > LONG_FILE:
            print(f"review: {path.as_posix()} is {lines} lines (over {LONG_FILE})")


def main(mode):
    if mode not in (None, "--start", "--shrink"):
        sys.exit("usage: check.py [--start | --shrink]")
    folders = [f for f in FOLDERS if Path(f).is_dir()]
    lint = str(Path(sys.executable).with_name("lint-imports"))
    results = [("Ruff", *ruff(folders, mode)), ("import-linter", *captured(lint, "--no-cache", "--no-logo"))]
    results.append(("everyday tests", *captured(sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", EVERYDAY)))
    duplicates(folders)
    long_files(folders)
    for _, _, text in sorted(results, key=lambda r: not r[1]):  # failures last: a delivery report keeps the end
        print(text)
    if failed := [name for name, ok, _ in results if not ok]:
        sys.exit(f"Check failed: {', '.join(failed)}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
