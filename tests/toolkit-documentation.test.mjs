import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const guidePath = '.openspec-kit/docs/getting-started.md';
const guide = await readFile(guidePath, 'utf8');

function shellBlockAfter(heading) {
  const start = guide.indexOf(heading); assert.notEqual(start, -1, `missing heading: ${heading}`);
  const fence = guide.indexOf('```sh\n', start); const end = guide.indexOf('\n```', fence + 6);
  assert.ok(fence > start && end > fence, `missing shell block after: ${heading}`);
  return guide.slice(fence + 6, end);
}

function runShell(cwd, script) { return execFileSync('/bin/sh', ['-eu', '-c', script], { cwd, encoding: 'utf8' }); }
function git(cwd, ...args) { return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim(); }

test('documented local-project setup block executes without a remote or global identity', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-quickstart-'));
  try {
    runShell(root, shellBlockAfter('## Path 1: Create a local Git project and install'));
    const target = join(root, 'my-local-project');
    assert.equal(git(target, 'status', '--porcelain=v1'), ''); assert.equal(git(target, 'remote'), ''); assert.equal(git(target, 'log', '-1', '--format=%s'), 'chore: initialize local project');
    assert.throws(() => git(target, 'config', '--local', '--get', 'user.email'));
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('documented existing-install and upgrade verification blocks execute on matching fixtures', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-quickstart-state-'));
  try {
    const target = join(root, 'target'); await mkdir(target); runShell(target, "git init -q && printf 'x\\n' > README.md && git add README.md && git -c user.name=Test -c user.email=test@example.invalid commit -q -m baseline");
    const existing = shellBlockAfter('## Path 2: Install in an existing clean project').replace('/absolute/path/to/existing-project', target); runShell(root, existing);
    await mkdir(join(target, '.openspec-kit')); await writeFile(join(target, '.openspec-kit/install-state.json'), '{}\n'); runShell(target, "git add .openspec-kit/install-state.json && git -c user.name=Test -c user.email=test@example.invalid commit -q -m state");
    const upgrade = shellBlockAfter('## Path 3: Upgrade a valid current installation').replace('/absolute/path/to/kit-enabled-project', target); runShell(root, upgrade);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('entry points link all three pathways and retain the mutation stop', async () => {
  for (const path of ['README.md', '.openspec-kit/README.md', 'docs/README.md', '.openspec-kit/docs/toolkit-installation.md']) {
    const content = await readFile(path, 'utf8'); assert.match(content, /getting-started\.md/, `${path} does not link getting started`);
  }
  for (const pattern of [/no remote/u, /no second read approval/u, /stop for your exact approval/u, /Do not clone the source inside the target/u, /cleanup manually/u]) assert.match(guide, pattern);
  const upgrade = await readFile('.openspec-kit/docs/toolkit-upgrade.md', 'utf8');
  for (const pattern of [/recognized-current-assessment\/v1/u, /v1 state/u, /v2 state/u, /current branch is normal/u, /verified checkpoint at `HEAD`/u]) assert.match(upgrade, pattern);
});
