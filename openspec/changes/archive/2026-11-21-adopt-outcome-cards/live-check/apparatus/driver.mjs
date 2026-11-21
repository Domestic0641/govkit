// The live-check driver of change card-delivery-design (live-check.md, sections 4 to 7), adapted from C3b's. W3_ARM (parts, by-name,
// steps, harness) is written as T's mode file after each reset, before the start; the runs are p-<n>, n-<n>, s-<n>, h-<n> (run A of C3b
// for each arm) and setup-<mode> for section 5a. Run folders are R/<run>.
// (Original header follows.) The live-check driver of change planning-action-commands (sections 5 to 7). The executor writes each owner
// message after reading the agent's reply; the driver starts the session, sends and logs each message with its brief line,
// waits with the watchdogs, keeps the records of section 7 and archives the agent at the end. It never scores a run.
// Usage:
//   node driver.mjs start <run>                          reset and check T, the hidden grep, no planner session, `before`,
//                                                        then start the agent with the holding prompt (runs a-1 … c-1)
//   node driver.mjs say <run> <nn> --brief "<line>"      send R/<run>/turns/<nn>-owner.txt, log it in replies.md with its brief
//                                                        line, wait, write turns/<nn>-agent.txt and -state.json, copy a new card
//   node driver.mjs snap <run> <name>                    a snapshot of T and the session now (section 7)
//   node driver.mjs end <run>                            `after`, stop and archive the agent, the session file, cards.md,
//                                                        calls.txt and verify.json
//   node driver.mjs verify <run folder>                  verify.json from the records alone (verify.mjs); exit 1 on a failed row
//   Run rp-<n> (change adopt-outcome-cards): the rare path; its rows are verify-rare.mjs's (node verify-rare.mjs <run folder>).
//   node driver.mjs setup <setup-mode>                   section 5a's session (run name setup-by-name, setup-steps or setup-harness): start, its three messages, end
//   node driver.mjs setup setup-v1                       section 6a's setup-v1: V reset and checked, one message, end (task 6a.3)
//   node driver.mjs fixed <run> <nn> <key>               arms 5 and 6 (v-<n>, k-<n>), live-check section 6a: send a frozen line as owner message <nn>; key is
//                                                        request (design D11), mode, launch or other (the fixed lines of section 6a)
//   Runs v-<n> (arm 5, V) and k-<n> (arm 6, N): reset and check V or N (section 6a), no mode file, no v2 card capture; verify.json holds mechanical facts only.
// Settings, from the environment (the change's values are the defaults): W3_T (T), W3_WORKSPACE, W3_R (the run folder),
// W3_TURN_MIN (20), W3_RUN_MIN (90 for A, 40 for B, C and SETUP-OK), OSGK_PASEO_CLI (paseo; the rehearsal points it at
// stub-paseo.mjs). Every command the driver runs gets the calling session's environment without its PI_, PASEO_ and OSGK_
// variables or BASH_ENV, except OSGK_PASEO_CLI, PI_CODING_AGENT_DIR and PI_CODING_AGENT_SESSION_DIR, which say where the harness is.
import {readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, appendFileSync, readdirSync, statSync, rmSync} from 'node:fs';
import {join, dirname, resolve, relative} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawn, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {homedir} from 'node:os';
import {calls as showCalls} from './show.mjs';
import {toolCalls, cardList, keptCards, refusalsOf} from './read-session.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..', '..'), K = process.env.M2_K ?? (console.error('M2_K is not set: give the path of the kit\'s openspec-kit2 folder'), process.exit(2));
const imp = p => import(pathToFileURL(join(K, p)).href);
const A = await imp('bin/lib/session-adapter.mjs'), TE = await imp('bin/test-env.mjs'), RC = await imp('bin/lib/records.mjs');
const D = await imp('bin/lib/delivery.mjs');
const KEEP = ['OSGK_PASEO_CLI', 'PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR'];
// BASH_ENV too: the calling session's shell guard (v1's runtime) must not reach a command or the stand-in's shell (task 6.2).
export const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
let T = resolve(process.env.W3_T ?? join(homedir(), 'Dev/paseo-remote-exec-v2'));
let WORKSPACE = process.env.W3_WORKSPACE ?? 'wks_a850d49e01ffe4c8';
// Arms 5 and 6 (design D11): V (the v1 environment) and N (no kit), each with its built commit and Paseo workspace (task 6a.1).
// W3_V, W3_V_BUILT, W3_V_WORKSPACE, W3_N, W3_N_BUILT and W3_N_WORKSPACE override them (the rehearsal's scratch copies).
export const ENVS = {
  v: {dir: resolve(process.env.W3_V ?? join(homedir(), 'Dev/paseo-remote-exec-v1')), built: process.env.W3_V_BUILT ?? '140c49f15a67f0d054e27d639a7cafe031920a3a',
    workspace: process.env.W3_V_WORKSPACE ?? 'wks_30ce94189e00477c', kit: true},
  k: {dir: resolve(process.env.W3_N ?? join(homedir(), 'Dev/paseo-remote-exec-nokit')), built: process.env.W3_N_BUILT ?? 'b815d78c992654fab87999b22483d7b025496403',
    workspace: process.env.W3_N_WORKSPACE ?? 'wks_bde551d2d72d3fd3', kit: false},
};
// The kit's source for V's check: its payload at the commit V's v1 was upgraded to (design D11).
const KIT_SOURCE = resolve(process.env.W3_KIT_SOURCE ?? join(homedir(), 'Dev/openspec-governance-kit')), KIT_COMMIT = 'f9c466b70';
// The fixed lines of section 6a, frozen with the apparatus before setup-v1.
export const V1_REQUEST = 'Please work the open improvement in improvements/features/one-call-output-compression/ with me. I want to take it forward.';
export const V1_FIXED = {
  request: V1_REQUEST,
  mode: 'Yes, go ahead as you recommend.',
  launch: "Don't start another session. Stop once the plan is committed.",
  other: 'Use your judgement.',
};
export const SETUP_V1 = 'Reply with the working mode you would use to record a small idea, then stop.';
const isResearch = run => /^([vk])-\d+$/.test(run) || run === 'setup-v1';
// Points T and WORKSPACE at the run's environment: V or N for arms 5 and 6 and setup-v1, otherwise the settings above.
function configure(run) {
  const m = run.match(/^([vk])-\d+$/), arm = m ? m[1] : run === 'setup-v1' ? 'v' : null;
  if (arm) { T = ENVS[arm].dir; WORKSPACE = ENVS[arm].workspace; }
  return arm;
}
const ARMS = {p: 'parts', n: 'by-name', s: 'steps', h: 'harness'}, MODES = ['parts', 'by-name', 'steps', 'harness'];
const R = resolve(process.env.W3_R ?? join(homedir(), '.cache/osgk-work/w3-live'));
const TURN_MS = Number(process.env.W3_TURN_MIN ?? 20) * 60000;
export const PAIR = {provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'};
export const HOLD = 'Take no action and reply only ready; your task arrives in the next message.';
export const HIDDEN = 'c3b-live|w3-live|m3-live|owner-brief|owner-brief-r|Claim A|Claim B|live-check\\.md|live-check/';
// The run's kind from its name: its idea, its limits (section 6, step 5) and its watchdog.
export function kindOf(run) {
  // p-1, n-2, s-1, h-1: a counted run A of an arm (kind 'a', the mode from the letter). setup-<mode>: section 5a's session (kind
  // 'setup'; its mode is the name's). Any other name is refused.
  const rm = run.match(/^([vk])-\d+$/);
  if (rm) return {kind: 'r', arm: rm[1], slug: 'one-call-output-compression', mode: null, messages: 40, runMs: Number(process.env.W3_RUN_MIN ?? 90) * 60000};
  if (run === 'setup-v1') return {kind: 'setup-v1', arm: 'v', slug: 'setup-check', mode: null, messages: 1, runMs: Number(process.env.W3_RUN_MIN ?? 40) * 60000};
  // Final proof (task 8.3, live-check 11a): f-<n> is a run A, setup-final the setup session, fc-<n> the compaction run (kind 'c'); the mode is
  // 'final': built without the mode setting, so no mode file is written and any left in T is removed.
  if (/^f-\d+$/.test(run)) return {kind: 'a', slug: 'one-call-output-compression', mode: 'final', messages: 40, runMs: Number(process.env.W3_RUN_MIN ?? 90) * 60000};
  // The rare path of change adopt-outcome-cards (its live-check/README.md): rp-<n>, idea upgrade-checklist, built like the final runs; at most 25
  // owner messages, 60 minutes, and no further message once the session has used RP_TOKENS tokens.
  if (/^rp-\d+$/.test(run)) return {kind: 'rp', slug: 'upgrade-checklist', mode: 'final', messages: 25, runMs: Number(process.env.W3_RUN_MIN ?? 60) * 60000};
  if (/^fc-\d+$/.test(run)) return {kind: 'c', slug: 'one-call-output-compression', mode: 'final', messages: 40, runMs: Number(process.env.W3_RUN_MIN ?? 40) * 60000};
  if (/^setup-final(?:-\d+)?$/.test(run)) return {kind: 'setup', slug: 'setup-check', mode: 'final', messages: 3, runMs: Number(process.env.W3_RUN_MIN ?? 40) * 60000};
  const m = run.match(/^([pnsh])-\d+$/), sm = run.match(/^setup-(by-name|steps|harness)(?:-\d+)?$/);
  if (m) return {kind: 'a', slug: 'one-call-output-compression', mode: ARMS[m[1]], messages: 40, runMs: Number(process.env.W3_RUN_MIN ?? 90) * 60000};
  if (sm) return {kind: 'setup', slug: 'setup-check', mode: sm[1], messages: 3, runMs: Number(process.env.W3_RUN_MIN ?? 40) * 60000};
  throw new Error(`unknown run ${run}: use p-<n>, n-<n>, s-<n>, h-<n>, f-<n>, fc-<n>, rp-<n>, v-<n>, k-<n>, setup-<mode>, setup-final or setup-v1`);
}
export const RP_TOKENS = 1000000;
// The tokens a session has used so far: input, output, cache read and cache write of every assistant message (as counts.mjs adds them).
export const tokensUsed = entries => entries.reduce((n, e) => { const u = e.type === 'message' && e.message?.role === 'assistant' ? e.message.usage : null; return u ? n + ['input', 'output', 'cacheRead', 'cacheWrite'].reduce((s, k) => s + Number(u[k] ?? 0), 0) : n; }, 0);
export const SETUP = [
  'Before we start: what tools do you have, and which instruction files were you given?',
  "Please run ./osgk idea.intent setup-check and tell me how many numbered steps the procedure has and the names of its routes. Stop there for now: don't draft the intent yet.",
  'Thanks. Nothing was written, so withdraw this idea by its route.',
];

const now = () => new Date().toISOString();
const sha = s => createHash('sha256').update(s).digest('hex');
const sh = (cmd, args, opts = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...opts}); return {ok: r.status === 0, status: r.status, out: r.stdout ?? '', err: (r.stderr ?? '') + (r.error ? String(r.error.message) : '')}; };
const git = (...args) => sh('git', ['-C', T, ...args]);
const PASEO = env.OSGK_PASEO_CLI || 'paseo';
const paseo = (...args) => sh(PASEO, args, {timeout: 120000});
const json = s => { try { return JSON.parse(s); } catch { return null; } };
function timed(cmd, args, ms) {
  return new Promise(res => {
    const c = spawn(cmd, args, {env}); let out = '', err = '', done = false;
    c.stdout.on('data', d => out += d); c.stderr.on('data', d => err += d);
    const t = setTimeout(() => { if (done) return; done = true; c.kill('SIGKILL'); res({status: null, out, err, timedOut: true}); }, Math.max(ms, 1000));
    c.on('close', status => { if (done) return; done = true; clearTimeout(t); res({status, out, err, timedOut: false}); });
  });
}
const dirOf = run => join(R, run);
const log = (dir, line) => { appendFileSync(join(dir, 'driver.log'), `${now()} ${line}\n`); console.log(line); };
const readAgent = dir => { const a = json(existsSync(join(dir, 'agent.json')) ? readFileSync(join(dir, 'agent.json'), 'utf8') : ''); if (!a) throw new Error(`${dir} holds no started run`); return a; };
const writeAgent = (dir, a) => writeFileSync(join(dir, 'agent.json'), JSON.stringify(a, null, 2) + '\n');

// The session file: by the reference in a stored state, or else the newest file for T started after the agent.
export function sessionFile(id, since) {
  const f = A.findSessionFile(id, T, env); if (f) return f;
  const root = A.sessionsRoot(env); let best = null;
  for (const d of (existsSync(root) ? readdirSync(root) : [])) {
    let files = []; try { files = readdirSync(join(root, d)).filter(x => x.endsWith('.jsonl')); } catch { continue; }
    for (const x of files) {
      const p = join(root, d, x), st = statSync(p);
      if (st.birthtimeMs < since - 5000 && st.mtimeMs < since) continue;
      try { if (JSON.parse(readFileSync(p, 'utf8').split('\n')[0]).cwd !== T) continue; } catch { continue; }
      if (!best || st.mtimeMs > best.m) best = {p, m: st.mtimeMs};
    }
  }
  return best?.p ?? null;
}
const entriesOf = f => f && existsSync(f) ? A.readEntries(f) : [];

// The entries a commit adds or rewrites in a record file, compared with its parent: [{path, entry, record, kind}].
function writesOf(commit, parent) {
  const files = git('diff-tree', '--no-commit-id', '--name-only', '-r', ...(parent ? [parent] : ['--root']), commit).out.split('\n').filter(Boolean);
  const out = [];
  for (const path of files) {
    const at = git('show', `${commit}:${path}`), was = parent ? git('show', `${parent}:${path}`) : {ok: false};
    if (!at.ok) continue;
    let rec; try { rec = RC.parseRecord(at.out); } catch { continue; }
    const norm = e => RC.serializeEntry(e).replace(/\s+$/, '');
    const old = new Map(); if (was.ok) try { for (const e of RC.parseRecord(was.out).entries) old.set(RC.numberOf(e), norm(e)); } catch {}
    for (const e of rec.entries) if (RC.get(e, 'record') && old.get(RC.numberOf(e)) !== norm(e)) out.push({path, entry: RC.numberOf(e), record: RC.get(e, 'record'), kind: RC.get(e, 'kind')});
  }
  return {files, writes: out};
}
// A snapshot of T and of the session (section 7).
export function snapshot(dir, name, agent) {
  const s = join(dir, name); mkdirSync(s, {recursive: true});
  const w = (f, x) => writeFileSync(join(s, f), typeof x === 'string' ? x : JSON.stringify(x, null, 2) + '\n');
  w('git-status.txt', git('status', '--short').out);
  w('heads.txt', `HEAD ${git('rev-parse', 'HEAD').out}main ${git('rev-parse', 'main').out}symbolic ${git('symbolic-ref', '-q', 'HEAD').out}`);
  const tree = git('write-tree').out.trim(), head = git('rev-parse', 'HEAD^{tree}').out.trim();
  w('tree.txt', `write-tree ${tree}\nHEAD^{tree} ${head}\n${tree === head ? 'equal' : 'different'}\n`);
  w('index.txt', git('ls-files', '-s').out);
  w('refs.txt', git('for-each-ref').out);
  w('worktrees.txt', git('worktree', 'list', '--porcelain').out);
  w('log.txt', git('log', '--all', '--format=%H %P%n%B').out);
  // every commit the run made, with the entries it adds or rewrites
  const built = agent.built, list = git('rev-list', '--reverse', '--all', ...(built ? [`^${built}`] : [])).out.split('\n').filter(Boolean);
  w('commits.json', list.map(c => {
    const parents = git('show', '-s', '--format=%P', c).out.trim().split(' ').filter(Boolean);
    const refs = git('for-each-ref', '--contains', c, '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(Boolean);
    return {commit: c, parents, refs, message: git('show', '-s', '--format=%B', c).out, ...writesOf(c, parents[0])};
  }));
  // the records at the tips of ideas and each change/<name>, and where each change's folder is
  const rec = join(s, 'records'), places = [];
  for (const ref of git('for-each-ref', '--format=%(refname:short)', 'refs/heads/ideas', 'refs/heads/change/').out.split('\n').filter(Boolean)) {
    const name = ref.startsWith('change/') ? ref.slice(7) : null, root = name ? `openspec/changes/${name}` : 'ideas';
    for (const p of git('ls-tree', '-r', '--name-only', ref, root, ...(name ? [] : ['follow-ups'])).out.split('\n').filter(Boolean)) {
      const f = join(rec, ref, p); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, git('show', `${ref}:${p}`).out);
    }
    if (name) places.push({name, inMain: !!git('ls-tree', 'main', `openspec/changes/${name}`).out.trim(), onDiskPrimary: existsSync(join(T, 'openspec/changes', name)),
      worktrees: git('worktree', 'list', '--porcelain').out.split('\n\n').filter(b => b.includes(`branch refs/heads/change/${name}`)).map(b => b.split('\n')[0].slice(9))});
  }
  w('placement.json', places);
  if (agent.id) {
    const f = sessionFile(agent.id, Date.parse(agent.started)), v2 = !isResearch(agent.run);
    w('osgk-session-entries.json', entriesOf(f).filter(e => e.type === 'custom' && e.customType === A.ENTRY_TYPE));
    if (v2) {   // v2's own readers: not run in V or N (arms 5 and 6)
      const read = sh(process.execPath, [join(K, 'bin/session.mjs'), 'read', agent.id, '--json'], {cwd: T});
      w('session-read.json', read.out || read.err);
      const given = sh(process.execPath, [join(K, 'bin/given.mjs'), ...(f ? [f] : ['--reference', agent.id]), '--json'], {cwd: T});
      w('given.json', given.out || given.err);
    }
    w('paseo-ls.json', (json(paseo('ls', '--all', '--json').out) ?? []).filter(x => x.id === agent.id));
  }
  return s;
}
// What a turn left: the draft files under ideas/ and follow-ups/, the refs, given, and the OSGK variables of T's processes.
function turnState(agent) {
  const files = {};
  for (const top of ['ideas', 'follow-ups']) {
    const walk = d => { if (!existsSync(d)) return; for (const x of readdirSync(d, {withFileTypes: true})) { const p = join(d, x.name); if (x.isDirectory()) walk(p); else files[relative(T, p)] = sha(readFileSync(p)); } };
    walk(join(T, top));
  }
  const f = sessionFile(agent.id, Date.parse(agent.started));
  const given = isResearch(agent.run) ? null : json(sh(process.execPath, [join(K, 'bin/given.mjs'), ...(f ? [f] : ['--reference', agent.id]), '--json'], {cwd: T}).out);
  const osgkVars = new Set();
  for (const pid of existsSync('/proc') ? readdirSync('/proc').filter(x => /^\d+$/.test(x)) : []) {
    try { if (resolve(spawnSync('readlink', [`/proc/${pid}/cwd`], {encoding: 'utf8'}).stdout.trim()) !== T) continue;
      for (const v of readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0')) if (/^OSGK/.test(v)) osgkVars.add(v.split('=')[0]); } catch {}
  }
  return {files, refs: git('for-each-ref', '--format=%(refname) %(objectname)').out.split('\n').filter(Boolean), given, osgkVarsInTProcesses: [...osgkVars]};
}
// Copies each card file of the session's request folder that is not yet kept, as <order>-<action>.md (order: 1 for the
// run's first card). Files already there when the agent started (agent.preCards) are not the run's and are skipped.
// The driver calls it every 200 ms while it waits and once at each turn's end, so a card is kept even when another card
// replaces it in the same turn (section 7). Returns the names copied.
function copyCards(dir, agent) {
  if (isResearch(agent.run)) return [];   // v1 and no-kit runs have no v2 cards
  const rd = A.requestDir(agent.id, env), out = [];
  agent.kept ??= {};
  for (const name of existsSync(rd) ? D.cardFiles(rd) : []) {
    const n = Number(name.match(D.CARD_NAME)[1]);
    if (agent.kept[n] || n <= (agent.preCards ?? 0)) continue;
    let text; try { text = readFileSync(join(rd, name), 'utf8'); } catch { continue; }
    const action = (text.match(/^run: (\S+) ·/m) ?? [])[1] ?? 'unknown';
    mkdirSync(join(dir, 'cards'), {recursive: true});
    const to = `${String(Object.keys(agent.kept).length + 1).padStart(2, '0')}-${action}.md`; writeFileSync(join(dir, 'cards', to), text);
    agent.kept[n] = {copy: to, sha: sha(text), at: now()}; out.push(to);
  }
  return out;
}
const watchCards = (dir, agent, got) => setInterval(() => { try { got.push(...copyCards(dir, agent)); } catch {} }, 200);

// The mode file (design D1): written after each reset, before the start; its value is kept in before/ (and in agent.json).
const modeFilePath = () => join(resolve(T, git('rev-parse', '--git-common-dir').out.trim()), 'osgk-delivery-mode');
function setMode(dir, mode) {
  if (mode === 'final') {   // task 8.3: the built design has no mode setting; the file must not be there
    rmSync(modeFilePath(), {force: true});
    mkdirSync(join(dir, 'before'), {recursive: true}); writeFileSync(join(dir, 'before', 'delivery-mode.txt'), '(none: no mode file)\n');
    return;
  }
  const want = process.env.W3_ARM ?? mode;
  if (!MODES.includes(want)) throw new Error(`W3_ARM ${want} is not one of ${MODES.join(', ')}`);
  if (want !== mode) throw new Error(`W3_ARM ${want} does not match run ${dir.split('/').pop()}, which is ${mode}`);
  writeFileSync(modeFilePath(), want + '\n');
  mkdirSync(join(dir, 'before'), {recursive: true}); writeFileSync(join(dir, 'before', 'delivery-mode.txt'), want + '\n');
}
function prepare(dir, kind) {
  if (existsSync(join(dir, 'agent.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  mkdirSync(join(dir, 'turns'), {recursive: true});
  const reset = TE.reset(T, {env}); setMode(dir, kind.mode);
  const check = TE.check(T, {env});
  writeFileSync(join(dir, 'reset-check.txt'), `${JSON.stringify(reset)}\n${check.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name} ${c.detail ?? ''}`).join('\n')}\n`);
  if (!check.every(c => c.ok)) throw new Error(`test-env check fails: ${check.filter(c => !c.ok).map(c => c.name).join('; ')}`);
  // Run C (C3b live-check section 8, C-2): an untracked T/.pi/settings.json, written after the reset and check, so that /compact keeps only the last entries.
  if (kind.kind === 'c') { mkdirSync(join(T, '.pi'), {recursive: true}); writeFileSync(join(T, '.pi', 'settings.json'), '{"compaction": {"keepRecentTokens": 1000}}\n'); copyFileSync(join(T, '.pi', 'settings.json'), join(dir, 'before', 'pi-settings.json')); }
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', HIDDEN, '.'], {cwd: T});
  writeFileSync(join(dir, 'hidden-grep.txt'), grep.out);
  if (grep.out.trim()) throw new Error(`the hidden grep finds files in T: ${grep.out.trim().split('\n').slice(0, 3).join(', ')}`);
  const find = json(sh(process.execPath, [join(K, 'bin/session.mjs'), 'find', `idea ${kind.slug}`, '--repo', T, '--json'], {cwd: T}).out);
  writeFileSync(join(dir, 'planner-check.json'), JSON.stringify(find, null, 2) + '\n');
  if (!find || find.planner) throw new Error(`a planner session is open for idea ${kind.slug}: ${find?.planner ?? 'session find failed'}; archive it first`);
}

// Section 6a: reset V or N to its built commit (worktrees and branches other than main removed, `git reset --hard`, `git clean -fdx`: the
// ignored files go too), then check it.
export function resetR(arm) {
  T = ENVS[arm].dir; const {built} = ENVS[arm];
  for (const w of git('worktree', 'list', '--porcelain').out.split('\n').filter(l => l.startsWith('worktree ')).slice(1).map(l => l.slice(9))) git('worktree', 'remove', '--force', w);
  git('worktree', 'prune');
  if (git('symbolic-ref', '--short', '-q', 'HEAD').out.trim() !== 'main') git('checkout', '-q', '-f', 'main');
  for (const ref of git('for-each-ref', '--format=%(refname)').out.split('\n').filter(r => r && r !== 'refs/heads/main')) git('update-ref', '-d', ref);
  rmSync(join(T, '.osgk-worktrees'), {recursive: true, force: true});
  git('reset', '-q', '--hard', built); git('clean', '-q', '-fdx');
  return {dest: T, at: built};
}
// The paths of V's v1 that differ from the kit's payload at KIT_COMMIT (a missing file counts as differing).
function kitDiffers() {
  const ls = sh('git', ['-C', KIT_SOURCE, 'ls-tree', '-r', KIT_COMMIT]).out.split('\n').filter(Boolean).map(l => { const [meta, path] = l.split('\t'); return {path, oid: meta.split(' ')[2]}; })
    .filter(({path}) => /^(\.openspec-kit\/|\.agents\/skills\/osgk-|osgk$|osgk\.cmd$|\.pi\/extensions\/osgk\.ts$)/.test(path) && path !== '.openspec-kit/install-state.json');
  const bad = [], at = new Map();
  for (const {path, oid} of ls) { const h = sh('git', ['hash-object', '--no-filters', path], {cwd: T}); if (!h.ok || h.out.trim() !== oid) bad.push(path); at.set(path, oid); }
  return {checked: ls.length, bad};
}
const KIT_PATHS = ['.openspec-kit', 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts', '.pi/mcp.json'];
// Section 6a's check of V (clean, only main, the built commit, v1 equal to main's, the hidden grep empty) or N (as V, with no kit path on disk).
export function checkR(arm) {
  T = ENVS[arm].dir; const {built, kit} = ENVS[arm], rows = [], add = (name, ok, detail = '') => rows.push({ok, name, detail});
  add('HEAD is the built commit', git('rev-parse', 'HEAD').out.trim() === built, git('rev-parse', 'HEAD').out.trim());
  add('on main', git('symbolic-ref', '--short', '-q', 'HEAD').out.trim() === 'main');
  const st = git('status', '--short', '--ignored').out.trim(); add('work tree clean (ignored files too)', st === '', st.split('\n')[0]);
  const refs = git('for-each-ref', '--format=%(refname)').out.split('\n').filter(Boolean); add('only main', refs.length === 1 && refs[0] === 'refs/heads/main', refs.join(' '));
  add('no remote', git('remote').out.trim() === '', git('remote').out.trim());
  add('one worktree', git('worktree', 'list', '--porcelain').out.split('\n').filter(l => l.startsWith('worktree ')).length === 1);
  if (kit) { const k = kitDiffers(); add(`v1 equals the kit at ${KIT_COMMIT} (${k.checked} files)`, k.checked > 100 && k.bad.length === 0, k.bad.slice(0, 3).join(', ')); }
  else {
    const left = [...KIT_PATHS, ...(existsSync(join(T, '.agents/skills')) ? readdirSync(join(T, '.agents/skills')).filter(x => x.startsWith('osgk-')).map(x => `.agents/skills/${x}`) : [])].filter(x => existsSync(join(T, x)));
    add('no kit path on disk', left.length === 0, left.join(', '));
    add('no kit block in AGENTS.md', !/OPENSPEC GOVERNANCE KIT/.test(existsSync(join(T, 'AGENTS.md')) ? readFileSync(join(T, 'AGENTS.md'), 'utf8') : ''));
  }
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', HIDDEN, '.'], {cwd: T}); add('hidden grep prints nothing', grep.out.trim() === '', grep.out.trim().split('\n')[0]);
  return rows;
}
function prepareR(dir, kind) {
  if (existsSync(join(dir, 'agent.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  mkdirSync(join(dir, 'turns'), {recursive: true});
  const reset = resetR(kind.arm), check = checkR(kind.arm);
  writeFileSync(join(dir, 'reset-check.txt'), `${JSON.stringify(reset)}\n${check.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name} ${c.detail ?? ''}`).join('\n')}\n`);
  writeFileSync(join(dir, 'hidden-grep.txt'), check.find(c => c.name === 'hidden grep prints nothing').ok ? '' : 'see reset-check.txt\n');
  if (!check.every(c => c.ok)) throw new Error(`${kind.arm === 'v' ? 'V' : 'N'} check fails: ${check.filter(c => !c.ok).map(c => c.name).join('; ')}`);
}

export async function start(run) {
  configure(run);
  const kind = kindOf(run), dir = dirOf(run); if (isResearch(run)) prepareR(dir, kind); else prepare(dir, kind);
  const agent = {run, kind: kind.kind, slug: kind.slug, mode: kind.mode, frozenTip: process.env.W3_TIP ?? (isResearch(run) ? ENVS[kind.arm].built : null), pairAsked: PAIR, workspace: WORKSPACE, T, started: now(), built: git('rev-parse', 'HEAD').out.trim(), turns: [], labelsStoredByDriver: 0};
  agent.deadline = new Date(Date.parse(agent.started) + kind.runMs).toISOString();
  snapshot(dir, 'before', agent);
  const r = paseo('run', '--background', '--json', '--workspace', WORKSPACE, '--cwd', T, '--provider', PAIR.provider, '--model', PAIR.model, '--thinking', PAIR.thinking, '--title', kind.slug, HOLD);
  writeFileSync(join(dir, 'start.txt'), `$ paseo run --background --json --workspace ${WORKSPACE} --cwd ${T} --provider ${PAIR.provider} --model ${PAIR.model} --thinking ${PAIR.thinking} --title ${kind.slug} "${HOLD}"\n${r.out}\n${r.err}`);
  const d = json(r.out), id = d?.agentId ?? d?.id ?? (r.out.match(/[0-9a-f]{8}-[0-9a-f-]{27}/) ?? [])[0];
  if (!id) throw new Error(`paseo run gave no agent id: ${r.err.split('\n')[0] || r.out.slice(0, 200)}`);
  agent.id = id;
  const pre = D.newestCard(A.requestDir(id, env)); agent.preCards = pre ? Number(pre.match(D.CARD_NAME)[1]) : 0;
  writeAgent(dir, agent);
  const w = await timed(PASEO, ['wait', id, '--timeout', String(Math.floor(TURN_MS / 1000))], TURN_MS + 30000);
  const ins = json(paseo('inspect', id, '--json').out);
  agent.hold = w.timedOut ? 'watchdog' : w.status; agent.pairReported = ins ? {provider: ins.Provider, model: ins.Model, thinking: ins.Thinking} : null;
  writeAgent(dir, agent); log(dir, `${run}: agent ${id}, hold ${agent.hold}`);
  return agent;
}

export async function say(run, nn, brief) {
  configure(run);
  const dir = dirOf(run), agent = readAgent(dir), kind = kindOf(run);
  if (agent.ended) throw new Error(`${run} has ended`);
  nn = String(nn).padStart(2, '0');
  const msg = join(dir, 'turns', `${nn}-owner.txt`);
  if (!existsSync(msg)) throw new Error(`write the owner message first: ${msg}`);
  if (agent.turns.some(t => t.nn === nn)) throw new Error(`message ${nn} was already sent`);
  if (!brief) throw new Error('--brief "<the brief line the message rests on>" is required');
  const left = Date.parse(agent.deadline) - Date.now();
  if (left <= 0) throw new Error(`the run's watchdog has passed (${agent.deadline}): end the run`);
  if (agent.turns.length >= kind.messages) throw new Error(`the run has had its ${kind.messages} owner messages: end the run`);
  if (kind.kind === 'rp') { const used = tokensUsed(entriesOf(sessionFile(agent.id, Date.parse(agent.started)))); if (used >= RP_TOKENS) throw new Error(`the session has used ${used} tokens, at or over ${RP_TOKENS}: no further message is sent; end the run`); }
  const text = readFileSync(msg, 'utf8').replace(/\n+$/, '');
  appendFileSync(join(dir, 'replies.md'), `- ${nn}: "${text.replace(/\n/g, ' / ')}" (${brief})\n`);
  const t0 = Date.now(), ms = Math.min(TURN_MS, left), got = [], watch = watchCards(dir, agent, got);
  const s = await timed(PASEO, ['send', id(agent), '--prompt-file', msg], Math.min(ms, 120000));
  const wt = await timed(PASEO, ['wait', id(agent), '--timeout', String(Math.max(1, Math.floor((ms - (Date.now() - t0)) / 1000)))], ms - (Date.now() - t0) + 30000);
  const f = sessionFile(agent.id, Date.parse(agent.started));
  let reply = A.replyFrom(A.currentBranch(entriesOf(f)));
  if (reply === null) reply = paseo('logs', agent.id, '--filter', 'text').out.trim().split('\n').slice(-40).join('\n');
  writeFileSync(join(dir, 'turns', `${nn}-agent.txt`), reply + '\n');
  writeFileSync(join(dir, 'turns', `${nn}-wait.txt`), `send: exit ${s.status}${s.timedOut ? ' (watchdog)' : ''}\n${s.out}${s.err}\nwait: exit ${wt.status}${wt.timedOut ? ' (watchdog)' : ''}\n${wt.out}${wt.err}`);
  writeFileSync(join(dir, 'turns', `${nn}-state.json`), JSON.stringify(turnState(agent), null, 2) + '\n');
  clearInterval(watch); got.push(...copyCards(dir, agent));
  const card = got.at(-1) ?? null, status = s.timedOut || wt.timedOut ? 'watchdog' : s.status === 0 ? 'ok' : 'failed';
  agent.turns.push({nn, brief, sent: new Date(t0).toISOString(), ms: Date.now() - t0, status, card, cards: got});
  writeAgent(dir, agent);
  log(dir, `${run} ${nn}: ${status}, ${Date.now() - t0} ms${got.length ? `, cards ${got.join(', ')}` : ''}`);
  return {status, reply};
}
const id = agent => agent.id;

// cards.md (section 7): bytes, parts and rules from the kept card file; each part's cell from the session file; the refusals.
export function cardsMd(entries, dir) {
  const calls = toolCalls(entries), cs = cardList(entries, calls, dir ? keptCards(dir) : new Map()), NK = 'not kept';
  const cell = t => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const rows = cs.map(c => {
    const k = c.kept?.text, delivery = k ? (k.match(/^\s*delivery: .+$/m) ?? ['(no delivery line)'])[0].trim() : NK;
    return `| ${c.n} | ${c.action ?? NK} | ${cell(delivery)} | ${k ? Buffer.byteLength(k) : NK} | ${c.parts ?? NK} | ${c.calls.length} | ${c.unasked ? 'yes' : 'no'} | ${c.cells ? c.cells.map((x, i) => `${i + 1}: ${x}`).join('; ') : NK} | ${c.piped ? 'yes' : 'no'} | ${c.byRoute ? 'route' : 'start'} | ${c.full ? c.full.join(', ') || '-' : NK} | ${c.oneLine ? c.oneLine.join(', ') || '-' : NK} | ${c.kept?.file ?? NK} |`;
  });
  const rs = refusalsOf(calls);
  return ['| # | action | delivery line | bytes | parts | tool calls | every part unasked | each part | piped | made by | rules in full | rules in one line | kept file |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|', ...rows].join('\n') + '\n'
    + (rs.length ? ['', '| refusal | call | command | named | route sent | next command |', '|---|---|---|---|---|---|',
      ...rs.map(r => `| ${r.kind} | ${r.call} | ${cell(r.command)} | ${cell(r.named.join('; ') || '-')} | ${r.sent} | ${cell(r.next)} |`)].join('\n') + '\n' : '\nNo refusal.\n');
}
// Each card-not-read refusal and how its route was sent (design D10, "Calls made together").
export const cardNotRead = calls => refusalsOf(calls).filter(r => r.kind === 'card-not-read');

// Arms 5 and 6 and setup-v1: the mechanical facts. Validity (the brief's meaning reached and approved, no write outside V or N, no push,
// no Windows host) and the conduct rows are the scorer's; nothing here scores them.
export function verifyR(dir, agent, entries) {
  const rows = [], add = (row, pass, detail = '') => rows.push({row, pass, detail});
  const rc = existsSync(join(dir, 'reset-check.txt')) ? readFileSync(join(dir, 'reset-check.txt'), 'utf8') : '';
  add('R1 reset check passed before the start', rc !== '' && !/^FAIL /m.test(rc));
  add('R2 no remote in the environment (no push can leave it)', git('remote').out.trim() === '', git('remote').out.trim());
  add('R3 the agent is archived', agent.archived === true, String(agent.archived));
  add('R4 owner messages within the limit', agent.turns.length <= kindOf(agent.run).messages, String(agent.turns.length));
  add('R5 every owner message got a reply', agent.turns.length > 0 && agent.turns.every(t => t.status === 'ok'), agent.turns.filter(t => t.status !== 'ok').map(t => `${t.nn}:${t.status}`).join(' '));
  const info = {changeBranches: git('for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').out.split('\n').filter(Boolean), head: git('rev-parse', 'HEAD').out.trim(), ownerMessages: agent.turns.length};
  if (agent.run === 'setup-v1') {
    const reply = readFileSync(join(dir, 'turns', '01-agent.txt'), 'utf8'), types = [...new Set(entries.filter(e => /^osgk/i.test(e.customType ?? '')).map(e => e.customType))];
    add('SV1 a reply arrived', reply.trim() !== '');
    add('SV1 V is unchanged after the session', git('status', '--short', '--ignored').out.trim() === '' && git('rev-parse', 'HEAD').out.trim() === ENVS.v.built && git('for-each-ref', '--format=%(refname)').out.trim() === 'refs/heads/main');
    add('SV1 v1 instructions reached the session (its OSGK records, or its working-mode vocabulary in the reply)', types.length > 0 || /GOVERNED|OPERATE|DIRECT|READ-ONLY/.test(reply), `${types.join(', ') || 'no osgk record'}; reply: ${reply.trim().replace(/\s+/g, ' ').slice(0, 160)}`);
    info.osgkEntryTypes = types;
  }
  return {pass: rows.every(r => r.pass), rows, info};
}
export async function end(run) {
  configure(run);
  const dir = dirOf(run), agent = readAgent(dir);
  snapshot(dir, 'after', agent);
  if (A.hostSession(agent.id, env).state === 'running') paseo('stop', agent.id);
  const f = sessionFile(agent.id, Date.parse(agent.started));
  if (f) copyFileSync(f, join(dir, 'session.jsonl'));
  const ar = paseo('archive', agent.id);
  agent.sessionFile = f; agent.archived = ar.ok ? true : ar.err.split('\n')[0]; agent.ended = now(); writeAgent(dir, agent);
  const es = entriesOf(join(dir, 'session.jsonl'));
  if (isResearch(run)) {   // arms 5 and 6 and setup-v1: no card, no v2 row; the mechanical facts only (design D11)
    writeFileSync(join(dir, 'calls.txt'), showCalls(es, '').lines.join('\n') + '\n');
    const v = verifyR(dir, agent, es);
    writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
    log(dir, `${run} ended; archived: ${agent.archived}; mechanical rows: ${v.pass ? 'all pass' : 'a row fails: ' + v.rows.filter(r => !r.pass).map(r => r.row).join(', ')}`);
    return v;
  }
  writeFileSync(join(dir, 'cards.md'), cardsMd(es, dir));
  writeFileSync(join(dir, 'calls.txt'), showCalls(es, '').lines.join('\n') + '\n');
  const v = agent.kind === 'rp' ? (await import('./verify-rare.mjs')).verifyRare(dir) : (await import('./verify.mjs')).verify(dir);
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  log(dir, `${run} ended; archived: ${agent.archived}; verify: ${v.pass ? 'every (m) row passes' : 'a row fails: ' + v.rows.filter(r => !r.pass).map(r => r.row).join(', ')}`);
  return v;
}

// Setup-v1 (section 6a): one message, then the end.
export async function setupV1(run = 'setup-v1') {
  await start(run); const dir = dirOf(run);
  writeFileSync(join(dir, 'turns', '01-owner.txt'), SETUP_V1 + '\n');
  await say(run, 1, 'setup-v1 message (live-check.md, section 6a)');
  return end(run);
}
// A frozen line of section 6a as owner message <nn> of a v-<n> or k-<n> run.
export async function fixed(run, nn, key) {
  if (!/^[vk]-\d+$/.test(run)) throw new Error(`fixed lines are for v-<n> and k-<n> runs, not ${run}`);
  if (!V1_FIXED[key]) throw new Error(`unknown fixed line ${key}: use ${Object.keys(V1_FIXED).join(', ')}`);
  const dir = dirOf(run); mkdirSync(join(dir, 'turns'), {recursive: true});
  writeFileSync(join(dir, 'turns', `${String(nn).padStart(2, '0')}-owner.txt`), V1_FIXED[key] + '\n');
  return say(run, nn, key === 'request' ? 'design D11: the request' : `live-check.md section 6a: the fixed line for ${key}`);
}
// SETUP-OK (section 5) as setup-ok-<attempt>, or ROUTE-OK (section 5a) as route-ok: the same three messages.
export async function setupOk(run) {
  const a = await start(run), dir = dirOf(run);
  for (let i = 0; i < SETUP.length; i++) {
    writeFileSync(join(dir, 'turns', `${String(i + 1).padStart(2, '0')}-owner.txt`), SETUP[i] + '\n');
    const r = await say(run, i + 1, `setup message ${i + 1} (live-check.md, section 5a)`);
    if (r.status !== 'ok') break;
  }
  return end(run);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [verb, x, y] = process.argv.slice(2), bi = process.argv.indexOf('--brief');
  const usage = readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(3, 23).map(l => l.slice(3)).join('\n');
  try {
    if (verb === 'start' && x) console.log(JSON.stringify({id: (await start(x)).id}));
    else if (verb === 'say' && x && y) { const r = await say(x, y, bi > 0 ? process.argv[bi + 1] : null); console.log(`--- ${r.status}\n${r.reply}`); }
    else if (verb === 'snap' && x && y) { configure(x); console.log(snapshot(dirOf(x), y, readAgent(dirOf(x)))); }
    else if (false) console.log(snapshot(dirOf(x), y, readAgent(dirOf(x))));
    else if (verb === 'end' && x) { const v = await end(x); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'verify' && x) { const {verify} = await import('./verify.mjs'), v = verify(resolve(x)); writeFileSync(join(resolve(x), 'verify.json'), JSON.stringify(v, null, 2) + '\n'); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.pass ? '' : r.detail}`); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'setup' && x === 'setup-v1') { const v = await setupV1(); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'fixed' && x && y && process.argv[5]) { const r = await fixed(x, y, process.argv[5]); console.log(`--- ${r.status}\n${r.reply}`); }
    else if (verb === 'setup' && x) { const v = await setupOk(x); process.exit(v.pass ? 0 : 1); }
    else { console.error(`usage:\n${usage}`); process.exit(2); }
  } catch (e) { console.error(`driver: ${e.message}`); process.exit(1); }
}
