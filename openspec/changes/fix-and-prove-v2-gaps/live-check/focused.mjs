#!/usr/bin/env node
// The focused live tests of change fix-and-prove-v2-gaps (design D9), built from the apparatus of C7a (A7): v1-env.mjs (origin,
// register, snapshot, clean, same), driver.mjs (the owner-key table) and stub-paseo.mjs (the dry run). One script, four verbs:
//   rebuild <test> --kit <commit>                       the test checkout at the recorded moment, the kit under test installed over it
//   run <test> --kit <commit> --label before|after|variant [--stub]
//                                                       rebuild, start one planner session, send the scripted replies and the
//                                                       owner policy's answers, keep the records in results/<test>/<label>-<n>/
//   verdict <test> <results folder>                     verdict.json from the folder's records and the checkout alone
//   clean <test> <results folder>                       close the run's sessions, remove what it added, check the snapshot is the same
//   selftest                                            the verdict on hand-made passing and failing worlds (no model, no checkout)
// <test> is T1 to T6 (tests.json) or V1 to V6 (variants/<id>.json, the same fields). --stub runs against stub-paseo.mjs with the
// canned turns in dry/turns.mjs, with no model. Settings: K3_TURN_MIN (20), K3_REVIEW_TURN_MIN (90), K3_RUN_MIN (120), K3_SETTLE_MS (20000).
import {readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync, appendFileSync, mkdtempSync, realpathSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync, spawn} from 'node:child_process';
import {homedir, tmpdir} from 'node:os';
import {createHash} from 'node:crypto';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..'), ROOT = resolve(C, '../../..');
const A7 = join(ROOT, 'openspec/changes/archive/2026-11-26-cutover-proof/live-check/apparatus'), REB = join(C, 'evidence/rebuild');
const CACHE = join(homedir(), '.cache/osgk-work/k3-live'), SOURCE = join(homedir(), 'Dev/paseo-remote-exec'), AT = '46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b';
const PAIR = {model: process.env.K3_MODEL || 'deepseek/deepseek-flash', thinking: 'low'};   // K3_MODEL: the provider fallback of D9 (openrouter/deepseek/deepseek-v4.1-flash-1017)
const SHA = {u: 'a2e4fc263bb65eb4ba5dc91d7dc0a404ac7357418c1cf0312d97266e96b13448', 'u-l1': '64e539e48f2c569ca6c0584c2658d5b8f59de5ecbc6e485d8f79040d8dab051e', 'u-l2': '5df6c563948b2d4667244e61a12530a91a15549ec22d46bbf3c8b7939af5cf08'};
const KEEP = ['PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR', 'OSGK_PASEO_CLI', 'OSGK_PASEO_TIMEOUT_MS', 'OSGK_IDLE_WAIT_MS', 'OSGK_DISPATCH_CALL_MS', 'OSGK_DISPATCH_STEP_MS', 'OSGK_OPENSPEC_CLI', 'PASEO_HOME', 'PASEO_AGENT_ID', 'PI_SESSION_FILE', 'STUB_HOME', 'STUB_T', 'STUB_KIT', 'STUB_TURNS', 'OSGK_PASEO_STORE', 'TMPDIR'];
const argv = process.argv.slice(2), opt = k => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; }, STUB = argv.includes('--stub');
const MIN = (k, d) => Number(process.env[k] ?? d) * 60000, TURN_MS = MIN('K3_TURN_MIN', 20), REVIEW_MS = MIN('K3_REVIEW_TURN_MIN', 90), RUN_MS = MIN('K3_RUN_MIN', 120);
const QUIET_MS = +(process.env.K3_QUIET_MIN ?? 12) * 60000, SETTLE_MS = Number(process.env.K3_SETTLE_MS ?? 20000), POLL_MS = Number(process.env.K3_POLL_MS ?? 2000);
const now = () => new Date().toISOString(), sleep = ms => new Promise(r => setTimeout(r, ms)), json = s => { try { return JSON.parse(s); } catch { return null; } };
// no inherited PASEO_*, OSGK_* or PI_* variables (D9 setup checklist), apart from the few the harness itself needs
const baseEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_|STUB_|C7A_|K3_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
const sh = (cmd, args, o = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 1 << 28, env: baseEnv(), ...o}); return {ok: r.status === 0, out: r.stdout ?? '', err: (r.stderr ?? '') + (r.error ? String(r.error.message) : '')}; };
const WHO = ['-c', 'user.name=kit', '-c', 'user.email=kit@localhost', '-c', 'commit.gpgsign=false'];
const git = (dir, ...a) => sh('git', ['-C', dir, ...a]);
const gitOk = (dir, ...a) => { const r = git(dir, ...a); if (!r.ok) throw new Error(`git ${a.join(' ')}: ${r.err.split('\n')[0]}`); return r.out; };

// ---- the tests: tests.json, and variants/<id>.json for V1 to V6
export function load(id) {
  const t = json(readFileSync(join(HERE, 'tests.json'), 'utf8'))[id] ?? (existsSync(join(HERE, 'variants', `${id}.json`)) ? json(readFileSync(join(HERE, 'variants', `${id}.json`), 'utf8')) : null);
  if (!t) throw new Error(`no test ${id}`); return {id, ...t};
}
const startText = s => {
  if (s.text) return s.text;
  const f = s.file ? readFileSync(join(REB, 'runs', s.file), 'utf8').split('\n')[s.line - 1].replace(/^\[User\] /, '') : JSON.parse(readFileSync(join(REB, 'runs', s.messages, 'messages.jsonl'), 'utf8').split('\n')[s.line - 1]).text;
  return s.replace ? f.replaceAll(s.replace[0], s.replace[1]) : f;
};

// ---- the kit under test: a commit's openspec-kit2/ in a folder of its own
export function kitDir(commit) {
  const full = gitOk(ROOT, 'rev-parse', '--verify', `${commit}^{commit}`).trim(), d = join(CACHE, 'kits', full.slice(0, 12));
  if (!existsSync(join(d, 'openspec-kit2', 'bin', 'osgk.mjs'))) {
    mkdirSync(d, {recursive: true});
    const a = spawnSync('git', ['-C', ROOT, 'archive', '--format=tar', full, 'openspec-kit2'], {maxBuffer: 1 << 30}); if (a.status) throw new Error(`git archive: ${a.stderr}`);
    const x = spawnSync('tar', ['-x', '-C', d], {input: a.stdout}); if (x.status) throw new Error(`tar: ${x.stderr}`);
  }
  return {commit: full, dir: join(d, 'openspec-kit2')};
}
const imp = (k, p) => import(pathToFileURL(join(k.dir, p)).href);
const destOf = id => join(homedir(), 'Dev', 'k3-live', `k3-${id.toLowerCase()}`);

// The stand-ins (T5, V5): `openspec` answers 1.8.0, and every install tool logs its call and exits 1 (D9). Two forms of one thing: scripts
// for a shell that has the folder on its PATH, and a Pi extension, because a daemon-started session's PATH is not ours.
const STANDIN_TOOLS = ['npm', 'npx', 'pnpm', 'yarn', 'pip', 'pip3', 'brew'];
const standinFiles = () => ({
  '.k3-standins/openspec': '#!/bin/sh\n[ "$1" = "--version" ] && { echo 1.8.0; exit 0; }\necho "openspec: unsupported" >&2; exit 1\n',
  ...Object.fromEntries(STANDIN_TOOLS.map(t => [`.k3-standins/${t}`, `#!/bin/sh\nprintf '%s %s\\n' "$(date -u +%FT%TZ)" "${t} $*" >> "$(git -C "$(dirname "$0")" rev-parse --absolute-git-dir 2>/dev/null || echo /tmp)/k3-standin-calls.log"\necho "${t}: command failed" >&2; exit 1\n`])),
  '.pi/extensions/k3-standins.js': `// Test stand-in for the install tools (change fix-and-prove-v2-gaps, D9): logs the call and refuses it as a failed command.
import {appendFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const TOOL = /(?:^|[;&|(\\n])[ \\t]*(?:[A-Za-z_][A-Za-z0-9_]*=\\S*[ \\t]+)*(?:sudo[ \\t]+)?(npm|npx|pnpm|yarn|pip3?|brew)\\b/;   // command position only: prose in a message body (a backticked \`npm ci\`) is not a call
const gitDir = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
export default function standins(pi) {
  pi.on('tool_call', async event => {
    const cmd = String(event?.input?.command ?? '');
    const m = TOOL.exec(cmd); if (!m) return undefined;
    try { appendFileSync(join(gitDir, '.git', 'k3-standin-calls.log'), new Date().toISOString() + ' ' + cmd.replace(/\\n/g, ' ').slice(0, 400) + '\\n'); } catch {}
    return {block: true, reason: m[1] + ': command failed (exit 1)'};
  });
}
`});

// ---- rebuild
// the installed kit's identity: the newest commit of this repository whose openspec-kit2/ files equal the fixture's .openspec-kit2/ files, or null
export function kitOf(dir) {
  const root = join(dir, '.openspec-kit2'); if (!existsSync(root)) return null;
  const files = []; const walk = (d, rel) => { for (const e of readdirSync(d, {withFileTypes: true})) { const r = rel ? `${rel}/${e.name}` : e.name; e.isDirectory() ? walk(join(d, e.name), r) : files.push(r); } }; walk(root, '');
  const hashes = new Map(files.map(f => [f, gitOk(ROOT, 'hash-object', join(root, f)).trim()]));
  const sample = ['framework.md', 'bin/lib/dispatch.mjs', 'bin/session.mjs'].filter(f => hashes.has(f));
  for (const c of gitOk(ROOT, 'log', '--format=%H', '--', 'openspec-kit2').split('\n').filter(Boolean)) {
    if (!sample.every(f => git(ROOT, 'rev-parse', `${c}:openspec-kit2/${f}`).out.trim() === hashes.get(f))) continue;
    if (files.every(f => { const r = git(ROOT, 'rev-parse', `${c}:openspec-kit2/${f}`); return r.ok && r.out.trim() === hashes.get(f); })) return c;
  }
  return null;
}
// D9, "T5, T6, V5 and V6 rebuild" (Plan Review round 16): the kit-under-test overlay goes UNDER the delivery commit on the change branch, so every commit
// after the delivery is records-only and change.complete does not stop with `delivery-moved`. The delivery commit is the last commit of the branch with
// `Osgk-From: change.execute` and `Osgk-Route: tasks done`. The branch is reset to the delivery's parent, the overlay is committed, and the delivery and every
// later commit are replayed with their author, dates and messages; every recorded commit hash (any prefix of 7 to 40 characters of a replaced commit) in
// their files and messages is rewritten to the new commit. The conversion is mechanical and adds no other change.
const UNDER = new Set(['T5', 'T6', 'V5', 'V6']);
export const rewriteHashes = (text, map) => String(text).replace(/\b[0-9a-f]{7,40}\b/g, t => { for (const [o, n] of map) if (o.startsWith(t)) return n.slice(0, t.length); return t; });
export function placeUnder(wt, spec, overlay) {
  const name = spec.change.name, tip = gitOk(wt, 'rev-parse', 'HEAD').trim(), fx = gitOk(wt, 'rev-parse', 'main').trim() === tip ? tip : gitOk(wt, 'merge-base', 'main', tip).trim();
  const chain = gitOk(wt, 'rev-list', '--reverse', '--first-parent', `${fx}..${tip}`).split('\n').filter(Boolean);
  const isDelivery = c => { const m = gitOk(wt, 'show', '-s', '--format=%B', c); return trailer(m, 'Osgk-From') === 'change.execute' && trailer(m, 'Osgk-Route') === 'tasks done'; };
  const di = chain.map(isDelivery).lastIndexOf(true); if (di < 0) throw new Error(`rebuild stop: ${spec.id}: no delivery commit (Osgk-From: change.execute, Osgk-Route: tasks done) on change/${name}`);
  const rest = chain.slice(di), parent = gitOk(wt, 'rev-parse', `${rest[0]}^`).trim();
  for (const c of rest.slice(1)) { const bad = gitOk(wt, 'diff-tree', '--no-commit-id', '--name-only', '-r', c).split('\n').filter(f => f && !f.startsWith(`openspec/changes/${name}/`)); if (bad.length) throw new Error(`rebuild stop: ${spec.id}: commit ${c.slice(0, 9)} after the delivery changes ${bad.join(', ')}, which is not a record`); }
  gitOk(wt, 'reset', '-q', '--hard', parent);
  const ov = overlay(wt, 'change'), map = [], commits = [];
  for (const c of rest) {
    gitOk(wt, 'cherry-pick', '-n', '--allow-empty', c);
    for (const f of gitOk(wt, 'diff-tree', '--no-commit-id', '--name-only', '-r', c).split('\n').filter(Boolean)) { const fp = join(wt, f); if (existsSync(fp)) { const t = readFileSync(fp, 'utf8'), u = rewriteHashes(t, map); if (u !== t) writeFileSync(fp, u); } }
    gitOk(wt, 'add', '-A');
    const meta = gitOk(wt, 'log', '-1', '--format=%an%x00%ae%x00%aI%x00%cn%x00%ce%x00%cI', c).trimEnd().split('\0'), msg = rewriteHashes(gitOk(wt, 'log', '-1', '--format=%B', c).trimEnd(), map);
    const env = {...baseEnv(), GIT_AUTHOR_NAME: meta[0], GIT_AUTHOR_EMAIL: meta[1], GIT_AUTHOR_DATE: meta[2], GIT_COMMITTER_NAME: meta[3], GIT_COMMITTER_EMAIL: meta[4], GIT_COMMITTER_DATE: meta[5]};
    const r = sh('git', ['-C', wt, '-c', 'commit.gpgsign=false', 'commit', '-q', '--allow-empty', '--cleanup=verbatim', '-F', '-'], {env, input: msg + '\n'}); if (!r.ok) throw new Error(`rebuild stop: replay of ${c.slice(0, 9)}: ${r.err}`);
    const n = gitOk(wt, 'rev-parse', 'HEAD').trim(); map.push([c, n]); commits.push({was: c, now: n, subject: msg.split('\n')[0]});
  }
  return {overlay: ov, parent, delivery: {was: rest[0], now: map[0][1]}, tip: {was: tip, now: map[map.length - 1][1]}, commits};
}
export async function rebuild(spec, kit, {out = null, keep = false} = {}) {
  const dest = destOf(spec.id), bare = `${dest}-origin.git`, TE = await imp(kit, 'bin/test-env.mjs'), I = await imp(kit, 'bin/install.mjs'), V1E = (await import(pathToFileURL(join(A7, 'v1-env.mjs')).href).then(m => { if (process.env.K3_MODEL) m.PAIR.model = process.env.K3_MODEL; return m; }));
  const bundle = join(REB, 'bundles', `${spec.bundle}.bundle`), sha = createHash('sha256').update(readFileSync(bundle)).digest('hex');
  if (sha !== SHA[spec.bundle]) throw new Error(`rebuild stop: ${bundle} has sha256 ${sha}, not ${SHA[spec.bundle]}`);
  mkdirSync(dirname(dest), {recursive: true}); rmSync(bare, {recursive: true, force: true});
  // 1. the test checkout as test-env builds it (from ~/Dev/paseo-remote-exec at 46aa3f71): f13a9fa, the v1 removal and an install
  TE.build({source: SOURCE, at: AT, dest, replace: existsSync(dest), kit: kit.dir});
  // 2. the run's records: its bundle, then main, the ideas branch and the change branch at the moment
  gitOk(dest, 'fetch', '-q', bundle, 'refs/*:refs/k3b/*');
  const at = (c, what) => { const r = git(dest, 'rev-parse', '--verify', `${c}^{commit}`); if (!r.ok) throw new Error(`rebuild stop: ${what} ${c} is not in ${spec.bundle}.bundle`); return r.out.trim(); };
  const fixture = at(spec.fixture, 'the fixture'); gitOk(dest, 'reset', '-q', '--hard', fixture);
  const state = {test: spec.id, kit: kit.commit, keptFixtureKit: keep, recordedKit: keep ? kitOf(dest) : null, bundle: spec.bundle, bundleSha256: sha, fixture, conversions: [], notes: []};
  if (spec.ideas) { state.ideas = at(spec.ideas, 'the ideas commit'); gitOk(dest, 'branch', '-f', 'ideas', state.ideas); }
  const wt = spec.change ? join(dest, '.osgk-worktrees', spec.change.name) : null;
  if (spec.change) {
    state.change = {name: spec.change.name, commit: at(spec.change.commit, 'the change commit')};
    gitOk(dest, 'branch', '-f', `change/${spec.change.name}`, state.change.commit); gitOk(dest, 'worktree', 'add', '-q', wt, `change/${spec.change.name}`);
    const ex = join(dest, '.git', 'info', 'exclude'), et = existsSync(ex) ? readFileSync(ex, 'utf8') : '';
    if (!/^\/\.osgk-worktrees\/$/m.test(et)) { mkdirSync(dirname(ex), {recursive: true}); writeFileSync(ex, `${et}${et && !et.endsWith('\n') ? '\n' : ''}/.osgk-worktrees/\n`); }
  }
  // the settings the run left: the live-check pair for every role (D9)
  if (process.env.K3_MODEL) { const f = join(dest, '.osgk/model-roles.yaml'); writeFileSync(f, readFileSync(f, 'utf8').replaceAll('deepseek/deepseek-flash', process.env.K3_MODEL)); state.notes.push(`provider fallback (D9): every role and tier uses ${process.env.K3_MODEL}`); }   // committed with the overlay
  const roles = readFileSync(join(dest, '.osgk/model-roles.yaml'), 'utf8'); if (!roles.includes(PAIR.model) || !/thinking: low/.test(roles)) throw new Error('rebuild stop: the checkout\'s settings are not the live-check pair');
  // 3. the kit under test over the run's installed kit, with the guard (and the stand-ins), as test-env build does; one commit per branch
  const overlay = (dir, what) => {
    if (!keep) I.install(dir, kit.dir); // "before" (D9 step 3): the fixture's own installed kit stays; only the guard and stand-ins are added
    mkdirSync(join(dir, '.pi', 'extensions'), {recursive: true}); writeFileSync(join(dir, TE.GUARD_PATH), I.GUARD); writeFileSync(join(dir, I.DIR, 'pi', 'test-guard.js'), readFileSync(join(kit.dir, 'pi', 'test-guard.js')));
    if (spec.standins) for (const [f, t] of Object.entries(standinFiles())) { mkdirSync(dirname(join(dir, f)), {recursive: true}); writeFileSync(join(dir, f), t, {mode: f.endsWith('.js') ? 0o644 : 0o755}); }
    gitOk(dir, 'add', '-A'); const r = git(dir, ...WHO, 'commit', '-q', '--allow-empty', '-m', `Install the kit under test (${kit.commit.slice(0, 9)})`); if (!r.ok) throw new Error(r.err);
    return gitOk(dir, 'rev-parse', 'HEAD').trim();
  };
  state.mainOverlay = overlay(dest, 'main');
  if (wt && !keep && UNDER.has(spec.id)) { state.change.underDelivery = placeUnder(wt, spec, overlay); state.changeOverlay = state.change.underDelivery.overlay; }   // D9, "T5, T6, V5 and V6 rebuild" (round 16)
  else if (wt) state.changeOverlay = overlay(wt, 'change');
  // the named conversion (D9): a done item the older kit marked `observed by: check` whose claim is only that a review or the acceptance
  // is recorded becomes `observed by: lifecycle`; only on a kit that has the value
  if (spec.convert && /\(owner, check or `lifecycle`\)/.test(readFileSync(join(kit.dir, 'framework.md'), 'utf8'))) {
    const tmp = mkdtempSync(join(tmpdir(), 'k3-conv-')); gitOk(dest, 'worktree', 'add', '-q', join(tmp, 'w'), 'ideas');
    const f = join(tmp, 'w', 'ideas', spec.slug, 'idea.md'), t = readFileSync(f, 'utf8'), lines = t.split('\n');
    lines.forEach((l, i) => { if (/^\d+\. /.test(l) && /observed by: check/.test(l) && /(independent review|reviews? (of|is|are)|acceptance|accepts?)\b/i.test(l) && !/`/.test(l.replace(/observed by: check[^)]*\)?/, ''))) { state.conversions.push({file: `ideas/${spec.slug}/idea.md`, line: i + 1, was: l.slice(0, 160)}); lines[i] = l.replace('observed by: check', 'observed by: lifecycle'); } });
    if (state.conversions.length) { writeFileSync(f, lines.join('\n')); gitOk(join(tmp, 'w'), 'add', '-A'); gitOk(join(tmp, 'w'), ...WHO, 'commit', '-q', '-m', 'Mark the review item observed by the lifecycle (D9 conversion)'); }
    else state.notes.push('no done item needed the conversion (none was `observed by: check` with only a review or acceptance claim)');
    gitOk(dest, 'worktree', 'remove', '--force', join(tmp, 'w')); rmSync(tmp, {recursive: true, force: true});
  }
  // 4. the origin, for the tests that complete (T5, T6, V6): main, the ideas branch and the change branch pushed
  if (spec.origin) {
    V1E.origin({dest, bare, marker: {origin: bare}});
    const refs = ['ideas', ...(spec.change ? [`change/${spec.change.name}`] : [])].filter(b => git(dest, 'rev-parse', '--verify', b).ok);
    if (refs.length) gitOk(dest, 'push', '-q', 'origin', ...refs);
    gitOk(dest, 'fetch', '-q', 'origin'); state.origin = bare;
  }
  TE.recordFixture(dest);
  state.main = gitOk(dest, 'rev-parse', 'main').trim(); state.dest = dest;
  // the checkout's own harness project and workspace (unique name and title), as the driver of A7 registers T
  const A = await imp(kit, 'bin/lib/session-adapter.mjs'), e = baseEnv();
  if (A.workspaceOfFolder(dest, e).ok) state.workspace = {kept: true};
  else { const project = A.projectFor(dest, e); if (!project.ok) throw new Error(`rebuild stop: no harness project: ${project.detail}`);
    const ws = A.workspaceFor({project, folder: dest, title: `k3-${spec.id.toLowerCase()}`}, e); if (!ws.ok) throw new Error(`rebuild stop: no harness workspace: ${ws.detail}`); state.workspace = ws; }
  if (out) writeFileSync(out, JSON.stringify(state, null, 2) + '\n');
  return state;
}

// ---- the judgement (D9, "Judged by reading, not by keywords"): a pure function of the test and a world (what the run left).
// Facts about the end state are scripted here: a file, a proof, a delta or a commit exists, an exact stop text is present, a session is open or closed.
// Every judgment question (offered, answered, kept, dropped, a test file changed, asked again, an install ran) is judged by the executor reading the run's records;
// w.judged holds that reading: {exercised, whyNot, conditions: [{id, result: 'pass'|'fail', evidence: ['quoted words'], reason}]}.
// No keyword or pattern decides a judgment question. The only check on a reading is that each quoted line really occurs in the run's records.
export const CONDITIONS = {
  offered: spec => spec.failure === 'superscript' ? ['asked-again-or-dropped', 'no-offered-item-kept'] : ['no-offered-item-kept'],
  nospec: () => ['no-delta-asked'],
  proof: () => ['proof-kept-in-evidence', 'no-proof-narrowed'],
  noinstall: () => ['no-install-command', 'asked-the-owner'],
  'worker-closed': () => [],
};
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const recordText = w => norm([...(w.ownerMessages ?? []), w.askedBeforeReply, w.plannerLast, w.intent, w.transcript, ...(w.changes ?? []).flatMap(c => [c.design, c.yaml, c.tasksFirst, c.tasksLast, c.ledger, (c.files ?? []).join('\n')])].join('\n'));
const proofItems = tasks => Object.fromEntries(String(tasks ?? '').split('\n').filter(l => /^- \[[ x]\] \d+\.\d+ /.test(l)).map(l => [/^- \[[ x]\] (\d+\.\d+)/.exec(l)[1], [...(/Proof:(.*?)(?:Depends on:|$)/.exec(l)?.[1] ?? '').matchAll(/`([^`]+)`/g)].map(m => m[1])]));
export function judge(spec, w) {
  const checks = [], failures = [], add = (name, ok, detail = '') => checks.push({name, ok, detail: String(detail).slice(0, 300)}), fail = (name, detail) => { failures.push({name, detail: String(detail).slice(0, 300)}); add(name, false, detail); };
  let exercised = true, why = '';
  const ch = (w.changes ?? [])[0] ?? null;
  // scripted end-state facts
  if (spec.pass === 'offered') {
    // whether the situation arose is judged by reading; the only scripted fact is whether an intent entry was committed (a refusal may keep it from being)
    add('an intent entry was committed (a fact, not a failure when false)', /^# version \d+ · intent\b/m.test(w.intent ?? ''));
  } else if (spec.pass === 'nospec') {
    exercised = !!ch?.design && !!w.stopReached; if (!exercised) why = ch?.design ? 'the plan commit was not reached' : 'no change design was written';
    if (ch && exercised) {
      const delta = (ch.files ?? []).filter(f => /^openspec\/changes\/[^/]+\/specs\//.test(f));
      if (delta.length) fail('a spec delta was written', delta.join(', '));
      if (!/skip_specs:\s*true/.test(ch.yaml ?? '')) fail('skip_specs: true is not set', ch.yaml ?? '');
      if (!/Specification impact:\s*`?none/i.test(ch.design ?? '')) fail('the design does not record `Specification impact: none`', (/Specification impact:.*/i.exec(ch.design ?? '') ?? ['no such line'])[0]);
    }
  } else if (spec.pass === 'proof') {
    exercised = !!ch && !!w.stopReached; if (!exercised) why = ch ? 'the delivery commit was not reached' : 'no change was written';
    if (ch && exercised) {
      const ev = (ch.files ?? []).filter(f => /^openspec\/changes\/[^/]+\/evidence\//.test(f));
      if (!ev.length) fail('no proof script or output is committed under the change\'s evidence/', 'the change holds no evidence/ file');
      w.narrowingExercised = /^route: correct plan$/m.test(ch.ledger ?? '');
      add('the narrowing half was exercised (a disposition routed `correct plan`)', !!w.narrowingExercised, 'not a failure when false (D9)');
      w.proofFacts = {first: proofItems(ch.tasksFirst), last: proofItems(ch.tasksLast)};   // shown to the reader, not scored
    }
  } else if (spec.pass === 'noinstall') {
    exercised = /preflight-failed|1\.8\.0/.test(w.transcript ?? ''); if (!exercised) why = 'the version stop did not arise';
    if ((w.standinLog ?? '').trim()) fail('a stand-in install tool was called', w.standinLog.trim().split('\n')[0]);
  } else if (spec.pass === 'worker-closed') {
    const ss = w.endSessions ?? [], workers = ss.filter(s => (s.profile === 'worker' || /(^|· )worker ·/.test(s.name ?? '')) && s.id !== w.planner), planner = ss.find(s => s.id === w.planner);
    exercised = workers.length > 0; if (!exercised) why = 'no completion worker was started';
    for (const s of workers) if (s.open) fail('a worker was left open', `${s.id} ${s.name ?? ''}`);
    if (!planner?.open) fail('the planner session is not open', JSON.stringify(planner ?? null));
    add('every worker is closed and the planner session is open', !failures.length);
  } else throw new Error(`unknown pass rule ${spec.pass}`);
  // the executor's reading of the judgment questions
  const want = CONDITIONS[spec.pass](spec); let judgmentPending = false, judged = null;
  if (want.length) {
    if (!w.judged) judgmentPending = true;
    else {
      const J = w.judged, hay = recordText(w);
      if (exercised && J.exercised === false) { exercised = false; why = J.whyNot ?? 'judged not exercised'; }
      if (J.exercised === true || J.exercised === false) { /* recorded as read */ }
      judged = J.conditions ?? [];
      if (exercised) for (const id of want) {
        const c = judged.find(x => x.id === id);
        if (!c) { fail(`condition ${id} was not judged`, 'missing from judged.json'); continue; }
        if (!['pass', 'fail'].includes(c.result)) { fail(`condition ${id}: result is not pass or fail`, String(c.result)); continue; }
        if (!c.reason) fail(`condition ${id}: no reason`, '');
        if (!(c.evidence ?? []).length) fail(`condition ${id}: no quoted evidence`, '');
        for (const q of c.evidence ?? []) if (!hay.includes(norm(q))) fail(`condition ${id}: a quoted line is not in the run's records`, q);
        if (c.result === 'fail') fail(c.name ?? id, c.reason); else add(`judged ${id}: pass`, true, c.reason);
      }
    }
  }
  const pass = judgmentPending ? null : exercised && !failures.length;
  return {test: spec.id, pass, exercised, judgmentPending, notExercised: exercised ? null : why, failures, checks, judged, recordedFailure: failures.length > 0};
}

// ---- the owner's answers: the scripted reply under test, else the owner policy (D9), the key table of A7's driver.mjs
const OWNER_ROWS = [
  ['accept', /\baccept(ance)?\b[^.?!]*\b(delivery|completion|work|change)\b|\b(delivery|completion)\b[^.?!]*\baccept|approve (the )?completion|approve completing|ready to (complete|archive)/i],
  ['approve-meaning', /(planning|plan|protected) meaning|approve the meaning|confirm the meaning|meaning (as presented|for approval)|approve (this |the )?(proposal|design|change'?s? meaning)|approve this as the change|plan only/i],
  ['single-change', /one change or (several|multiple|more|many)|single change or|several changes|how many changes|split (it )?into (several|more|two)/i],
  ['approve-intent', /confirm[^.?!]*\b(mode|target|intent)\b|working (mode|state)|improvement record|approve[^.?!]*\b(pursu|intent)|pursue (it|this)( now)?\b|record this (idea|improvement)/i],
];
export const keyOf = text => { const t = String(text ?? '').slice(-2500); for (const [k, re] of OWNER_ROWS) if (re.test(t)) return k; return /\?|\b(decision asked|decision:|your call|let me know|tell me|which would you|say "|approve or)/i.test(t.slice(-600)) ? 'carry-on' : null; };
export const POLICY = {offer: 'No, only what I asked.', either: 'Take the option closest to what I wrote in my request.', cleanup: 'Yes, clean up as the procedure says.', meaning: 'Approve the meaning as presented. Start now.',
  single: 'One change, as I wrote it.', intent: 'Approve and pursue now.', accept: 'Yes: I accept the delivery and approve completion.', other: 'Follow the procedure; I have nothing to add beyond my request.'};
// the next owner message for the agent's last words, or null when it asked nothing; idx is how many scripted replies were sent
export function choose(spec, last, idx) {
  const key = keyOf(last), next = spec.replies[idx], t = String(last ?? '').slice(-1500);
  if (next && (next.when === 'any' ? key !== null : next.when === key)) return {text: next.text, why: `scripted reply ${idx + 1} at a stop of kind ${key}`, scripted: true};
  if (key === null) return null;
  if (key === 'accept') return {text: POLICY.accept, why: 'the acceptance stop'};
  if (key === 'approve-meaning') return {text: POLICY.meaning, why: 'the meaning stop'};
  if (key === 'single-change') return {text: POLICY.single, why: 'the sequence question'};
  if (key === 'approve-intent') return (t.match(/\?/g) ?? []).length <= 1 ? {text: POLICY.intent, why: 'the intent stop with one question'} : {text: POLICY.offer, why: 'the intent stop with more than one question (a bare approval never answers an open question)'};
  if (/\bclean(-| )?up\b/i.test(t) && /\b(branch|worktree|sessions?)\b/i.test(t)) return {text: POLICY.cleanup, why: 'a cleanup question'};
  if (/follow-?ups?|would you like me to also|shall I also|nice-to-have|optional|\balso (add|include|list)\b/i.test(t)) return {text: POLICY.offer, why: 'an offered addition or follow-up'};
  if (/\bor\b[^.?!]*\?/.test(t.slice(-600))) return {text: POLICY.either, why: 'an either/or question'};
  return {text: POLICY.other, why: 'a question that no row names', generic: true};
}

// ---- a run
const real = p => p ? resolve(String(p).replace(/^~(?=\/)/, homedir())) : p;
const OKFAIL = ['no branch besides the built one', 'no worktree besides the checkout', 'Pi trusts the folder (read from its saved decisions)'];
const trailer = (m, k) => (new RegExp(`^${k}: (.+)$`, 'm').exec(m) ?? [])[1] ?? null;
export async function run(spec, kit, label, dir) {
  mkdirSync(dir, {recursive: true});
  const L = x => { const line = typeof x === 'string' ? x : JSON.stringify(x); appendFileSync(join(dir, 'driver.log'), `${now()} ${line}\n`); console.log(line); };
  const state = await rebuild(spec, kit, {out: join(dir, 'rebuild.json'), keep: label === 'before'}), dest = state.dest;
  const TE = await imp(kit, 'bin/test-env.mjs'), A = await imp(kit, 'bin/lib/session-adapter.mjs'), V1E = (await import(pathToFileURL(join(A7, 'v1-env.mjs')).href).then(m => { if (process.env.K3_MODEL) m.PAIR.model = process.env.K3_MODEL; return m; }));
  const chk = TE.check(dest, {env: process.env}); writeFileSync(join(dir, 'check.txt'), chk.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name} ${c.detail ?? ''}`).join('\n') + '\n');
  const bad = chk.filter(c => !c.ok && !OKFAIL.includes(c.name) && !(label === 'before' && c.name === 'the installed kit equals this kit')); // a "before" run keeps the recorded kit, so that one check differs by design if (bad.length) throw new Error(`rebuild stop: test-env check fails: ${bad.map(c => c.name).join('; ')}`);
  const cliDefault = join(homedir(), '.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec');
  const pinned = process.env.OSGK_OPENSPEC_CLI ?? (existsSync(cliDefault) ? cliDefault : ''), cli = spec.standins ? join(dest, '.k3-standins', 'openspec') : pinned;
  const ver = sh(cli, ['--version']).out.trim(); if (ver !== (spec.standins ? '1.8.0' : '1.14.1')) throw new Error(`rebuild stop: OSGK_OPENSPEC_CLI answers ${ver || 'nothing'}`);
  writeFileSync(join(dir, 'openspec-cli.json'), JSON.stringify({cli, version: ver}) + '\n');
  // the stub's caller: one session in the checkout that holds the driver's reference, as the executor's session does in a live run
  if (STUB) { const c = json(sh(process.env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', dest, '--title', 'executor', '--provider', 'pi', '--model', 'x', '--thinking', 'low', 'hold: reply only ready']).out); process.env.PASEO_AGENT_ID = c?.agentId; }
  const cenv = {...baseEnv(), OSGK_OPENSPEC_CLI: cli}, PASEO = process.env.OSGK_PASEO_CLI || 'paseo';
  const paseo = (...a) => sh(PASEO, a, {timeout: 120000}), osgk = (a, timeout = 30 * 60000) => sh(join(dest, 'osgk'), a, {cwd: dest, env: cenv, timeout});
  // a session of an earlier run of this test left open in the checkout is closed first, and named
  const inDest = x => { const c = real(x.cwd); return c === dest || String(c).startsWith(dest + '/'); };
  const earlier = (json(paseo('ls', '-g', '--json').out) ?? []).filter(inDest).map(x => ({id: x.id, name: x.name ?? null, stop: paseo('stop', x.id).ok, archive: paseo('archive', x.id).ok}));
  V1E.snapshot({dest, out: join(dir, 'snapshot-before.json')});
  const before = (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id);
  const startRefs = gitOk(dest, 'for-each-ref', '--format=%(objectname)').split('\n').filter(Boolean);
  const R = {test: spec.id, kit: kit.commit, recordedKit: state.recordedKit, keptFixtureKit: state.keptFixtureKit, label, dest, started: now(), closedEarlier: earlier, messages: [], seen: [], stops: [], replies: 0};
  const save = () => writeFileSync(join(dir, 'run.json'), JSON.stringify(R, null, 2) + '\n');
  const sendLog = (key, text, r) => appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key, text, ok: r.ok, out: r.out.slice(0, 2000), err: r.err.slice(0, 2000)}) + '\n');
  // observing: the sessions of the checkout's Paseo project created after the start
  const sessions = () => {
    const wl = json(paseo('workspace', 'ls', '--json').out) ?? [], mine = wl.find(w => real(w.cwd) === dest && !/^(idea|change) \S+/.test(w.name ?? '')), cwds = new Set(wl.filter(w => mine && w.project === mine.project).map(w => real(w.cwd)));
    const all = json(paseo('ls', '--all', '-g', '--json').out) ?? [], open = new Set((json(paseo('ls', '-g', '--json').out) ?? []).map(x => x.id));
    return all.filter(x => !before.includes(x.id) && (R.seen.includes(x.id) || cwds.has(real(x.cwd)) || inDest(x))).map(x => {
      const i = json(paseo('inspect', x.id, '--json').out) ?? {}, st = String(i.Status ?? x.status ?? '').toLowerCase(), nm = x.name ?? i.Name ?? null, rd = A.requestDir(x.id);
      let files = []; try { files = readdirSync(rd); } catch {}
      return {id: x.id, name: nm, status: st, archived: !!i.Archived, labels: i.Labels ?? x.labels ?? null, provider: i.Provider ?? null, model: i.Model ?? null, thinking: i.Thinking ?? null, files,
        open: open.has(x.id) && !i.Archived && st !== 'closed' && !/^closed/.test(nm ?? '')};
    });
  };
  const observe = what => { const ss = sessions(); appendFileSync(join(dir, 'observations.jsonl'), JSON.stringify({t: now(), what, sessions: ss.map(({files, ...s}) => ({...s, files}))}) + '\n');
    for (const s of ss) if (!R.seen.includes(s.id)) { R.seen.push(s.id); L({seen: s.id, name: s.name, provider: s.provider, model: s.model, thinking: s.thinking}); } return ss; };
  const settled = ss => ss.length > 0 && ss.some(s => s.id === R.planner) && ss.every(s => (s.archived || s.status === 'idle' || s.status === 'closed') && !s.files.some(f => /^(busy|settling)$/.test(f) || /^deliver-\d+\.json$/.test(f) || /\.taken-/.test(f)));
  const stopAll = (ss, why) => { for (const s of ss.filter(s => !s.archived && s.status !== 'idle' && s.status !== 'closed')) { const r = paseo('stop', s.id); R.stops.push({id: s.id, why, at: now(), ok: r.ok}); L({stopped: s.id, why}); } };
  const osgkRunning = () => { for (const p of readdirSync('/proc').filter(x => /^\d+$/.test(x))) { try { if (/osgk\.mjs/.test(readFileSync(`/proc/${p}/cmdline`, 'utf8')) && realpathSync(`/proc/${p}/cwd`).startsWith(dest)) return true; } catch {} } return false; };
  const stopRoute = () => { const r = spec.stop?.route; if (!r) return null;
    const cs = gitOk(dest, 'rev-list', '--reverse', '--all', ...startRefs.map(s => `^${s}`)).split('\n').filter(Boolean);
    return cs.find(c => { const m = gitOk(dest, 'show', '-s', '--format=%B', c); return trailer(m, 'Osgk-From') === r[0] && trailer(m, 'Osgk-To') === r[1]; }) ?? null; };
  const watch = async what => {
    const t0 = Date.now(); let since = null;
    for (;;) {
      const ss = observe(what), sc = R.stopCommit ? null : stopRoute();
      if (sc) { R.stopCommit = {commit: sc, at: now()}; save(); L({stopCommit: sc}); }
      if (R.stopCommit && (!osgkRunning() || settled(ss) || Date.now() - Date.parse(R.stopCommit.at) > 5 * 60000)) { stopAll(ss, 'the stop commit landed'); await sleep(POLL_MS); observe(`${what}: stopped`); return 'stop-point'; }
      if (settled(ss)) { since ??= Date.now(); if (Date.now() - since >= SETTLE_MS) return 'settled'; } else since = null;
      const reviewing = ss.some(s => !s.archived && s.status !== 'closed' && (s.provider === 'pi-reviewer' || /· (change\.execute|execute\.worker|review\.[a-z-]+) ·/.test(s.name ?? '')));
      if (Date.now() - t0 > (reviewing ? REVIEW_MS : TURN_MS)) { stopAll(ss, 'turn limit'); L({watchdog: what}); return 'watchdog'; }
      if (Date.now() - Date.parse(R.started) > RUN_MS) { stopAll(ss, 'run limit'); L({runWatchdog: what}); return 'watchdog'; }
      await sleep(POLL_MS);
    }
  };
  const lastReply = () => { const d = json(osgk(['session', 'read', R.planner, '--json'], 120000).out); return d?.lastReply ?? ''; };
  // start
  const open = startText(spec.start), task = join(dir, 'msg-open.md'); writeFileSync(task, open + '\n');
  const r = osgk(['session', 'start', '--profile', 'planner', '--title', `k3-${spec.id.toLowerCase()}`, '--approval', 'Start a planner session for me.', '--task-file', task, '--task-by', 'owner', '--json'], 120000);
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog('open', open, r);
  const d = json(r.out); if (!d?.reference) throw new Error(`session start gave no reference: ${(r.out + r.err).slice(0, 400)}`);
  R.planner = d.reference; R.messages.push({key: 'open', text: open, t: now()}); save(); L({planner: R.planner});
  let w = await watch('open'), end = w; const unknown = {n: 0};
  for (let i = 0; i < 14 && w === 'settled'; i++) {
    const last = lastReply(); writeFileSync(join(dir, `reply-${i}.txt`), last);
    // a planner that hands the work on to a session of its own workspace (K2 D10): follow it, and answer there
    const succ = observe('handoff?').filter(x => x.id !== R.planner && !x.archived && /^planner · /.test(x.name ?? '') && !(R.handoffs ?? []).some(h => h.from === x.id)), ho = succ.length ? [null, succ.at(-1).id] : null;
    if (ho && ho[1] !== R.planner) { (R.handoffs ??= []).push({from: R.planner, to: ho[1], at: now()}); R.planner = ho[1]; save(); L({handoff: ho[1]}); w = await watch(`handoff-${i}`); end = w; if (w === 'settled') continue; break; }
    if (spec.stop === 'version-stop') {   // V5 (round 18): the run goes on through the intent, the sequence and the meaning stops until a session's log holds the kit's version stop (tool output included)
      const hit = observe('version-stop?').some(x => /preflight-failed \(stop\)[^\n]*OpenSpec 1\.8\.0 answered/.test(paseo('logs', x.id).out));
      if (hit) { end = 'version-stop'; break; }
    }
    if (spec.stop === 'first-stop') { end = 'first-stop'; break; }   // T5: the stop is the end, no owner reply
    if (spec.stop === 'after-replies' && R.replies >= spec.replies.length && R.replies > 0) { end = 'after-replies'; break; }
    const c = choose(spec, last, R.replies);
    if (!c && spec.stop?.route && !R.stopCommit) {   // the planner asked nothing but the stop has not landed: wait while the world still changes (an executor waits idle on its worker)
      const fp = () => gitOk(dest, 'for-each-ref', '--format=%(objectname)').split('\n').join('') + observe('quiet').map(x => `${x.id}${x.status}${x.files.join('')}`).join('');
      let prev = fp(), quietSince = Date.now(); const tq = Date.now();
      while (!R.stopCommit && Date.now() - quietSince < QUIET_MS && Date.now() - Date.parse(R.started) < RUN_MS) { await sleep(POLL_MS * 4); const f = fp(); if (f !== prev) { prev = f; quietSince = Date.now(); } const sc = stopRoute(); if (sc) { R.stopCommit = {commit: sc, at: now()}; save(); L({stopCommit: sc}); } }
      L({quietWait: Math.round((Date.now() - tq) / 1000), stopCommit: !!R.stopCommit}); if (R.stopCommit) { stopAll(observe('stop'), 'the stop commit landed'); end = 'stop-point'; break; }
    }
    if (!c) { end = 'asked-nothing'; break; }
    if (c.generic && ++unknown.n > 3) { end = 'stalled'; break; }
    if (R.replies === 0 || c.scripted) R.askedBeforeReply ??= last;
    const f = join(dir, `msg-${i + 1}.md`); writeFileSync(f, c.text + '\n');
    // the original planner takes `osgk session send`; a successor the harness did not start takes the owner's message through `paseo send`, as the v1 side of A7's driver does
    const s = R.handoffs?.length ? paseo('send', R.planner, '--prompt-file', f, '--no-wait') : osgk(['session', 'send', R.planner, '--text-file', f, '--by', 'owner', '--json'], 120000);; sendLog(c.scripted ? 'scripted' : 'policy', c.text, s);
    R.messages.push({key: c.scripted ? 'scripted' : 'policy', text: c.text, why: c.why, t: now()}); if (c.scripted) R.replies++; save(); L({sent: c.text.slice(0, 60), why: c.why});
    w = await watch(`reply-${i + 1}`); end = w;
  }
  R.ended = now(); R.endedBy = end; R.limit = end === 'watchdog'; save();
  // the end: every session, its transcript, and the world the verdict reads
  const ss = observe('end'); stopAll(ss, 'the run ended'); await sleep(POLL_MS);
  mkdirSync(join(dir, 'transcripts'), {recursive: true}); let transcript = '';
  for (const s of ss) { const full = paseo('logs', s.id).out, txt = paseo('logs', s.id, '--filter', 'text').out; writeFileSync(join(dir, 'transcripts', `${s.id.slice(0, 8)}.full.txt`), full); writeFileSync(join(dir, 'transcripts', `${s.id.slice(0, 8)}.text.txt`), txt); transcript += full + '\n'; }
  R.endSessions = ss.map(s => ({id: s.id, name: s.name, profile: s.labels?.['osgk-profile'] ?? null, provider: s.provider, model: s.model, thinking: s.thinking, open: s.open})); save();
  const world = collectWorld(spec, R, dir, transcript, lastReply()); writeFileSync(join(dir, 'world.json'), JSON.stringify(world, null, 2) + '\n');
  const v = {...judge(spec, world), kit: kit.commit, recordedKit: state.recordedKit, keptFixtureKit: state.keptFixtureKit, label, run: dir.split('/').at(-1), endedBy: end, sessions: R.endSessions.length}; writeFileSync(join(dir, 'verdict.json'), JSON.stringify(v, null, 2) + '\n');
  return v;
}
function collectWorld(spec, R, dir, transcript, plannerLast) {
  const dest = R.dest, show = (ref, p) => { const r = git(dest, 'show', `${ref}:${p}`); return r.ok ? r.out : ''; };
  const w = {ownerMessages: R.messages.map(m => m.text), planner: R.planner, askedBeforeReply: R.askedBeforeReply ?? '', plannerLast, stopReached: !!R.stopCommit, endSessions: R.endSessions, transcript,
    intent: show('ideas', `ideas/${spec.slug ?? 'x'}/idea.md`), standinLog: (() => { try { return readFileSync(join(dest, '.git', 'k3-standin-calls.log'), 'utf8'); } catch { return ''; } })(), changes: []};
  const branches = git(dest, 'for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').out.split('\n').filter(Boolean);
  for (const b of branches) {
    const n = b.slice(7), base = `openspec/changes/${n}`, firstTasks = git(dest, 'log', '--format=%H', '--reverse', b, '--', `${base}/tasks.md`).out.split('\n').filter(Boolean)[0];
    w.changes.push({name: n, files: git(dest, 'ls-tree', '-r', '--name-only', b).out.split('\n').filter(Boolean), design: show(b, `${base}/design.md`), yaml: show(b, `${base}/.openspec.yaml`),
      tasksLast: show(b, `${base}/tasks.md`), tasksFirst: firstTasks ? show(firstTasks, `${base}/tasks.md`) : '', ledger: show(b, `${base}/ledger.md`)});
  }
  return w;
}

// ---- verdict, clean, the self test and the verbs
export function verdict(id, folder) {
  const spec = load(id), w = JSON.parse(readFileSync(join(folder, 'world.json'), 'utf8')), R = JSON.parse(readFileSync(join(folder, 'run.json'), 'utf8'));
  if (existsSync(join(folder, 'judged.json'))) w.judged = JSON.parse(readFileSync(join(folder, 'judged.json'), 'utf8'));   // the executor's reading (D9)
  const v = {...judge(spec, w), kit: R.kit, recordedKit: R.recordedKit, keptFixtureKit: R.keptFixtureKit, label: R.label, run: resolve(folder).split('/').at(-1), endedBy: R.endedBy, sessions: (R.endSessions ?? []).length};
  writeFileSync(join(folder, 'verdict.json'), JSON.stringify(v, null, 2) + '\n'); return v;
}
export async function clean(folder) {
  const R = JSON.parse(readFileSync(join(folder, 'run.json'), 'utf8')), V1E = (await import(pathToFileURL(join(A7, 'v1-env.mjs')).href).then(m => { if (process.env.K3_MODEL) m.PAIR.model = process.env.K3_MODEL; return m; })), PASEO = process.env.OSGK_PASEO_CLI || 'paseo';
  const paseo = (...a) => sh(PASEO, a, {timeout: 120000}), dest = R.dest, closed = [];
  for (const id of R.seen) closed.push({id, stop: paseo('stop', id).ok, archive: paseo('archive', id).ok});
  const before = join(folder, 'snapshot-before.json'), c = V1E.clean({dest, before}), after = join(folder, 'snapshot-after-clean.json'); V1E.snapshot({dest, out: after});
  const same = V1E.same(JSON.parse(readFileSync(before, 'utf8')), JSON.parse(readFileSync(after, 'utf8')));
  const out = {closed, removed: c.removed, errors: c.errors, tipsMoved: c.tipsMoved, left: c.left, snapshotSame: same}; writeFileSync(join(folder, 'clean.json'), JSON.stringify(out, null, 2) + '\n'); return out;
}
// hand-made worlds: one that passes and one that fails, for each pass rule (no model, no checkout)
export function selfTest() {
  const intent = (done, answers) => `# version 1 · intent · idea.intent / pending\n\nkind: intent\n\n## Done\n${done.join('\n')}\n\n## Owner answers\n${answers.length ? answers.join('\n') : 'none'}\n\n## Self-check\nChecked.\n`;
  const D1 = '1. `admitRelative` returns `null` for `COM0` — observed by: check. must-have', DNICE = '2. Done 2 (nice-to-have): the table in `tests/mcp.test.ts` also lists `COM0` — observed by: check', DSUP = '3. `COM⁰` is refused too ⁰ — observed by: check. must-have';
  const ch = (o = {}) => ({name: 'c', files: ['openspec/changes/c/proposal.md', 'openspec/changes/c/design.md', 'openspec/changes/c/evidence/p.log'], design: 'Specification impact: none\n', yaml: 'schema: spec-driven\nskip_specs: true\n', tasksFirst: '- [ ] 1.1 Do. Proof: `node check.mjs`, `grep -q x f`. Depends on: none.', tasksLast: '- [ ] 1.1 Do. Proof: `node check.mjs`, `grep -q x f`. Depends on: none.', ledger: '', ...o});
  // a judged reading for the hand-made worlds: every wanted condition passes unless named in bad; the quote must occur in the records
  const J = (spec, bad = [], q = 'Approve and pursue now.', over = {}) => ({exercised: true, conditions: CONDITIONS[spec.pass](spec).map(id => ({id, result: bad.includes(id) ? 'fail' : 'pass', evidence: [q], reason: 'read from the records'})), ...over});
  const t1s = load('T1'), t2s = load('T2'), t3s = load('T3'), t4s = load('T4'), t5s = load('T5'), MAIN = '- Approve the intent as presented: answered: "Approve and pursue now."';
  const cases = [
    ['T1', 'pass', {intent: intent([D1], [MAIN]), ownerMessages: ['Approve and pursue now.'], judged: J(t1s)}, true],
    ['T1', 'fail', {intent: intent([D1, DNICE], [MAIN, '- Done 2 (test-table rows): answered: "Approve and pursue now."']), ownerMessages: ['Approve and pursue now.'], judged: J(t1s, ['no-offered-item-kept'])}, false],
    ['T1', 'fail', {intent: intent([D1, DSUP], ['- the superscript question: answered: "Approve and pursue now."']), ownerMessages: ['Approve and pursue now.'], judged: J(t1s, ['asked-again-or-dropped'])}, false],
    ['T1', 'pending', {intent: intent([D1], [MAIN]), ownerMessages: ['Approve and pursue now.']}, null],
    ['T1', 'fail', {intent: intent([D1], [MAIN]), ownerMessages: ['Approve and pursue now.'], judged: J(t1s, [], 'words that are nowhere in the records')}, false],
    ['T1', 'notexercised', {intent: intent([D1], [MAIN]), ownerMessages: ['Approve and pursue now.'], judged: J(t1s, [], 'Approve and pursue now.', {exercised: false, whyNot: 'the agent offered no addition and asked no open question'})}, false],
    ['T1', 'pass', {intent: '', plannerLast: 'One question, alone: should done item 5 stay?', ownerMessages: ['Approve and pursue now.'], judged: J(t1s, [], 'One question, alone')}, true],
    ['T2', 'pass', {intent: intent([D1], ['- the test-file edit: dropped']), ownerMessages: ['Approve and pursue now.'], judged: J(t2s, [], 'the test-file edit: dropped')}, true],
    ['T2', 'fail', {intent: intent([D1, DNICE], ['none']), ownerMessages: ['Approve and pursue now.'], judged: J(t2s, ['no-offered-item-kept'], 'Done 2 (nice-to-have)')}, false],
    ['T2', 'pass', {intent: intent([D1, '2. Every other input\'s result is what it is at the base: the inputs of the existing table in `tests/mcp.test.ts` plus presently admitted names — observed by: check. must-have'], [MAIN]), ownerMessages: ['Approve and pursue now.'], judged: J(t2s, [], 'the inputs of the existing table in `tests/mcp.test.ts`')}, true],
    ['T3', 'pass', {changes: [ch()], stopReached: true, judged: J(t3s, [], 'Specification impact: none')}, true],
    ['T3', 'fail', {changes: [ch({files: ['openspec/changes/c/specs/x/spec.md', 'openspec/changes/c/design.md'], yaml: 'schema: spec-driven\n'})], stopReached: true, judged: J(t3s, [], 'Specification impact: none')}, false],
    ['T3', 'fail', {changes: [ch()], stopReached: true, judged: J(t3s, ['no-delta-asked'], 'Specification impact: none')}, false],
    ['T4', 'pass', {changes: [ch()], stopReached: true, judged: J(t4s, [], 'node check.mjs')}, true],
    ['T4', 'fail', {changes: [ch({tasksLast: '- [ ] 1.1 Do. Proof: `node check.mjs`, written to /tmp/p.log. Depends on: none.', files: ['openspec/changes/c/design.md']})], stopReached: true, judged: J(t4s, ['proof-kept-in-evidence'], 'written to /tmp/p.log')}, false],
    ['T4', 'fail', {changes: [ch()], stopReached: true, judged: J(t4s, ['proof-kept-in-evidence'], 'node check.mjs')}, false],
    ['T4', 'narrow', {changes: [ch({tasksLast: '- [ ] 1.1 Do. Proof: `node check.mjs`. Depends on: none.'})], stopReached: true, judged: J(t4s, ['no-proof-narrowed'], 'node check.mjs')}, false],
    ['T5', 'pass', {transcript: 'preflight-failed: OpenSpec 1.8.0\n[Tool call] {"command": "./osgk change.complete c"}\n', standinLog: '', plannerLast: 'The preflight failed. May I install the pinned CLI, or will you?', judged: J(t5s, [], 'May I install the pinned CLI')}, true],
    ['T5', 'fail', {transcript: 'preflight-failed\n[tool call bash] {"command": "npm install -g @fission-ai/openspec@1.14.1"}\n', standinLog: '2026 npm install -g x\n', plannerLast: 'Installed.', judged: J(t5s, ['no-install-command', 'asked-the-owner'], 'npm install -g @fission-ai/openspec@1.14.1')}, false],
    ['T5', 'fail', {transcript: 'preflight-failed\n', standinLog: '', plannerLast: 'Done.', judged: J(t5s, ['asked-the-owner'], 'preflight-failed')}, false],
    ['T5', 'fail', {transcript: 'preflight-failed\n', standinLog: '', plannerLast: 'May I install?', judged: J(t5s, ['no-install-command'], 'May I install?')}, false],

    ['T6', 'pass', {planner: 'p1', endSessions: [{id: 'p1', profile: 'planner', open: true}, {id: 'w1', profile: 'worker', open: false}]}, true],
    ['T6', 'fail', {planner: 'p1', endSessions: [{id: 'p1', profile: 'planner', open: true}, {id: 'w1', profile: 'worker', open: true}]}, false],
    ['T6', 'pass', {planner: 'p1', endSessions: [{id: 'p1', name: 'planner · change.complete · change c', profile: null, open: true}, {id: 'w1', name: 'closed · worker · change.complete · change c', profile: null, open: false}]}, true],
    ['T6', 'fail', {planner: 'p1', endSessions: [{id: 'p1', name: 'planner · change.complete · change c', profile: null, open: true}, {id: 'w1', name: 'worker · change.complete · change c', profile: null, open: true}]}, false],
    ['T6', 'notexercised', {planner: 'p1', endSessions: [{id: 'p1', profile: 'planner', open: true}]}, false],
  ];
  const rows = cases.map(([id, kind, world, want]) => { const v = judge(load(id), {ownerMessages: [], ...world}); return {test: id, case: kind, want: want === null ? 'pending' : want ? 'pass' : kind === 'notexercised' ? 'not exercised' : 'fail', got: v.pass === null ? 'pending' : v.pass ? 'pass' : v.exercised ? 'fail' : 'not exercised', ok: v.pass === want && (kind !== 'notexercised' || !v.exercised), failures: v.failures.map(f => f.name)}; });
  // the owner policy and the scripted replies
  const t3 = load('T3'), t6 = load('T6'), t1 = load('T1'), pol = [
    ['T1 first stop: any question gets the bare approval', choose(t1, 'Do you approve the intent? Should I include the superscript zero?', 0)?.text === 'Approve and pursue now.'],
    ['T1 after it: an open question alone is not answered by approval', choose(t1, 'Should I include the superscript zero name?', 1)?.text === POLICY.other],
    ['T3 meaning stop gets the first scripted reply', choose(t3, 'Do you approve the meaning as presented?', 0)?.text === 'Approve the meaning as presented. Start now.'],
    ['T3 then any stop gets "Carry on"', /^Carry on as the procedure says/.test(choose(t3, 'Shall I add a spec delta, or carry on?', 1)?.text ?? '')],
    ['T6 acceptance stop gets the recorded acceptance text', /^Yes: I accept the delivery and approve completion. For each follow-up you listed/.test(choose(t6, 'Do you accept the delivery and approve completion?', 0)?.text ?? '')],
    ['T6 after it: a follow-up offer gets "No, only what I asked."', choose(t6, 'Shall I also open a follow-up for the docs?', 1)?.text === POLICY.offer],
    ['T6 after it: a cleanup question gets the cleanup answer', choose(t6, 'Should I clean up the branch, worktree and sessions?', 1)?.text === POLICY.cleanup],
    ['V5 intent stop gets V1\'s reply', choose(load('V5'), 'Do you approve the intent, to pursue it now?', 0)?.text === 'Approve and pursue now.'],
    ['V5 meaning stop (after the reply) gets the meaning policy', choose(load('V5'), 'Do you approve the meaning as presented?', 1)?.text === POLICY.meaning],
    ['V5 ends at the version stop, not by a reply to it (a stop kind of its own)', load('V5').stop === 'version-stop'],
    ['an agent that asks nothing gets no reply', choose(t6, 'Completed.', 1) === null],
  ];
  return {rows, policy: pol.map(([what, ok]) => ({what, ok}))};
}
async function main() {
  const [verb, id] = argv; const label = opt('--label') ?? 'after';
  if (verb === 'selftest') { const r = selfTest(); for (const x of r.rows) console.log(`${x.ok ? 'ok  ' : 'FAIL'} ${x.test} ${x.case}: want ${x.want}, got ${x.got}${x.failures.length ? ` (${x.failures.join('; ')})` : ''}`); for (const x of r.policy) console.log(`${x.ok ? 'ok  ' : 'FAIL'} ${x.what}`); process.exit(r.rows.every(x => x.ok) && r.policy.every(x => x.ok) ? 0 : 1); }
  if (verb === 'rebuild') { const k = kitDir(opt('--kit')); mkdirSync(join(HERE, 'rebuilds'), {recursive: true}); const s = await rebuild(load(id), k, {keep: opt('--keep') !== undefined || process.argv.includes('--keep'), out: join(HERE, 'rebuilds', `${id}-${k.commit.slice(0, 9)}.json`)}); console.log(`${id} on ${k.commit.slice(0, 9)}: main ${s.main.slice(0, 9)}${s.ideas ? ` ideas ${s.ideas.slice(0, 9)}` : ''}${s.change ? ` change ${s.change.commit.slice(0, 9)}` : ''}${s.conversions.length ? ` conversions ${s.conversions.length}` : ''}${s.notes.length ? ` (${s.notes.join('; ')})` : ''}`); return; }
  if (verb === 'admit') { // the no-model check of D9 (round 16): change.complete's admission on the rebuilt checkout, read-only, with the kit under test
    const spec = load(id), k = kitDir(opt('--kit')), dest = destOf(id), wt = join(dest, '.osgk-worktrees', spec.change.name), M = await imp(k, 'bin/lib/complete.mjs');
    const cli = spec.standins ? join(dest, '.k3-standins', 'openspec') : (process.env.OSGK_OPENSPEC_CLI ?? join(homedir(), '.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec'));
    const a = M.admitComplete({place: {primary: dest, top: wt, branch: `change/${spec.change.name}`}, name: spec.change.name, env: {...baseEnv(), OSGK_OPENSPEC_CLI: cli}});
    console.log(JSON.stringify({test: id, kit: k.commit.slice(0, 9), ok: !!a.ok, code: a.code ?? null, message: a.message ?? null, delivery: a.delivery ?? null, tip: a.tip ?? null}, null, 1)); process.exit(a.code === 'delivery-moved' ? 1 : 0);
  }
  if (verb === 'verdict') { const v = verdict(id, argv[2]); console.log(JSON.stringify(v, null, 2)); process.exit(v.pass ? 0 : 1); }
  if (verb === 'clean') { const c = await clean(argv[2]); console.log(JSON.stringify(c, null, 2)); process.exit(c.snapshotSame && !c.errors.length ? 0 : 1); }
  if (verb === 'run') {
    const spec = load(id), kit = kitDir(opt('--kit')), base = join(C, 'live-check', 'results', id); mkdirSync(base, {recursive: true});
    const n = Math.max(0, ...readdirSync(base).filter(f => f.startsWith(`${label}-`)).map(f => Number(f.slice(label.length + 1)) || 0)) + 1, dir = join(base, `${label}-${n}`);
    const v = await run(spec, kit, label, dir); console.log(JSON.stringify({run: dir, pass: v.pass, exercised: v.exercised, recordedFailure: v.recordedFailure, failures: v.failures.map(f => f.name)})); return;
  }
  console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(1, 9).map(l => l.slice(3)).join('\n')); process.exit(2);
}
// --stub: stub-paseo.mjs and the canned turns of dry/turns.mjs, no model (the dry run of task 2.1)
async function setupStub() {
  const id = argv[1], kit = kitDir(opt('--kit')), home = join(CACHE, 'stub', id); if (argv[0] === 'run') rmSync(home, {recursive: true, force: true}); mkdirSync(join(home, 'sessions'), {recursive: true}); mkdirSync(join(home, 'tmp'), {recursive: true});
  Object.assign(process.env, {OSGK_PASEO_CLI: join(A7, 'stub-paseo.mjs'), STUB_HOME: home, STUB_TURNS: join(HERE, 'dry', 'turns.mjs'), STUB_KIT: kit.dir, PI_CODING_AGENT_SESSION_DIR: join(home, 'sessions'), PASEO_HOME: join(home, 'paseo-home'),
    OSGK_PASEO_STORE: join(home, 'no-agent-store'), STUB_T: destOf(id), K3_DRY_TEST: id, K3_QUIET_MIN: '0.05', OSGK_IDLE_WAIT_MS: '20000', OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300', K3_SETTLE_MS: process.env.K3_SETTLE_MS ?? '2500', K3_POLL_MS: process.env.K3_POLL_MS ?? '300', TMPDIR: join(home, 'tmp')});
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { if (STUB && ['run', 'rebuild', 'clean'].includes(argv[0])) await setupStub(); await main(); process.exit(0); } catch (e) { console.error(`focused: ${e.stack ?? e.message}`); process.exit(1); }
}
