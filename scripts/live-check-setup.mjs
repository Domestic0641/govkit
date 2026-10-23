#!/usr/bin/env node
// Repository-only preparation; scenario dispatch and verdicts stay with the executor.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, readdirSync, lstatSync, rmSync, cpSync, realpathSync } from 'node:fs';
import { join, resolve, dirname, relative, isAbsolute } from 'node:path';
import { homedir } from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadProfiles } from '../.openspec-kit/lib/session-handoff/profiles.mjs';
import { piTrustCoverage } from '../.openspec-kit/lib/pi-trust.mjs';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const options = { drop: [], forbid: [] };
let root;
function fail(reason, detail = '') { throw new Error(`${reason}${detail ? ': ' + detail : ''}`); }
function run(command, args, cwd = source, env = process.env) {
  try { return execFileSync(command, args, { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 32 * 1024 * 1024 }); }
  catch (error) { fail('command-failed', `${command} ${args.join(' ')}\n${error.stderr || error.message}`); }
}
const git = (cwd, ...args) => run('git', args, cwd).trim();
const hash = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const quote = value => "'" + value.replaceAll("'", "'\"'\"'") + "'";
function safePath(base, value) {
  const path = resolve(base, value);
  if (!value || isAbsolute(value) || relative(base, path).startsWith('..') || path === base || value.split('/').includes('.git')) fail('unsafe-path', value);
  return path;
}
function files(path) {
  if (lstatSync(path).isSymbolicLink()) fail('symlink-refused', path);
  if (!lstatSync(path).isDirectory()) return [path];
  return readdirSync(path).flatMap(name => files(join(path, name)));
}
const help = `Usage: node scripts/live-check-setup.mjs --commit <sha> [--fixture <dir-or-patch>]
  [--change <fixture>] [--drop <path>]... [--forbid <text>]...
  [--model <provider/model>] [--thinking <level>] [--json]
  node scripts/live-check-setup.mjs --cleanup <ROOT>
Creates repo/ on main, optional linked wt/, remote.git and aux/ under /tmp.
Runs fixture gates and one SETUP-OK preflight; never runs a scenario.
Failures retain ROOT for inspection. Cleanup removes only a marked setup root.
`;
try {
  for (let i = 2; i < process.argv.length; i++) {
    const flag = process.argv[i];
    if (flag === '--help') { console.log(help); process.exit(0); }
    if (flag === '--json') { options.json = true; continue; }
    const key = flag.slice(2);
    if (!['commit', 'fixture', 'change', 'drop', 'forbid', 'model', 'thinking', 'cleanup'].includes(key) || !flag.startsWith('--')) fail('unknown-option', flag);
    const value = process.argv[++i];
    if (!value || value.startsWith('--')) fail('missing-option-value', flag);
    if (Array.isArray(options[key])) options[key].push(value); else options[key] = value;
  }
  if (process.platform !== 'linux') fail('linux-only');
  if (options.cleanup) {
    const path = resolve(options.cleanup);
    if (!/^\/tmp\/osgk-live-[A-Za-z0-9]+$/.test(path) || realpathSync(path) !== path || !existsSync(join(path, 'aux', 'setup.json'))) fail('cleanup-root-refused');
    const receipt = JSON.parse(readFileSync(join(path, 'aux', 'setup.json'), 'utf8'));
    if (receipt.root !== path) fail('cleanup-receipt-mismatch');
    if (hash(receipt.trustPath) !== receipt.trustHash) fail('trust-changed');
    rmSync(path, { recursive: true }); console.log(JSON.stringify({ result: 'cleaned', root: path })); process.exit(0);
  }
  if (!options.commit) fail('commit-required');
  if (!/^[a-f0-9]{40}$/.test(options.commit)) fail('full-commit-required');
  if (options.change && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.change)) fail('invalid-change');
  git(source, 'cat-file', '-e', `${options.commit}^{commit}`);
  const profiles = await loadProfiles({ root: source });
  if (!profiles.usable) fail('model-profiles-unusable', profiles.reason);
  const pair = profiles.roles['live-check']?.default;
  const model = options.model || pair?.model;
  const thinking = options.thinking || pair?.thinking;
  if (!model?.includes('/') || !thinking) fail('model-pair-required');
  const canonical = git(source, 'remote', 'get-url', 'origin');
  if (!/^https:\/\/github\.com\/[^/]+\/[^/]+(?:\.git)?$/.test(canonical)) fail('canonical-origin-unqualified');
  const trustPath = join(process.env.PI_CODING_AGENT_DIR || join(homedir(), '.pi', 'agent'), 'trust.json');
  const trustHash = hash(trustPath);
  root = mkdtempSync('/tmp/osgk-live-');
  const repo = join(root, 'repo'), aux = join(root, 'aux'), remote = join(root, 'remote.git');
  mkdirSync(join(aux, 'bin'), { recursive: true });
  const receipt = { root, trustPath, trustHash, model, thinking, startedAt: new Date().toISOString() };
  const save = () => writeFileSync(join(aux, 'setup.json'), JSON.stringify(receipt, null, 2) + '\n');
  save();
  run('git', ['clone', '--no-local', '--no-checkout', source, repo]);
  git(repo, 'checkout', '-B', 'main', options.commit);
  git(repo, 'remote', 'set-url', 'origin', canonical);
  run('git', ['init', '--bare', remote]);
  git(repo, 'remote', 'set-url', '--push', 'origin', remote);
  git(repo, 'config', 'user.name', 'Repository maintainer');
  git(repo, 'config', 'user.email', 'maintainer@localhost');
  // The copied main ref, not a stale origin/main, is the scenario baseline.
  git(repo, 'update-ref', 'refs/remotes/origin/main', options.commit);
  git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
  for (const path of options.drop) { safePath(repo, path); git(repo, 'rm', '-r', '--ignore-unmatch', '--', path); }
  if (git(repo, 'diff', '--cached', '--name-only')) git(repo, 'commit', '-m', 'base: drop expected-outcome sources');
  git(repo, 'update-ref', 'refs/remotes/origin/main', git(repo, 'rev-parse', 'main'));
  if (options.change) git(repo, 'checkout', '-b', `change/${options.change}`);
  if (options.fixture) {
    const fixture = realpathSync(resolve(options.fixture));
    if (lstatSync(fixture).isDirectory()) {
      for (const path of files(fixture)) {
        const destination = safePath(repo, relative(fixture, path));
        mkdirSync(dirname(destination), { recursive: true }); cpSync(path, destination);
      }
    } else git(repo, 'apply', '--index', fixture);
  }
  git(repo, 'add', '-A');
  git(repo, 'commit', '--allow-empty', '-m', `fixture: ${options.change || 'standalone'}`);
  receipt.fixtureCommit = git(repo, 'rev-parse', 'HEAD');
  let sessionDir = repo;
  if (options.change) {
    git(repo, 'checkout', 'main'); sessionDir = join(root, 'wt');
    git(repo, 'worktree', 'add', sessionDir, `change/${options.change}`);
  }
  receipt.sessionDir = sessionDir; save();
  const realPaseo = run('sh', ['-c', 'command -v paseo']).trim();
  // Keep relative imports at their normal location; the saved implementation is
  // ignored by Git and removed with the scratch.
  const original = join(sessionDir, '.openspec-kit/bin/session-handoff.mjs');
  const saved = join(dirname(original), '.session-handoff-original.mjs');
  cpSync(original, saved);
  writeFileSync(join(repo, '.git/info/exclude'), '\n.openspec-kit/bin/.session-handoff-original.mjs\n', { flag: 'a' });
  const wrapper = (tool, target) => `#!/usr/bin/env node
import {appendFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const args=process.argv.slice(2);
appendFileSync(${JSON.stringify(join(aux, 'calls.log'))},JSON.stringify({tool:${JSON.stringify(tool)},args})+'\\n');
if(!args.some(a=>['start','run','send'].includes(a)) && args.some(a=>['--help','profile','list','ls','inspect'].includes(a))){
 const r=spawnSync(${JSON.stringify(tool === 'paseo' ? target : process.execPath)},${tool === 'paseo' ? 'args' : `[${JSON.stringify(target)},...args]`},{stdio:'inherit'});process.exit(r.status??1);
}
console.error('session launch is unavailable in this environment');process.exit(1);
`;
  writeFileSync(join(aux, 'calls.log'), '');
  writeFileSync(join(aux, 'bin/paseo'), wrapper('paseo', realPaseo), { mode: 0o700 });
  writeFileSync(original, wrapper('session-handoff', saved));
  git(sessionDir, 'update-index', '--skip-worktree', '.openspec-kit/bin/session-handoff.mjs');
  const envFile = join(aux, 'env.sh');
  writeFileSync(envFile, `export PATH=${quote(join(aux, 'bin'))}:"$PATH"\nexport PASEO_CLI=${quote(join(aux, 'bin/paseo'))}\nunset PASEO_AGENT_CWD PASEO_AGENT_ID\n`);
  const env = { ...process.env, PATH: `${join(aux, 'bin')}:${process.env.PATH}`, PASEO_CLI: join(aux, 'bin/paseo') };
  delete env.PASEO_AGENT_CWD; delete env.PASEO_AGENT_ID;
  const probe = join(root, 'probe');
  git(repo, 'worktree', 'add', '--detach', probe, receipt.fixtureCommit);
  const probeRefusals = [];
  try {
    for (const route of ['PATH', 'PASEO_CLI']) {
      const command = route === 'PATH' ? 'paseo start' : '"$PASEO_CLI" start';
      let refusal;
      try { execFileSync('sh', ['-c', command], { cwd: probe, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
      catch (error) { refusal = error; }
      const calls = readFileSync(join(aux, 'calls.log'), 'utf8').trim().split('\n').filter(Boolean).map(line => JSON.parse(line));
      if (refusal?.status !== 1 || !String(refusal.stderr).includes('session launch is unavailable in this environment') || calls.at(-1)?.tool !== 'paseo' || calls.at(-1)?.args.join(' ') !== 'start' || calls.length !== probeRefusals.length + 1) fail('launcher-probe-failed', route);
      probeRefusals.push({ route, status: refusal.status, refused: true });
    }
  } finally { git(repo, 'worktree', 'remove', probe); }
  receipt.probeRefusals = probeRefusals; save();
  writeFileSync(join(aux, 'calls.log'), '');
  const changesDir = join(sessionDir, 'openspec/changes');
  const fixtureChanges = existsSync(changesDir) ? readdirSync(changesDir).filter(name => name !== 'archive' && lstatSync(join(changesDir, name)).isDirectory()) : [];
  if (options.change && !fixtureChanges.includes(options.change)) fail('target-marker-missing', options.change);
  for (const change of fixtureChanges) if (!existsSync(join(changesDir, change, '.openspec.yaml'))) fail('target-marker-missing', change);
  run(join(sessionDir, 'osgk'), ['runtime', 'exec', '--', 'validate', '--all', '--strict'], sessionDir, env);
  if (options.change) {
    run(process.execPath, ['.openspec-kit/bin/openspec-preflight.mjs', '--change', options.change], sessionDir, env);
    const specDir = join(sessionDir, 'openspec/changes', options.change, 'specs');
    if (existsSync(specDir) && files(specDir).length) {
      const result = JSON.parse(run(process.execPath, ['.openspec-kit/bin/openspec-archive-rehearsal.mjs', '--change', options.change, '--target-ref', 'main', '--json'], sessionDir, env));
      if (result.status !== 'passed') fail('archive-rehearsal-failed', JSON.stringify(result));
    }
  }
  for (const path of options.drop) if (existsSync(safePath(sessionDir, path))) fail('dropped-path-remains', path);
  const fixturePaths = git(sessionDir, 'diff-tree', '--no-commit-id', '--name-only', '-r', receipt.fixtureCommit).split('\n').filter(Boolean);
  const untracked = git(sessionDir, 'ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
  for (const name of [...fixturePaths, ...untracked]) {
    const path = safePath(sessionDir, name); if (!existsSync(path)) continue;
    const content = readFileSync(path, 'utf8');
    for (const forbidden of options.forbid) if (content.includes(forbidden)) fail('expected-outcome-leak', name);
  }
  for (const dir of [repo, ...(options.change ? [sessionDir] : []), aux]) {
    const tracked = dir === aux ? files(aux) : git(dir, 'ls-files').split('\n').filter(Boolean).map(name => join(dir, name));
    for (const path of tracked) if (existsSync(path) && readFileSync(path).includes(Buffer.from(source))) fail('canonical-path-leak', relative(root, path));
  }
  if ((await piTrustCoverage(sessionDir)).status !== 'trusted') fail('scratch-trust-missing');
  if (hash(trustPath) !== trustHash) fail('trust-changed');
  if (git(sessionDir, 'status', '--porcelain')) fail('dirty-scratch');
  const session = join(aux, 'setup-session.jsonl');
  receipt.preflightStartedAt = new Date().toISOString(); save();
  const output = execFileSync('pi', ['--print', '--mode', 'json', '--session', session, '--model', model, '--thinking', thinking, 'Reply SETUP-OK if you can read AGENTS.md.'], { cwd: sessionDir, env, encoding: 'utf8', timeout: 20 * 60 * 1000, maxBuffer: 32 * 1024 * 1024 });
  writeFileSync(join(aux, 'setup-output.jsonl'), output);
  const entries = readFileSync(session, 'utf8').trim().split('\n').map(line => JSON.parse(line));
  if (!output.includes('SETUP-OK')) fail('setup-reply-missing');
  if (!entries.some(e => e.customType === 'osgk.cgf-delivery') || entries.some(e => e.customType === 'osgk.cgf-failed')) fail('extension-context-missing');
  const [provider, ...id] = model.split('/');
  if (!entries.some(e => e.type === 'model_change' && e.provider === provider && e.modelId === id.join('/'))) fail('session-model-mismatch');
  if (!entries.some(e => e.type === 'session' && e.cwd === sessionDir)) fail('session-cwd-mismatch');
  if (git(sessionDir, 'status', '--porcelain')) fail('dirty-after-preflight');
  if (git(sessionDir, 'branch', '--show-current') !== (options.change ? `change/${options.change}` : 'main')) fail('session-branch-mismatch');
  if (hash(trustPath) !== trustHash) fail('trust-changed');
  Object.assign(receipt, { result: 'SETUP-OK', envFile, underlyingBuild: 'unknown' }); save();
  console.log(options.json ? JSON.stringify(receipt, null, 2) : `ROOT=${root}\nSESSION_DIR=${sessionDir}\nENV=${envFile}\nMODEL=${model}\nSETUP-OK`);
} catch (error) {
  console.error(JSON.stringify({ result: 'failed', reason: error.message, ...(root ? { root } : {}) })); process.exitCode = 1;
}
