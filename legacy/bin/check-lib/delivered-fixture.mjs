// The delivered-change fixture builder shared by check-execute and check-complete (C6 design D11): a scratch repository with
// change/<name> carried to `plan passed`, the fake OpenSpec CLI, and stand-in planner and executor sessions. A test-only library:
// kept out of bin/lib, whose modules name no harness (D13), since its stand-in sessions set the harness's variables. Importing it runs nothing; `deliveredFixtures(TMP)` makes every file under TMP, which the caller removes.
import {mkdirSync, writeFileSync, readFileSync, chmodSync, readdirSync, appendFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join, dirname} from 'node:path';
import * as A from '../lib/session-adapter.mjs';
import * as D from '../lib/delivery.mjs';
import * as AC from '../action.mjs';

// A fixture CLI runs under the same node as the check, so it needs no `node` on PATH (design D4: every group builds what
// it reads). A shebang that asked `env` for node broke wherever node is installed outside the default PATH.
const SHEBANG = `#!${process.execPath}`;

export function deliveredFixtures(TMP) {
  const GENV = {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
  const G = (repo, args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: GENV});
  const nextSession = () => ++sessionsMade;
  // ---- the fake OpenSpec CLI: answers from a JSON file beside it ({version, status, apply, fail}); each call logged.
  function fakeOpenspec(dir, cfg = {}) {
    mkdirSync(dir, {recursive: true});
    const data = join(dir, 'openspec.json'), bin = join(dir, 'openspec'), log = join(dir, 'calls.log');
    writeFileSync(data, JSON.stringify({version: '1.14.1', status: {}, list: {changes: []}, apply: {}, fail: {}, ...cfg}));
    writeFileSync(bin, `${SHEBANG}
  const fs=require('fs');const a=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
  fs.appendFileSync(${JSON.stringify(log)},a.join(' ')+'\\n');
  if(d.fail&&d.fail[a[0]]){console.error(d.fail[a[0]]);process.exit(1)}
  if(a[0]==='--version'){console.log(d.version);process.exit(0)}
  if(a[0]==='list'){console.log(JSON.stringify(d.list));process.exit(0)}
  if(a[0]==='status'){const n=a[a.indexOf('--change')+1];const s=d.status[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
  if(a[0]==='instructions'){const n=a[a.indexOf('--change')+1];const s=d.apply[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
  process.exit(2);
  `);
    chmodSync(bin, 0o755);
    return {bin, data, log, set: c => writeFileSync(data, JSON.stringify({...JSON.parse(readFileSync(data, 'utf8')), ...c}))};
  }

  // ---- the fixture builder: a scratch repository with change/<name> in its worktree, carried to `plan passed`:
  // the approval commit (meaning written: proposal, design, the origin entry), the plan commit (plan written, with its
  // readiness trailer) and the plan-passed commit (the review.planning review entry). The fake CLI's status and apply answers
  // follow tasks.md. Returns {repo, wt, F, name, os, env, ap, plan, passed, tasks, commit, deliver, revise, review}.
  const TASKS = '# Tasks\n\n## 1. Work\n\n- [ ] 1.1 Change a. Proof: node -e 1. Depends on: none. Independent: yes.\n- [ ] 1.2 Change b. Proof: node -e 1. Depends on: none. Independent: yes.\n- [ ] 1.3 Document it. Proof: the README names it. Depends on: 1.1, 1.2.\n';
  const head = (n, kind, action, route, extra = '') => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: NAME\naction: ${action}\nroute: ${route}\ndate: 2026-11-23\nsession: s-${n}\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: ${kind} ${n}\n${extra}`;
  const ORIGIN = name => `# Change ledger · change ${name}\n\n---\n\n${head(1, 'origin', 'change.propose', 'meaning written', 'idea: one\nitem: none\n').replace('NAME', name).replace('authority: none needed', 'authority: Approve')}\n## Planning only\nnone\n`;
  const REVIEW = (name, n, action, route, reviewed, extra = '', lines = '') => `\n---\n\n${head(n, 'review', action, route, `subject: specs and tasks\ncoverage: new\nrigor: Verification\nresult: pass\n${extra}of: change › tasks v1\n`).replace('NAME', name)}\n## Coverage and rigor\nreviewed commit: ${reviewed}\nbaseline: ${reviewed}\n\n## Isolation\nnone\n\n## Lines\n${lines}\n## Limitations\nnone\n`;
  const EVIDENCE = (name, n, task, {outcome = 'done', verification = 'pass: proof rerun', action = 'execute.worker', route = 'return'} = {}) => `\n---\n\n${head(n, 'evidence', action, route, `task: ${task}\noutcome: ${outcome}\n`).replace('NAME', name)}\n## Number\nnone\n\n## Claim\ntask ${task}\n\n## Command or observation\nnode -e 1\n\n## Result\npassed\n\n## Path or commit\nnone\n\n## Limitation\nChoices: none\n\n## Verification\n${verification}\n`;
  const trailers = (from, route, name, extra = []) => `${route}\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\n${extra.map(l => l + '\n').join('')}Osgk-Target: change/${name}\n`;
  const statusOf = (wt, name) => ({changeName: name, schemaName: 'spec-driven', isPlanningComplete: true,
    artifactPaths: Object.fromEntries([['proposal', 'proposal.md'], ['design', 'design.md'], ['tasks', 'tasks.md']].map(([k, f]) => { const abs = join(wt, 'openspec/changes', name, f); return [k, {outputPath: f, resolvedOutputPath: abs, existingOutputPaths: [abs]}]; }))});
  let fixtures = 0;
  function scratchExecution({name = 'alpha', tasks = TASKS, design = '# Design\n\nFiles and state it may change: `a.txt`, `b.txt`, `README.md`, `done-body.md`.\n\n## Self-check\nChecked the design against the proposal.\n'} = {}) {
    const dir = join(TMP, `delivered-fx-${++fixtures}`), repo = join(dir, 'repo');
    mkdirSync(repo, {recursive: true});
    G(repo, ['init', '-q', '-b', 'main']); writeFileSync(join(repo, 'README.md'), 'scratch\n'); writeFileSync(join(repo, 'a.txt'), 'a\n'); writeFileSync(join(repo, 'b.txt'), 'b\n');
    G(repo, ['add', '.']); G(repo, ['commit', '-qm', 'base']);
    writeFileSync(join(repo, '.git/info/exclude'), '/.osgk-worktrees/\n/follow-ups/\n');
    const wt = join(repo, '.osgk-worktrees', name), F = join(wt, 'openspec/changes', name), rel = f => `openspec/changes/${name}/${f}`;
    G(repo, ['worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main']);
    mkdirSync(F, {recursive: true});
    const commit = (files, message) => {
      for (const [p, text] of Object.entries(files)) { const abs = join(wt, p); mkdirSync(dirname(abs), {recursive: true}); writeFileSync(abs, text); }
      G(wt, ['add', '-A']); G(wt, ['commit', '-qm', message, '--allow-empty']); return G(wt, ['rev-parse', 'HEAD']).trim();
    };
    const ledger = () => readFileSync(join(F, 'ledger.md'), 'utf8');
    let entries = 1;
    const ap = commit({[rel('proposal.md')]: '## Why\nBecause.\n', [rel('design.md')]: design, [rel('ledger.md')]: ORIGIN(name)}, trailers('change.propose', 'meaning written', name));
    const plan = commit({[rel('tasks.md')]: tasks}, trailers('change.write', 'plan written', name, ['Osgk-Readiness: pass']));
    const passed = commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.planning', 'plan passed', plan, 'execution-approved: yes\n')}, trailers('review.planning', 'plan passed', name));
    const os = fakeOpenspec(join(dir, 'os'));
    const boxes = text => text.split('\n').filter(l => /^\s*- \[( |x|X)\] /.test(l)), done = text => boxes(text).filter(l => /\[(x|X)\]/.test(l)).length;
    const sync = () => { const t = readFileSync(join(F, 'tasks.md'), 'utf8'); os.set({status: {[name]: statusOf(wt, name)}, apply: {[name]: {changeName: name, progress: {total: boxes(t).length, complete: done(t), remaining: boxes(t).length - done(t)}, tasks: []}}}); };
    sync();
    const fx = {dir, repo, wt, F, name, os, rel, ap, plan, passed, commit, ledger, sync, env: {OSGK_OPENSPEC_CLI: os.bin}};
    // An evidence entry for each named task, ticked, with the files it changed: the route `tasks done`'s commit.
    fx.deliver = (taskIds, files = {}) => {
      let t = readFileSync(join(F, 'tasks.md'), 'utf8'), l = ledger();
      for (const id of taskIds) { t = t.replace(`- [ ] ${id} `, `- [x] ${id} `); l += EVIDENCE(name, ++entries, id); }
      const c = commit({...files, [rel('tasks.md')]: t, [rel('ledger.md')]: l}, trailers('change.execute', 'tasks done', name)); sync(); return c;
    };
    // A revised plan: tasks.md rewritten by change.write, then passed again.
    fx.revise = newTasks => { const p = commit({[rel('tasks.md')]: newTasks}, trailers('change.write', 'plan written', name, ['Osgk-Readiness: pass']));
      const q = commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.planning', 'plan passed', p, 'execution-approved: yes\n')}, trailers('review.planning', 'plan passed', name)); sync(); return {plan: p, passed: q}; };
    // A review.delivery entry naming the delivery commit it reviewed, left by `route`.
    fx.review = (delivery, route = 'findings', lines = '') => commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.delivery', route, delivery, '', lines).replace('subject: specs and tasks', 'subject: implementation')}, trailers('review.delivery', route, name));
    fx.evidence = (task, o) => EVIDENCE(name, ++entries, task, o);
    return fx;
  }

  // ---- the stand-in session (check-actions' forms): a fixture session file with a stored state, and its request folder made ready
  function fixtureSession(dir, {cwd, reference, states = []}) {
    mkdirSync(dir, {recursive: true});
    const lines = [{type: 'session', version: 3, id: reference, timestamp: '2026-11-23T00:00:00.000Z', cwd}];
    let parent = null, n = 0;
    const add = e => { const i = `e${++n}`; lines.push({...e, id: i, parentId: parent}); parent = i; };
    add({type: 'message', message: {role: 'user', content: 'hello'}});
    for (const st of states) add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...st}});
    const file = join(dir, `2026-11-23T00-00-00-000Z_${reference}.jsonl`);
    writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
    return file;
  }
  let sessionsMade = 0;
  // A session in `fx`'s worktree with the label `label` and the profile `profile`: {env, me}.
  function session(fx, {label = {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'review.planning'}, profile = 'planner'} = {}) {
    const ref = `sess-x-${++sessionsMade}`, dir = join(TMP, `delivered-sessions-${sessionsMade}`);
    const env = {OSGK_OPENSPEC_CLI: fx.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd: fx.wt, reference: ref, states: label ? [{label, profile}] : []}), TMPDIR: join(TMP, 'labelled-tmp')};
    const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env)};
  }
  const none = () => ({planner: null, sessions: []});
  const startExec = (fx, s, o = {}) => { try { return AC.start({action: 'change.execute', slug: fx.name, cwd: o.cwd ?? fx.wt, env: s.env, me: s.me, find: o.find ?? none}); } catch (e) { return {error: e.message}; } };
  const cardOf = s => { const dir = A.requestDir(s.me.reference, s.env); return readFileSync(join(dir, D.newestCard(dir)), 'utf8'); };
  const runBlockOf = s => { const k = cardOf(s), i = k.indexOf('<!-- run block -->'); return k.slice(i, k.indexOf('\nroutes:', i)); };
  // What a refusal must leave unchanged: refs, HEAD, the index and worktree, and the session's request folder (its log).
  const unchanged = (fx, s) => JSON.stringify([G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(fx.wt, ['rev-parse', 'HEAD']), G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']), G(fx.wt, ['ls-files', '-s']),
    s ? readdirSync(A.requestDir(s.me.reference, s.env)).sort() : null, s ? readFileSync(s.env.PI_SESSION_FILE, 'utf8') : null]);

  function toolResult(file, text) {
    const lines = readFileSync(file, 'utf8').trimEnd().split('\n'), last = JSON.parse(lines.at(-1)), id = `tr${lines.length}`;
    appendFileSync(file, JSON.stringify({type: 'message', id, parentId: last.id ?? null, message: {role: 'toolResult', content: [{type: 'text', text}]}}) + '\n');
  }
  function readAll(s, action) {
    const dir = A.requestDir(s.me.reference, s.env), m = D.splitBodies(readFileSync(join(dir, D.newestCard(dir)), 'utf8')).length;
    for (let n = 1; n <= m; n++) toolResult(s.me.file ?? s.env.PI_SESSION_FILE, D.partOf(s.me.reference, n, action, s.env));
  }
  return {fakeOpenspec, TASKS, head, ORIGIN, REVIEW, EVIDENCE, trailers, statusOf, scratchExecution, fixtureSession, session, none, startExec, cardOf, runBlockOf, unchanged, toolResult, readAll, nextSession, G, GENV};
}
