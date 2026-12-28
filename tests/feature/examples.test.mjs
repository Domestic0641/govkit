// The shipped examples (govkit/examples/): the times reporter run by Node's own test runner on the small example, in one child process.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, existsSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

const examples = join(import.meta.dirname, '..', '..', 'govkit', 'examples'), dirs = [];
after(() => { for (const d of dirs) rmSync(d, {recursive: true, force: true}); });
const runExample = env => {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-examples-')); dirs.push(dir);
  const out = join(dir, 'times.json');
  const r = spawnSync(process.execPath, ['--test', `--test-reporter=${join(examples, 'test-times.mjs')}`, '--test-reporter-destination=stdout', join(examples, 'small.example.mjs')],
    {encoding: 'utf8', env: {...process.env, NODE_TEST_CONTEXT: undefined, ...env(out)}});   // a child told it is a runner's child would report to its parent
  return {r, out};
};

test('the reporter writes each test file with its seconds and tests only when GOVKIT_TEST_TIMES names a file; the example passes', () => {
  const {r, out} = runExample(o => ({GOVKIT_TEST_TIMES: o}));
  assert.equal(r.status, 0, r.stdout + r.stderr); assert.equal(r.stdout, '', 'the reporter prints nothing');
  const doc = JSON.parse(readFileSync(out, 'utf8')), file = join(examples, 'small.example.mjs');
  assert.deepEqual(Object.keys(doc.files), [file]);
  assert.equal(doc.files[file].tests, 1); assert.ok(doc.files[file].seconds >= 0);
  assert.deepEqual(doc.slowest.map(t => [t.file, typeof t.name, typeof t.seconds]), [[file, 'string', 'number']]);
  const none = runExample(o => ({GOVKIT_TEST_TIMES: ''}));
  assert.equal(none.r.status, 0); assert.equal(existsSync(none.out), false, 'no file without the variable');
});

test('everyday-guard reads GOVKIT_GUARD_BASELINE, allows listed violations, and fails stale entries', () => {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-guard-')); dirs.push(dir);
  const bad = join(dir, 'bad.test.mjs'), stale = join(dir, 'stale.test.mjs'), baseline = join(dir, 'baseline.txt');
  writeFileSync(bad, `import {test} from 'node:test'; import {execFileSync} from 'node:child_process'; test('spawns', () => { execFileSync(process.execPath, ['-e', '']); });\n`);
  writeFileSync(stale, `import {test} from 'node:test'; test('clean', () => {});\n`);
  const run = (target, list) => {
    writeFileSync(baseline, list);
    return spawnSync(process.execPath, ['--import', join(examples, 'everyday-guard.mjs'), '--test', target],
      {cwd: dir, encoding: 'utf8', env: {...process.env, NODE_TEST_CONTEXT: undefined, GOVKIT_GUARD_BASELINE: baseline}});
  };
  const blocked = run(bad, '');
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stdout + blocked.stderr, /may not start a process/);
  const allowed = run(bad, 'bad.test.mjs\n');
  assert.equal(allowed.status, 0, allowed.stdout + allowed.stderr);
  rmSync(baseline);   // a missing list means no exceptions, not a crash and not a pass
  const unlisted = spawnSync(process.execPath, ['--import', join(examples, 'everyday-guard.mjs'), '--test', bad],
    {cwd: dir, encoding: 'utf8', env: {...process.env, NODE_TEST_CONTEXT: undefined, GOVKIT_GUARD_BASELINE: baseline}});
  assert.notEqual(unlisted.status, 0);
  assert.match(unlisted.stdout + unlisted.stderr, /may not start a process/);
  const unused = run(stale, 'stale.test.mjs\n');
  assert.notEqual(unused.status, 0);
  assert.match(unused.stdout + unused.stderr, /did nothing forbidden/);
});

test('python check.py pure decision functions enforce Ruff moves, cycles, imports, and root discovery', () => {
  const script = `
import importlib.util, json, sys, tempfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("pycheck", sys.argv[1])
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)

def make_counts(root, files, diagnostics):
    for rel, src in files.items():
        p = Path(root) / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(src, encoding="utf-8")
    raw = json.dumps([
        {"filename": str(Path(root) / rel), "code": code, "message": msg, "location": {"row": row}}
        for rel, code, msg, row in diagnostics
    ])
    return check.parse_ruff_json(raw, root)

# 1. new_ruff: genuine move, swap, same-name rewrite, copy, class-level rejection, untouched old break
with tempfile.TemporaryDirectory() as tmp:
    t = Path(tmp)
    fn_a = "def alpha(x):\\n    return x + 1\\n"
    fn_b = "def beta(x):\\n    return x + 2\\n"
    fn_a_rewritten = "def alpha(x):\\n    return x + 99\\n"
    cls_a = "class Box:\\n    x = 1\\n"

    # Untouched old break passes with no review
    old, _ = make_counts(t / "u_old", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    now, _ = make_counts(t / "u_now", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    ok, bad, rev = check.new_ruff(old, now)
    assert ok and not bad and not rev, (ok, bad, rev)

    # Genuine unchanged-body named-function move passes 1-to-1 with review line
    old, _ = make_counts(t / "m_old", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    now, _ = make_counts(t / "m_now", {"b.py": fn_a}, [("b.py", "C901", "alpha is too complex (12 > 10)", 1)])
    ok, bad, rev = check.new_ruff(old, now)
    assert ok and not bad and len(rev) == 1 and "review: an old break moved to b.py" in rev[0], (ok, bad, rev)

    # Swap between two functions fails
    old, _ = make_counts(t / "s_old", {"a.py": fn_a + fn_b}, [
        ("a.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("a.py", "C901", "beta is too complex (11 > 10)", 3),
    ])
    now, _ = make_counts(t / "s_now", {"a.py": "def alpha(x):\\n    return x + 2\\ndef beta(x):\\n    return x + 1\\n"}, [
        ("a.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("a.py", "C901", "beta is too complex (11 > 10)", 3),
    ])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 2 and not rev, (ok, bad, rev)

    # Fixing one old break and adding a new complex function fails, and names only the new one
    old, _ = make_counts(t / "g_old", {"a.py": fn_a + fn_b}, [
        ("a.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("a.py", "C901", "beta is too complex (11 > 10)", 3),
    ])
    now, _ = make_counts(t / "g_now", {"a.py": fn_a + "def beta(x):\\n    return x\\ndef gamma(x):\\n    return x + 3\\n"}, [
        ("a.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("a.py", "C901", "gamma is too complex (11 > 10)", 5),
    ])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 1 and "gamma" in bad[0] and not rev, (ok, bad, rev)

    # Same-name rewrite fails
    old, _ = make_counts(t / "r_old", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    now, _ = make_counts(t / "r_now", {"b.py": fn_a_rewritten}, [("b.py", "C901", "alpha is too complex (11 > 10)", 1)])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 1 and not rev, (ok, bad, rev)

    # Copy (move + keep/duplicate) fails
    old, _ = make_counts(t / "c_old", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    now, _ = make_counts(t / "c_now", {"a.py": fn_a, "b.py": fn_a}, [
        ("a.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("b.py", "C901", "alpha is too complex (11 > 10)", 1),
    ])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 1 and not rev, (ok, bad, rev)

    # Move + second copy allows 1-to-1 move and fails the extra copy
    old, _ = make_counts(t / "mc_old", {"a.py": fn_a}, [("a.py", "C901", "alpha is too complex (11 > 10)", 1)])
    now, _ = make_counts(t / "mc_now", {"b.py": fn_a, "c.py": fn_a}, [
        ("b.py", "C901", "alpha is too complex (11 > 10)", 1),
        ("c.py", "C901", "alpha is too complex (11 > 10)", 1),
    ])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 1 and len(rev) == 1, (ok, bad, rev)

    # Class-level break move is rejected (non-function scope)
    old, _ = make_counts(t / "cl_old", {"a.py": cls_a}, [("a.py", "TID251", "banned api", 2)])
    now, _ = make_counts(t / "cl_now", {"b.py": cls_a}, [("b.py", "TID251", "banned api", 2)])
    ok, bad, rev = check.new_ruff(old, now)
    assert not ok and len(bad) == 1 and not rev, (ok, bad, rev)

# 2. cycle: top-level roots, __init__.py <-> child, new cycle through old cycle edge, one-way __init__.py re-export
adj_roots = check._build_adj({("alpha.x", "beta.y"), ("beta.y", "alpha.x")})
assert check.cycle(adj_roots, "alpha.x", "beta.y") is not None

adj_init = check._build_adj({("app", "app.x"), ("app.x", "app")})
assert check.cycle(adj_init, "app", "app.x") is not None
assert check.cycle(adj_init, "app.x", "app") is not None

adj_oneway = check._build_adj({("app", "app.x")})
assert check.cycle(adj_oneway, "app", "app.x") is None

adj_old_cyc = check._build_adj({("app.x", "app.y"), ("app.y", "app.x"), ("app.x", "app.z"), ("app.z", "app.y")})
assert check.cycle(adj_old_cyc, "app.z", "app.y") is not None

# 3. new_imports: layers, direct + indirect pure -> tools -> io, newly pure on pre-existing edge, untouched old breaks
layers = ["app.defs", "app.io", "app.core"]
io = ["subprocess", "os"]

# Upward layer breach
v = check.new_imports(set(), {("app.core.orders", "app.io.orders")}, layers=layers, pure=["app.core"], io=io, old_pure=["app.core"])
assert any("Upward layer import" in msg for msg in v), v

# Direct pure -> io
v = check.new_imports(set(), {("app.core.orders", "subprocess")}, layers=layers, pure=["app.core"], io=io, old_pure=["app.core"])
assert any("Pure module reaches I/O" in msg for msg in v), v

# Indirect pure -> sibling-root (tools.helper) -> io
old_e = {("app.core.orders", "tools.helper")}
now_e = {("app.core.orders", "tools.helper"), ("tools.helper", "subprocess")}
v = check.new_imports(old_e, now_e, layers=layers, pure=["app.core"], io=io, old_pure=["app.core"])
assert any("tools.helper" in msg and "subprocess" in msg for msg in v), v

# Newly added pure entry on pre-existing edge stops
old_e = {("app.core.orders", "subprocess")}
v = check.new_imports(old_e, old_e, layers=layers, pure=["app.core"], io=io, old_pure=[])
assert any("Newly pure module reaches I/O" in msg for msg in v), v

# Untouched old break passes when pure list is unchanged
v = check.new_imports(old_e, old_e, layers=layers, pure=["app.core"], io=io, old_pure=["app.core"])
assert v == [], v

# 4. discover_roots: excludes non-shipped dirs, keeps tracked tools package and root modules
with tempfile.TemporaryDirectory() as tmp:
    r = Path(tmp)
    (r / "src" / "app").mkdir(parents=True)
    (r / "src" / "app" / "__init__.py").write_text("", encoding="utf-8")
    (r / "tools").mkdir()
    (r / "tools" / "helper.py").write_text("import subprocess\\n", encoding="utf-8")
    (r / "conftest.py").write_text("", encoding="utf-8")
    for skip in [".venv", "venv", ".git", "node_modules", "tests", "build", "dist", "__pycache__", ".hidden"]:
        d = r / skip / "pkg"
        d.mkdir(parents=True)
        (d / "__init__.py").write_text("", encoding="utf-8")
    paths, roots = check.discover_roots(r, [".", "src"])
    assert set(roots) == {"app", "tools", "conftest"}, (paths, roots)
    assert len(paths) == 2

    # A root named like a loaded or built-in module is found in the project; a name no import can give is left out
    for rel in ["src/json/__init__.py", "src/io.py", "logging.py", "my.script.py", "my.dir/x.py"]:
        (r / rel).parent.mkdir(parents=True, exist_ok=True)
        (r / rel).write_text("", encoding="utf-8")
    paths, roots = check.discover_roots(r, [".", "src"])
    assert set(roots) == {"app", "tools", "conftest", "json", "io", "logging"}, roots
    find = check.project_finder(paths)
    for name, rel in [("json", "src/json/__init__.py"), ("io", "src/io.py"), ("logging", "logging.py")]:
        assert Path(find(name).origin) == (r / rel).resolve(), find(name)
    assert find("subprocess") is None

    # On first adoption the base has no src_dirs of its own and takes the ones now set
    (r / "pyproject.toml").write_text("[tool.ruff]\\n", encoding="utf-8")
    assert check.read_structure(r / "pyproject.toml", ["lib"])["src_dirs"] == ["lib"]
    assert check.read_structure(r / "none.toml")["src_dirs"] == [".", "src"]

print("OK")
`;
  const r = spawnSync('python3', ['-B', '-c', script,   // -B: no __pycache__ beside check.py
 join(examples, 'python', 'check.py')], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(r.stdout.trim(), 'OK');
});

test('python check.py --quick runs Ruff and structure rules without everyday tests or jscpd; without it both run', () => {
  const script = `
import importlib.util, os, sys, tempfile
from pathlib import Path

spec = importlib.util.spec_from_file_location("pycheck", sys.argv[1])
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)

assert check.parse_args([]) == (None, False)
assert check.parse_args(["--quick"]) == (None, True)
assert check.parse_args(["--base", "main", "--quick"]) == ("main", True)
assert check.parse_args(["--quick", "--base=dev"]) == ("dev", True)

def run_with(argv):
    calls = []
    check.resolve_base = lambda ref=None: (calls.append(("base", ref)) or (ref or "main", "deadbeef"))
    check.extract_archive = lambda commit, dest: None
    check.ruff_breaks = lambda root, cfg=None: (calls.append(("ruff", Path(root).name)) or ({}, {}))
    check.build_edges = lambda root, src_dirs: (calls.append(("edges", Path(root).name)) or set())
    check.captured = lambda *cmd, cwd=None: (calls.append(("pytest", cmd)) or (True, ""))
    check.changed_py_files = lambda mb: set()
    check.duplicates = lambda folders, changed: calls.append(("jscpd", folders))
    check.long_files = lambda changed: None
    check.main(argv)
    return [c[0] for c in calls], calls

with tempfile.TemporaryDirectory() as tmp:
    t = Path(tmp)
    (t / "tests" / "everyday").mkdir(parents=True)
    old_cwd = Path.cwd()
    os.chdir(t)
    try:
        names_q, calls_q = run_with(["--base", "main", "--quick"])
        assert ("base", "main") in calls_q, calls_q
        assert names_q.count("ruff") == 2 and names_q.count("edges") == 2, names_q
        assert "pytest" not in names_q, names_q
        assert "jscpd" not in names_q, names_q

        names_f, calls_f = run_with(["--base", "main"])
        assert names_f.count("ruff") == 2 and names_f.count("edges") == 2, names_f
        assert "pytest" in names_f, names_f
        assert "jscpd" in names_f, names_f
    finally:
        os.chdir(old_cwd)

print("OK")
`;
  const r = spawnSync('python3', ['-B', '-c', script, join(examples, 'python', 'check.py')], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.equal(r.stdout.trim(), 'OK');
});
