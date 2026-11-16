// A bare remote, a base commit and a working repository, built once per test
// process (lazily) and copied for each test. Used by
// tests/default-branch-integration.test.mjs and tests/branch-cleanup.test.mjs,
// where per-test remotes were rebuilt by every test. Git is run the way the
// files already run it (see docs/testing.md, "Git fixtures"); the first import
// below gives it the isolated identity and clears inherited repository
// variables.
//
// The template is built with `git init` and `push`, never a clone, and holds
// no linked worktrees, because a copied worktree would need `git worktree repair`.
// A test adds the worktrees it needs after copying, and an extra checkout of
// the remote with `checkout()`, which uses `init` plus `fetch`.
import './git-isolation.mjs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// The URL that the fixture's `origin` presents, as the existing command tests
// expect; `url.<remote>.insteadOf` points it at the local bare remote.
export const FIXTURE_URL = 'https://github.com/example/fixture.git';

export const realGit = spawnSync('which', ['git'], { encoding: 'utf8' }).stdout.trim();

// Run git, assert success and return trimmed stdout.
export function run(cwd, args) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout.trim();
}

let template;
function build() {
  const root = mkdtempSync(join(tmpdir(), 'osgk-git-template-'));
  process.on('exit', () => rmSync(root, { recursive: true, force: true }));
  const remote = join(root, 'remote.git'), work = join(root, 'work');
  run(root, ['init', '-q', '--bare', '--initial-branch=main', remote]);
  run(root, ['init', '-q', '--initial-branch=main', work]);
  run(work, ['remote', 'add', 'origin', remote]);
  writeFileSync(join(work, 'base'), 'base\n');
  writeFileSync(join(work, 'tracked'), 'base');
  run(work, ['add', '.']);
  run(work, ['commit', '-q', '-m', 'base']);
  run(work, ['push', '-q', '-u', 'origin', 'main']);
  run(work, ['remote', 'set-url', 'origin', FIXTURE_URL]);
  run(work, ['config', `url.${remote}.insteadOf`, FIXTURE_URL]);
  template = { root, remote, work };
  return template;
}

// A fresh copy: { dir, remote, work, base }. `remote` is a bare repository and
// `work` a working repository on `main`, tracking it, whose `origin` is
// FIXTURE_URL rewritten to this copy's remote. Removed when the test ends.
export function gitFixture(t) {
  const source = template ?? build();
  const dir = mkdtempSync(join(tmpdir(), 'osgk-git-fixture-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const remote = join(dir, 'remote.git'), work = join(dir, 'work');
  cpSync(source.remote, remote, { recursive: true });
  cpSync(source.work, work, { recursive: true });
  // The copied config still names the template's remote in the section key.
  run(work, ['config', '--rename-section', `url.${source.remote}`, `url.${remote}`]);
  // The copy has new file times, so the first status would rewrite the index; do it now.
  run(work, ['update-index', '-q', '--refresh']);
  return { dir, remote, work, base: run(work, ['rev-parse', 'HEAD']) };
}

// A second checkout of the fixture's remote, built without cloning.
export function checkout(fixture, name) {
  const path = join(fixture.dir, name);
  run(fixture.dir, ['init', '-q', '--initial-branch=main', path]);
  run(path, ['remote', 'add', 'origin', fixture.remote]);
  run(path, ['fetch', '-q', 'origin']);
  run(path, ['checkout', '-q', '-B', 'main', '--track', 'origin/main']);
  return path;
}

// A `git` on PATH that answers `remote get-url` with FIXTURE_URL and otherwise
// runs the real Git. It is a shell script because the commands under test run
// Git dozens of times per call and a Node script here paid a Node start for
// each (see openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/profile.md).
// `before` and `after` are shell snippets: `before` runs ahead of the real Git
// (it may `exit`); `after` runs once it has finished and sees its exit code
// in `$status`.
export function writeGitStandIn(tools, { before = '', after = '' } = {}) {
  mkdirSync(tools, { recursive: true });
  const file = join(tools, 'git');
  writeFileSync(file, `#!/bin/sh
for a in "$@"; do
  if [ "$a" = get-url ]; then echo '${FIXTURE_URL}'; exit 0; fi
done
${before}
${after ? `'${realGit}' "$@"
status=$?
${after}
exit $status` : `exec '${realGit}' "$@"`}
`);
  chmodSync(file, 0o700);
  return file;
}
