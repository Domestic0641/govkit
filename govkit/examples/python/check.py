"""The project's check (copy to tools/check.py): Ruff, grimp, the everyday tests and jscpd. Standard library only.

Run `uv run --locked python tools/check.py --base main` (or add `--quick` to leave out the everyday tests and the duplicate report). Compares the working tree against the merge-base
with `--base` (or origin/HEAD, falling back to `main`) and reads `[tool.structure]` from `pyproject.toml`.
Exact structure rules stop the run; judgements (pure modules, moved breaks, long files, duplicates) print `review:`.
"""

import ast
import hashlib
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import tomllib
from collections import Counter, defaultdict, deque
from importlib.machinery import PathFinder
from pathlib import Path
from unittest import mock

DEFAULT_SRC_DIRS = [".", "src"]
EXCLUDE_DIRS = {".venv", "venv", ".git", "node_modules", "tests", "build", "dist", "__pycache__"}
EVERYDAY = "tests/everyday"
LONG_FILE = 400
IMPORT_FIX = "How to fix: move what both sides need into a module below them, or do the I/O in the caller and pass its result in."


def run(*command, cwd=None, **options):
    env = {**os.environ, "PYTHONPATH": "src"}  # check this copy's code, not an installed one
    sys.stdout.flush()
    return subprocess.run(command, check=False, cwd=cwd, env=env, **options)


def captured(*command, cwd=None):
    result = run(*command, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    return result.returncode == 0, result.stdout.rstrip()


def resolve_base(cli_base=None):
    ref = cli_base
    if not ref:
        sym = run("git", "symbolic-ref", "--short", "refs/remotes/origin/HEAD", capture_output=True, text=True)
        raw = sym.stdout.strip() if sym.returncode == 0 else ""
        ref = raw.removeprefix("origin/") if raw else "main"
    mb = run("git", "merge-base", "HEAD", ref, capture_output=True, text=True)
    if mb.returncode != 0 or not mb.stdout.strip():
        sys.exit(f"Could not resolve base ref {ref!r} with `git merge-base HEAD {ref}`:\n{mb.stderr.strip()}")
    return ref, mb.stdout.strip()


def read_structure(pyproject_path, default_src_dirs=DEFAULT_SRC_DIRS):
    path = Path(pyproject_path)
    data = tomllib.loads(path.read_text(encoding="utf-8")) if path.is_file() else {}
    table = data.get("tool", {}).get("structure", {})
    return {
        "layers": list(table.get("layers", [])),
        "pure": list(table.get("pure", [])),
        "io": list(table.get("io", [])),
        "src_dirs": list(table.get("src_dirs", default_src_dirs)),
    }


def extract_archive(commit, dest):
    res = subprocess.run(["git", "archive", commit], check=False, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if res.returncode != 0:
        sys.exit(f"Could not archive base commit {commit}:\n{res.stderr.decode('utf-8', 'replace').strip()}")
    with tarfile.open(fileobj=io.BytesIO(res.stdout), mode="r:") as tar:
        tar.extractall(dest, filter="data")


def func_spans(source):
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return []
    spans, scope = [], []

    def visit(node):
        if isinstance(node, ast.ClassDef):
            scope.append(node.name)
            for child in ast.iter_child_nodes(node):
                visit(child)
            scope.pop()
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            scope.append(node.name)
            digest = hashlib.sha256(ast.dump(node, include_attributes=False).encode("utf-8")).hexdigest()
            spans.append((node.lineno, node.end_lineno or node.lineno, ".".join(scope), digest))
            for child in ast.iter_child_nodes(node):
                visit(child)
            scope.pop()
        else:
            for child in ast.iter_child_nodes(node):
                visit(child)

    visit(tree)
    return spans


def enclosing_func(spans, line):
    matches = [s for s in spans if s[0] <= line <= s[1]]
    if not matches:
        return "", ""
    _, _, qname, digest = min(matches, key=lambda s: (s[1] - s[0], -s[0]))
    return qname, digest


def normalize_msg(message):
    return re.sub(r"\b\d+\b", "#", message)


def parse_ruff_json(raw_json, root):
    root_path = Path(root).resolve()
    spans_cache = {}
    counts = Counter()
    samples = {}
    for item in json.loads(raw_json):
        file_path = Path(item["filename"]).resolve()
        try:
            rel = file_path.relative_to(root_path).as_posix()
        except ValueError:
            rel = file_path.as_posix()
        if rel not in spans_cache:
            try:
                source = file_path.read_text(encoding="utf-8", errors="replace")
            except OSError:
                source = ""
            spans_cache[rel] = func_spans(source)
        row = item.get("location", {}).get("row", 0)
        qname, digest = enclosing_func(spans_cache[rel], row)
        code = item["code"] or "syntax"
        key = (rel, code, qname, normalize_msg(item["message"]), digest)
        counts[key] += 1
        samples.setdefault(key, f"{rel}:{row}: {code} {item['message']}")
    return counts, samples


def ruff_breaks(root, config_path=None):
    options = ["--no-cache", "--exit-zero", "--output-format=json"]
    if config_path and Path(config_path).is_file():
        options += ["--config", str(Path(config_path).resolve())]
    result = run(sys.executable, "-m", "ruff", "check", *options, ".", cwd=root, capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"Ruff could not run:\n{result.stderr}")
    return parse_ruff_json(result.stdout, root)


def new_ruff(old_counts, now_counts, samples=None):
    old_c, now_c = Counter(old_counts), Counter(now_counts)
    added = now_c - old_c
    removed = old_c - now_c
    removable = defaultdict(list)
    for rkey, count in sorted(removed.items()):
        if rkey[2]:  # only FunctionDef/AsyncFunctionDef have non-empty qualified_func_name
            removable[rkey[1:]].extend([rkey[0]] * count)
    unmatched = []
    reviews = []
    for key in sorted(added):
        path, code, qname, norm_msg, digest = key
        for _ in range(added[key]):
            matched_from = None
            if qname:
                candidates = removable.get((code, qname, norm_msg, digest), [])
                for i, rpath in enumerate(candidates):
                    if rpath != path:
                        matched_from = candidates.pop(i)
                        break
            if matched_from is not None:
                reviews.append(f"review: an old break moved to {path} from {matched_from} ({code}: {qname})")
            else:
                line = samples.get(key) if samples else None
                unmatched.append(line or f"{path}: {code} {norm_msg}")
    return not unmatched, unmatched, reviews


def _has_python_files(directory):
    for root_dir, dirs, files in os.walk(directory):
        dirs[:] = [d for d in dirs if not d.startswith(".") and d not in EXCLUDE_DIRS]
        if any(f.endswith(".py") for f in files):
            return True
    return False


def discover_roots(root, src_dirs=DEFAULT_SRC_DIRS):
    root_path = Path(root).resolve()
    search_paths, seen = [], set()
    for rel in src_dirs:
        p = (root_path / rel).resolve()
        if p.is_dir() and p not in seen:
            search_paths.append(p)
            seen.add(p)
    roots = set()
    for base_dir in search_paths:
        for child in sorted(base_dir.iterdir()):
            if "." in child.name.removesuffix(".py"):
                continue  # no import can name it, so it closes no cycle and is no layer; Ruff still checks it
            if child.is_file() and child.suffix == ".py" and child.stem != "__init__":
                roots.add(child.stem)
            elif child.is_dir():
                if child.name.startswith(".") or child.name in EXCLUDE_DIRS:
                    continue
                if child.resolve() in seen:
                    continue
                if (child / "__init__.py").is_file() or _has_python_files(child):
                    roots.add(child.name)
    return search_paths, sorted(roots)


def project_finder(search_paths):
    """Finds a root in the project's folders only: Python's own finder prefers loaded and built-in modules (json, io)."""
    paths = [str(p) for p in search_paths]
    return lambda name, package=None: PathFinder.find_spec(name, paths)


def build_edges(root, src_dirs):
    search_paths, roots = discover_roots(root, src_dirs)
    if not roots:
        return set()
    import grimp

    with mock.patch("importlib.util.find_spec", project_finder(search_paths)):  # how grimp finds each root
        graph = grimp.build_graph(*roots, include_external_packages=True, cache_dir=None)
    return {
        (mod, imp)
        for mod in graph.modules
        for imp in graph.find_modules_directly_imported_by(mod)
    }


def _build_adj(edges):
    adj = defaultdict(set)
    for src, dst in edges:
        adj[src].add(dst)
    return adj


def _bfs_path(adj, start, is_goal):
    if is_goal(start):
        return [start]
    seen = {start}
    queue = deque([[start]])
    while queue:
        path = queue.popleft()
        for nxt in sorted(adj.get(path[-1], ())):
            if nxt in seen:
                continue
            new_path = path + [nxt]
            if is_goal(nxt):
                return new_path
            seen.add(nxt)
            queue.append(new_path)
    return None


def cycle(adj, src, dst):
    direct = _bfs_path(adj, dst, lambda m: m == src)
    if direct:
        return [src, *direct]
    sp, dp = src.split("."), dst.split(".")
    n = 0
    while n < min(len(sp), len(dp)) and sp[n] == dp[n]:
        n += 1
    if n < len(sp) and n < len(dp):
        prefix = sp[:n]
        sib_adj = defaultdict(set)
        for u, targets in adj.items():
            up = u.split(".")
            if (n == 0 or up[:n] == prefix) and len(up) > n:
                su = ".".join(up[: n + 1])
                for v in targets:
                    vp = v.split(".")
                    if (n == 0 or vp[:n] == prefix) and len(vp) > n:
                        sv = ".".join(vp[: n + 1])
                        if su != sv:
                            sib_adj[su].add(sv)
        s_sib, d_sib = ".".join(sp[: n + 1]), ".".join(dp[: n + 1])
        sib_path = _bfs_path(sib_adj, d_sib, lambda m: m == s_sib)
        if sib_path:
            return [s_sib, *sib_path]
    return None


def _matches_any(mod, prefixes):
    return any(mod == p or mod.startswith(p + ".") for p in prefixes)


def _layer_index(mod, layers):
    best_idx, best_len = None, -1
    for i, layer in enumerate(layers):
        if (mod == layer or mod.startswith(layer + ".")) and len(layer) > best_len:
            best_idx, best_len = i, len(layer)
    return best_idx


def new_imports(old_edges, now_edges, *, layers=(), pure=(), io=(), old_pure=()):
    old_set, now_set = set(old_edges), set(now_edges)
    added = sorted(now_set - old_set)
    adj = _build_adj(now_set)
    rev = _build_adj((b, a) for a, b in now_set)
    nodes = set(adj) | set(rev)
    violations = []
    seen = set()

    def add(msg):
        if msg not in seen:
            seen.add(msg)
            violations.append(msg)

    for a, b in added:
        if path := cycle(adj, a, b):
            add(f"New import cycle via {a} -> {b}: {' -> '.join(path)}")
        la, lb = _layer_index(a, layers), _layer_index(b, layers)
        if la is not None and lb is not None and la > lb:
            add(f"Upward layer import: {a} ({layers[la]}) -> {b} ({layers[lb]})")
        if pure and io:
            to_pure = _bfs_path(rev, a, lambda m: _matches_any(m, pure))
            if to_pure:
                to_io = _bfs_path(adj, b, lambda m: _matches_any(m, io))
                if to_io:
                    full = list(reversed(to_pure)) + to_io
                    add(f"Pure module reaches I/O via new import {a} -> {b}: {' -> '.join(full)}")

    added_pure = [p for p in pure if p not in set(old_pure)]
    if added_pure and io:
        for mod in sorted(nodes):
            if _matches_any(mod, added_pure):
                to_io = _bfs_path(adj, mod, lambda m: _matches_any(m, io))
                if to_io:
                    add(f"Newly pure module reaches I/O: {' -> '.join(to_io)}")

    return violations


def changed_py_files(merge_base):
    files = set()
    diff = run("git", "diff", "--name-only", merge_base, capture_output=True, text=True)
    if diff.returncode == 0:
        files.update(line.strip().replace("\\", "/") for line in diff.stdout.splitlines() if line.strip())
    untracked = run("git", "ls-files", "--others", "--exclude-standard", capture_output=True, text=True)
    if untracked.returncode == 0:
        files.update(line.strip().replace("\\", "/") for line in untracked.stdout.splitlines() if line.strip())
    return {f for f in files if f.endswith(".py")}


def _norm_rel(path_str):
    return path_str.replace("\\", "/").removeprefix("./")


def filter_duplicates(clones, changed, prefix=""):
    lines = []
    for clone in clones:
        first_name = _norm_rel(prefix + clone["firstFile"]["name"])
        second_name = _norm_rel(prefix + clone["secondFile"]["name"])
        if first_name in changed or second_name in changed:
            first = f"{first_name}:{clone['firstFile']['start']}-{clone['firstFile']['end']}"
            second = f"{second_name}:{clone['secondFile']['start']}-{clone['secondFile']['end']}"
            lines.append(f"review: duplicate code {first} and {second}")
    return lines


def duplicates(folders, changed):
    if not folders:
        return
    local_bin = Path("node_modules/.bin/jscpd")
    tool = str(local_bin) if local_bin.exists() else shutil.which("jscpd")
    if not tool:
        print("review: duplicate code was not checked; add jscpd: npm install --save-dev --save-exact jscpd@5.4.4")
        return
    with tempfile.TemporaryDirectory() as out:
        result = run(
            tool, "--silent", "--format", "python", "--reporters", "json",
            "--ignore", "**/.venv/**,**/venv/**,**/node_modules/**,**/.git/**,**/__pycache__/**",
            "--output", out, *folders, capture_output=True,
        )
        report = Path(out, "jscpd-report.json")
        if result.returncode != 0 or not report.exists():
            print("review: duplicate code was not checked; jscpd failed")
            return
        prefix = f"{folders[0]}/" if len(folders) == 1 else ""  # jscpd drops the folder when given only one
        for line in filter_duplicates(json.loads(report.read_text(encoding="utf-8"))["duplicates"], changed, prefix):
            print(line)


def long_files(changed):
    for rel in sorted(changed):
        path = Path(rel)
        if not path.is_file():
            continue
        lines = len(path.read_bytes().splitlines())
        if lines > LONG_FILE:
            print(f"review: {rel} is {lines} lines (over {LONG_FILE})")


def parse_args(argv):
    cli_base = None
    quick = False
    i = 0
    while i < len(argv):
        arg = argv[i]
        if arg == "--base" and i + 1 < len(argv):
            cli_base = argv[i + 1]
            i += 2
        elif arg.startswith("--base="):
            cli_base = arg.split("=", 1)[1]
            i += 1
        elif arg == "--quick":
            quick = True
            i += 1
        else:
            sys.exit("usage: check.py [--base <ref>] [--quick]")
    return cli_base, quick


def main(argv=None):
    cli_base, quick = parse_args(sys.argv[1:] if argv is None else argv)
    _, merge_base = resolve_base(cli_base)
    cwd = Path.cwd()
    pyproject = cwd / "pyproject.toml"
    now_cfg = read_structure(pyproject)

    if now_cfg["pure"]:
        print(f"review: pure modules (pyproject.toml [tool.structure].pure): {', '.join(now_cfg['pure'])}")

    with tempfile.TemporaryDirectory() as tmp:
        base_dir = Path(tmp)
        extract_archive(merge_base, base_dir)
        old_cfg = read_structure(base_dir / "pyproject.toml", now_cfg["src_dirs"])  # same module names on first adoption

        config_arg = pyproject if pyproject.is_file() else None
        old_ruff, _ = ruff_breaks(base_dir, config_arg)
        now_ruff, now_samples = ruff_breaks(cwd, config_arg)
        ruff_ok, ruff_unmatched, ruff_reviews = new_ruff(old_ruff, now_ruff, now_samples)
        for line in ruff_reviews:
            print(line)
        ruff_msg = ""
        if not ruff_ok:
            ruff_msg = "New Ruff breaks (fix them; split a complex function, else do as the message says):\n" + "\n".join(
                f"  {line}" for line in ruff_unmatched
            )

        old_edges = build_edges(base_dir, old_cfg["src_dirs"])
        now_edges = build_edges(cwd, now_cfg["src_dirs"])
        imp_violations = new_imports(
            old_edges,
            now_edges,
            layers=now_cfg["layers"],
            pure=now_cfg["pure"],
            io=now_cfg["io"],
            old_pure=old_cfg["pure"],
        )
        imp_ok = not imp_violations
        imp_msg = "\n".join([*imp_violations, IMPORT_FIX]) if imp_violations else ""

    results = [("Ruff", ruff_ok, ruff_msg), ("structure", imp_ok, imp_msg)]
    if not quick and Path(EVERYDAY).is_dir():
        results.append(("everyday tests", *captured(sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", EVERYDAY)))

    changed = changed_py_files(merge_base)
    if not quick:
        dup_folders = [d for d in dict.fromkeys([*now_cfg["src_dirs"], "tests"]) if Path(d).is_dir()]
        if "." in dup_folders:
            dup_folders = ["."]
        duplicates(dup_folders, changed)
    long_files(changed)

    for _, _, text in sorted(results, key=lambda r: not r[1]):  # failures last: a delivery report keeps the end
        if text:
            print(text)
    if failed := [name for name, ok, _ in results if not ok]:
        sys.exit(f"Check failed: {', '.join(failed)}")


if __name__ == "__main__":
    main()
