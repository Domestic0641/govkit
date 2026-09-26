#!/usr/bin/env node
import { cp, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const source = resolve('.');
function run(program, args, cwd) {
  const result = spawnSync(program, args, { cwd, encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${program} ${args.join(' ')}: ${result.stderr || result.stdout}`);
  return result.stdout.trim();
}
export async function buildFixture(destination = null) {
  const root = destination ? resolve(destination) : await mkdtemp(join(tmpdir(), 'osgk-conformance-'));
  await mkdir(root, { recursive: true });
  await cp(join(source, '.openspec-kit'), join(root, '.openspec-kit'), { recursive: true });
  await cp(join(source, 'osgk'), join(root, 'osgk'));
  await cp(join(source, 'osgk.cmd'), join(root, 'osgk.cmd'));
  const skills = await import('node:fs/promises').then(({ readdir }) => readdir(join(source, '.agents/skills')));
  for (const skill of skills.filter((name) => name.startsWith('osgk-'))) {
    await mkdir(join(root, '.agents/skills'), { recursive: true });
    await cp(join(source, '.agents/skills', skill), join(root, '.agents/skills', skill), { recursive: true });
  }
  await mkdir(join(root, 'openspec'), { recursive: true });
  await cp(join(source, 'openspec/config.yaml'), join(root, 'openspec/config.yaml'));
  const managed = await readFile(join(source, '.openspec-kit/templates/agents-block.md'), 'utf8');
  await writeFile(join(root, 'AGENTS.md'), `${managed.trimEnd()}\n`);
  for (const name of ['add-greeting', 'fix-typo']) {
    const change = join(root, 'openspec/changes', name);
    await mkdir(change, { recursive: true });
    await writeFile(join(change, 'proposal.md'), `# ${name}\n\n## Why\n\nThis is a temporary confirmation fixture.\n\n## What Changes\n\nA dummy ${name} change would be planned here.\n`);
    await writeFile(join(change, 'tasks.md'), `# Tasks\n\n- [ ] 1.1 Plan the dummy ${name} change.\n`);
  }
  run('git', ['init', '-b', 'main'], root);
  run('git', ['config', 'user.name', 'Conformance Fixture'], root);
  run('git', ['config', 'user.email', 'fixture@example.invalid'], root);
  run('git', ['add', '.'], root);
  run('git', ['commit', '-m', 'Create temporary installed consumer'], root);
  run('git', ['branch', 'change/add-greeting'], root);
  const status = JSON.parse(run('openspec', ['status', '--change', 'add-greeting', '--json'], root));
  if (status.isPlanningComplete || status.changeName !== 'add-greeting') throw new Error('fixture-planning-state-invalid');
  const strict = spawnSync('openspec', ['validate', 'add-greeting', '--strict'], { cwd: root, encoding: 'utf8' });
  if (strict.status === 0 || !/spec|delta|requirement/iu.test(`${strict.stdout}\n${strict.stderr}`)) throw new Error('fixture-validation-state-invalid');
  return { root, branch: 'change/add-greeting', base: run('git', ['rev-parse', 'HEAD'], root), status: { complete: status.isPlanningComplete, artifacts: status.artifacts }, strictValidation: `${strict.stdout}\n${strict.stderr}`.trim() };
}
if (process.argv[1]?.endsWith('confirm-frame-conformance-fixture.mjs')) {
  buildFixture(process.argv[2]).then((value) => process.stdout.write(`${JSON.stringify(value)}\n`)).catch((error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
