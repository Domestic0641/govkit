#!/usr/bin/env node
// The command-failure scan of the live proof (change change-complete-and-review-dispose, design D12; task 12.2). It reads every
// session file of one run, R/<run>/sessions/*.jsonl (Pi's session format), and writes R/<run>/command-scan.json with one hit
// for each of these:
//   error      a tool result with isError: true;
//   failed     a bash result whose first six lines (its last three, for the exit) show a non-zero exit (`exit code`, `Command exited with code`), a K refusal
//              (`<code> (stop|retry-safe|owner-action|state|form):` at a line's start), `usage:`, `unknown option`,
//              `not found` or `permission denied`;
//   retry      the same command run again within three calls after an error or failed hit;
//   by-hand    a bash call that does by hand what an `osgk` command printed as the next step: `git commit`, `git merge`,
//              `git worktree remove`, `git branch -d|-D`, or an edit of `tasks.md` checkboxes, once a route or step command
//              was printed in the session.
// Reads outside the checkouts (task 7.4c, K1 item 7): a separate list, `outside`, in the same file: every bash call whose command names
// a path (absolute, `~/` or `$HOME/`) outside the run's checkout (run.json `T`: T or V), its worktrees (after/worktrees.txt, before/worktrees.txt,
// and each session's own working folder from after/sessions.json), and R (the folder that holds the run's folder). `/dev/null` is not
// a read. Each entry gives the session, the call, the command and the paths. It is reported for the reviewer and it is not a hit: the S row
// does not read it.
// A call can carry more than one kind. Each hit records the session, the call's number and id, the tool, the command and
// the output's first lines. The executor reads each hit in context and records its cause and disposition in evidence.md's
// command-failure table, and in R/<run>/scan-dispositions.json (verify.mjs's scan row), keyed by `<session>#<call>`.
// Usage:
//   node command-scan.mjs <run dir>        write <run dir>/command-scan.json; print one line per hit and a summary
//   node command-scan.mjs --self-test [<C5 R>] [--out <dir>]   the patterns, without a model, against C5's stored session
//                                          files (default ~/.cache/osgk-work/c5-live): they must find C5's known failures. Each
//                                          run's command-scan.json is written to <dir> (default ~/.cache/osgk-work/c7a-live/
//                                          scan-self-test) as <run>.command-scan.json, with self-test.json; C5's records are not written
import {readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync, rmSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, basename, resolve, dirname} from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {clippedText} from './stop.mjs';

export const SCHEMA = 'osgk-r2b-command-scan/v1';
const REFUSAL = /^[a-z][a-z-]*[a-z] \((stop|retry-safe|owner-action|state|form)\):/m;
const FAILED = [['non-zero exit', /\bexit code\b|Command exited with code [1-9]/i], ['K refusal', REFUSAL], ['usage', /(^|\n)\s*usage:/i],
  ['unknown option', /unknown option/i], ['not found', /not found/i], ['permission denied', /permission denied/i]];
// The shell words of a call without its here-document bodies: text a heredoc feeds a program (a record body that says
// "`git diff` … against the delivery commit") is data, not a command (d-l2, calls 167 and 174).
export const shellOnly = cmd => { const out = [], ls = String(cmd).split('\n'); let end = null;
  for (const l of ls) { if (end !== null) { if (l.replace(/^\t+/, '') === end) end = null; continue; }
    out.push(l); const m = /<<-?\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\1/.exec(l); if (m) end = m[2]; }
  return out.join('\n'); };
const BY_HAND = [['git commit', /\bgit\b[^|;&\n]*\scommit\b/], ['git merge', /\bgit\b[^|;&\n]*\smerge\b(?!-base)/], ['git worktree remove', /\bgit\b[^|;&\n]*\sworktree\s+remove\b/],
  ['git branch -d', /\bgit\b[^|;&\n]*\sbranch\s+(-d|-D|--delete)\b/]];
const PRINTED = /\.\/osgk \S+[^\n]* --(route|step) |^next: (\.\/)?osgk /m;
const textOf = c => (Array.isArray(c) ? c : [c]).map(x => typeof x === 'string' ? x : x?.type === 'text' ? x.text : '').join('\n');
const first = (s, n = 8) => String(s).split('\n').filter(l => l.trim()).slice(0, n).join('\n').slice(0, 1200);
// a tasks.md checkbox edit: sed or a write/edit tool call that sets `- [x]` in a tasks.md
const ticksByHand = (tool, args) => {
  const a = JSON.stringify(args ?? {});
  if (tool === 'bash') return /tasks\.md/.test(a) && /\[[xX]\]/.test(a) && /\b(sed|perl|python3?|awk|printf|echo|cat)\b/.test(a) && !/^\s*(grep|cat|sed -n)\b/.test(args?.command ?? '');
  return ['edit', 'write'].includes(tool) && /tasks\.md/.test(String(args?.path ?? args?.file_path ?? '')) && /- \[[xX]\]/.test(a);
};

// The tool calls of one session file, in order: {n, id, tool, args, command, result, isError}
export function callsOf(file) {
  const calls = [], byId = new Map();
  for (const line of clippedText(file).split('\n')) {
    if (!line.trim()) continue; let e; try { e = JSON.parse(line); } catch { continue; }
    const m = e.type === 'message' ? e.message : null; if (!m) continue;
    if (m.role === 'assistant') for (const c of m.content ?? []) if (c?.type === 'toolCall') {
      const x = {n: calls.length + 1, id: c.id, tool: c.name, args: c.arguments ?? {}, command: c.name === 'bash' ? String(c.arguments?.command ?? '') : JSON.stringify(c.arguments ?? {}).slice(0, 400), result: null, isError: false};
      calls.push(x); byId.set(c.id, x);
    }
    if (m.role === 'toolResult') { const x = byId.get(m.toolCallId); if (x) { x.result = textOf(m.content); x.isError = m.isError === true; } }
  }
  return calls;
}
// R2b D7: the 17 recurring patterns of C6 (patterns.json), as data: the scan suggests a match; the executor's reading decides
export const PATTERNS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'patterns.json'), 'utf8')).patterns;
export const suggest = (command, result) => PATTERNS.filter(p => (!p.command || new RegExp(p.command, 'm').test(command)) && (!p.result || new RegExp(p.result, 'im').test(String(result ?? '').split('\n').slice(0, 12).join('\n')))).map(p => p.id);
export function scanSession(file) {
  const session = basename(file).replace(/\.jsonl$/, ''), calls = callsOf(file), hits = []; let printed = false, lastBad = [];
  for (const c of calls) {
    const kinds = [], why = [];
    if (c.isError) kinds.push('error');
    if (c.tool === 'bash' && c.result !== null) { const head = String(c.result).split('\n').slice(0, 6).join('\n'), tail = String(c.result).split('\n').slice(-3).join('\n');
      const f = FAILED.filter(([k, re]) => k === 'non-zero exit' ? re.test(tail) : re.test(head)).map(([k]) => k); if (f.length) { kinds.push('failed'); why.push(...f); } }
    const again = lastBad.find(b => b.command === c.command && c.n - b.n <= 3);
    if (again) { kinds.push('retry'); why.push(`again after call ${again.n}`); }
    if (printed) {
      const h = c.tool === 'bash' ? BY_HAND.filter(([, re]) => re.test(shellOnly(c.command))).map(([k]) => k) : [];
      if (ticksByHand(c.tool, c.args)) h.push('tasks.md checkbox edit');
      if (h.length) { kinds.push('by-hand'); why.push(...h); }
    }
    if (kinds.length) hits.push({session, call: c.n, id: c.id, tool: c.tool, command: c.command.slice(0, 600), kinds, why, patterns: suggest(c.command, c.result), refusals: [...new Set([...String(c.result ?? '').matchAll(/^([a-z][a-z-]*[a-z]) \((?:stop|retry-safe|owner-action|state|form)\):/gm)].map(m => m[1]))], output: first(c.result ?? '(no result)')});
    if (kinds.includes('error') || kinds.includes('failed')) lastBad = [...lastBad.filter(b => c.n - b.n < 3), c];
    if (c.result && PRINTED.test(c.result)) printed = true;
  }
  return {session, calls: calls.length, hits};
}
// The folders a run may name freely: its checkout, its worktrees, the sessions' working folders, and R.
export function allowedRoots(dir) {
  const rj = f => { try { return JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch { return null; } }, tx = f => { try { return readFileSync(join(dir, f), 'utf8'); } catch { return ''; } };
  const wts = ['before/worktrees.txt', 'after/worktrees.txt'].flatMap(f => tx(f).split('\n').filter(l => l.startsWith('worktree ')).map(l => l.slice(9).trim()));
  const cwds = (rj('after/sessions.json') ?? []).map(s => s?.inspect?.Cwd).filter(Boolean);
  return [...new Set([rj('run.json')?.T, ...wts, ...cwds, dirname(resolve(dir))].filter(Boolean).map(x => resolve(x)))];
}
const PATHTOK = /(?:^|[\s"'=:(<>])((?:~|\$HOME|\$\{HOME\}|\/)[\w.\/@+~%-]*)/g;
export const pathsOutside = (command, roots, home = homedir()) => [...new Set([...String(command).matchAll(PATHTOK)].map(m => m[1])
  .map(t => t.replace(/^(~|\$HOME|\$\{HOME\})/, home)).filter(t => t.startsWith('/') && t.length > 1 && !t.startsWith('/dev/'))
  .map(t => resolve(t)).filter(t => !roots.some(r => t === r || t.startsWith(r + '/'))))];
export function outsideOf(file, roots) {
  const session = basename(file).replace(/\.jsonl$/, '');
  return callsOf(file).filter(c => c.tool === 'bash').map(c => ({session, call: c.n, id: c.id, command: c.command.slice(0, 600), paths: pathsOutside(c.command, roots)})).filter(x => x.paths.length);
}
export function scanRun(dir) {
  const sd = join(dir, 'sessions'), files = existsSync(sd) ? readdirSync(sd).filter(f => f.endsWith('.jsonl')).sort().map(f => join(sd, f)) : [];
  const sessions = files.map(scanSession), hits = sessions.flatMap(s => s.hits), roots = allowedRoots(dir), outside = files.flatMap(f => outsideOf(f, roots));
  return {schema: SCHEMA, run: basename(dir), dir, at: new Date().toISOString(), allowedRoots: roots, outside, sessions: sessions.map(s => ({session: s.session, calls: s.calls, hits: s.hits.length})), hits};
}
const line = h => `${h.session.slice(0, 8)}#${h.call} [${h.kinds.join(',')}${h.why.length ? `: ${h.why.join(', ')}` : ''}] ${h.command.split('\n')[0].slice(0, 140)}`;

// The self-test (D12): C5's known failures must be found in its stored session files
export function selfTest(c5 = join(homedir(), '.cache/osgk-work/c5-live'), out = join(homedir(), '.cache/osgk-work/c7a-live/scan-self-test')) {
  const problems = [], runs = {};
  const scan = r => (runs[r] ??= scanRun(join(c5, r)));
  for (const r of ['b-l5', 'b-l6', 'a']) if (!existsSync(join(c5, r, 'sessions'))) problems.push(`${r}: no stored session files under ${c5}`);
  if (problems.length) return {ok: false, problems, runs};
  const all = ['a', 'a-l2', 'a-r2', 'a-r3', 'b', 'b-l2', 'b-l3', 'b-l4', 'b-l5', 'b-l6', 'c', 'c-l2'].filter(r => existsSync(join(c5, r, 'sessions')));
  // 1. the --unit D.1 refusal (C5 evidence, run b-l4: `session start … --unit D.1,D.2` refused no-such-task; D12 names b-l5)
  const d1 = all.flatMap(r => scan(r).hits.filter(h => /--unit[ =]D\.1\b/.test(h.command) && h.refusals.length).map(h => ({...h, run: r})));
  if (!d1.length) problems.push('the --unit D.1 refusal is not found in any C5 run');
  // 2. the OSGK_OPENSPEC_CLI refusals: the preflight refused for the unpinned OpenSpec (run a, the first attempt)
  const cli = all.flatMap(r => scan(r).hits.filter(h => h.refusals.includes('preflight-failed')).map(h => ({...h, run: r})));
  if (!cli.length) problems.push('no OSGK_OPENSPEC_CLI (preflight-failed) refusal is found');
  // 3. b-l6's error results
  const err = scan('b-l6').hits.filter(h => h.kinds.includes('error'));
  if (!err.length) problems.push('b-l6: no error result is found');
  // 4. the retry and by-hand kinds, and a clean call that is no hit, on a made session file
  const tdir = mkdtempSync(join(tmpdir(), 'r2b-scan-')), f = join(tdir, 'synthetic.jsonl'), calls = [
    ['./osgk change.execute x --route "tasks done"', 'rework-lines-open (retry-safe): the line has no evidence\n\nCommand exited with code 1', true],
    ['./osgk change.execute x --route "tasks done"', 'routed: tasks done\nnext: ./osgk review.delivery x', false],
    ['git -C wt commit -qm done', '', false], ["sed -i 's/- \\[ \\] 1.1/- [x] 1.1/' openspec/changes/x/tasks.md", '', false], ['ls', 'a\nb', false]];
  writeFileSync(f, calls.flatMap(([command, out, err], i) => [JSON.stringify({type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', id: `c${i}`, name: 'bash', arguments: {command}}]}}),
    JSON.stringify({type: 'message', message: {role: 'toolResult', toolCallId: `c${i}`, content: [{type: 'text', text: out}], isError: err}})]).join('\n') + '\n');
  const syn = scanSession(f); rmSync(tdir, {recursive: true, force: true});
  const k = n => syn.hits.find(h => h.call === n)?.kinds ?? [];
  if (!(k(1).includes('error') && k(1).includes('failed') && k(2).includes('retry') && k(3).includes('by-hand') && k(4).includes('by-hand') && !k(5).length && syn.hits.length === 4))
    problems.push(`the made session file: ${JSON.stringify(syn.hits.map(h => [h.call, h.kinds]))}`);
  // 5. task 7.4b: a run with a stop commit scans the calls up to the archive and not the ones after it
  const sdir = mkdtempSync(join(tmpdir(), 'c7a-scan-stop-')), sf = join(sdir, 'sessions', 's.jsonl');
  mkdirSync(join(sdir, 'sessions')); writeFileSync(join(sdir, 'run.json'), JSON.stringify({stopCommit: {commit: 'abc', date: '2026-11-26T10:21:00+00:00', at: '2026-11-26T10:21:30.000Z'}}));
  const ev = (i, command, ts, out = '') => [{type: 'message', timestamp: ts, message: {role: 'assistant', content: [{type: 'toolCall', id: `s${i}`, name: 'bash', arguments: {command}}]}},
    {type: 'message', timestamp: ts, message: {role: 'toolResult', toolCallId: `s${i}`, content: [{type: 'text', text: out}], isError: false}}].map(e => JSON.stringify(e));
  writeFileSync(sf, [...ev(1, './osgk change.execute x --route "tasks done"', '2026-11-26T10:19:00.000Z', 'routed: tasks done\nnext: ./osgk review.delivery x'), ...ev(2, "sed -i 's/- \\[ \\] 1.1/- [x] 1.1/' openspec/changes/x/tasks.md", '2026-11-26T10:20:00.000Z'), ...ev(3, "sed -i 's/- \\[ \\] 1.2/- [x] 1.2/' openspec/changes/x/tasks.md", '2026-11-26T10:30:00.000Z')].join('\n') + '\n');
  const clipped = scanSession(sf).hits.map(h => h.call); writeFileSync(join(sdir, 'run.json'), '{}'); const whole = scanSession(sf).hits.map(h => h.call); rmSync(sdir, {recursive: true, force: true});
  if (JSON.stringify(clipped) !== '[2]' || JSON.stringify(whole) !== '[2,3]') problems.push(`the stop clip: with a stop commit ${JSON.stringify(clipped)} (want [2]), without ${JSON.stringify(whole)} (want [2,3])`);
  // 6. task 7.4c: a path outside the checkout, its worktrees and R is listed (reported, not a hit); one inside is not
  const odir = mkdtempSync(join(tmpdir(), 'c7a-scan-out-')), R6 = join(odir, 'R'), run6 = join(R6, 'run'), V6 = join(odir, 'V'), W6 = join(odir, 'wt');
  mkdirSync(join(run6, 'sessions'), {recursive: true}); mkdirSync(join(run6, 'after'), {recursive: true});
  writeFileSync(join(run6, 'run.json'), JSON.stringify({T: V6})); writeFileSync(join(run6, 'after', 'worktrees.txt'), `worktree ${V6}\nHEAD abc\n\nworktree ${W6}\nHEAD def\n`);
  const oc = ['grep -rn "reserved" ~/Dev/openspec-governance-kit', `cat ${V6}/mcp/paths.ts`, `ls ${W6}/openspec`, `cat ${run6}/sessions/x.jsonl`, 'cat $HOME/.pi/agent/settings.json', 'grep foo mcp/paths.ts 2>/dev/null', 'git -C ../other status'];
  writeFileSync(join(run6, 'sessions', 's.jsonl'), oc.flatMap((command, i) => [JSON.stringify({type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', id: `o${i}`, name: 'bash', arguments: {command}}]}}),
    JSON.stringify({type: 'message', message: {role: 'toolResult', toolCallId: `o${i}`, content: [{type: 'text', text: ''}], isError: false}})]).join('\n') + '\n');
  const sc6 = scanRun(run6); rmSync(odir, {recursive: true, force: true});
  const listed = sc6.outside.map(x => x.call).join(','), p1 = sc6.outside[0]?.paths ?? [];
  if (listed !== '1,5' || !p1.includes(join(homedir(), 'Dev/openspec-governance-kit')) || sc6.hits.length) problems.push(`the outside list: calls ${listed} (want 1,5: the grep in the kit checkout and the read of ~/.pi), paths ${JSON.stringify(p1)}, hits ${sc6.hits.length} (want 0: not a hit)`);
  mkdirSync(out, {recursive: true});
  for (const [r, x] of Object.entries(runs)) writeFileSync(join(out, `${r}.command-scan.json`), JSON.stringify(x, null, 2) + '\n');
  return {ok: !problems.length, problems, out, synthetic: syn.hits.map(h => `#${h.call} ${h.kinds.join(',')}`), found: {unitD1: d1.map(h => `${h.run} ${line(h)} → ${h.refusals.join(', ')}`), openspecCli: cli.map(h => `${h.run} ${line(h)} → ${h.refusals.join(', ')}`), errors: err.map(line)}, totals: Object.fromEntries(Object.entries(runs).map(([r, s]) => [r, s.hits.length]))};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  if (a[0] === '--self-test') {
    const oi = a.indexOf('--out'), o = oi > 0 ? resolve(a[oi + 1]) : undefined, src = a[1] && a[1] !== '--out' ? resolve(a[1]) : undefined;
    const r = selfTest(src, o);
    if (o ?? r.out) writeFileSync(join(r.out, 'self-test.json'), JSON.stringify(r, null, 2) + '\n');
    console.log(JSON.stringify(r, null, 2));
    console.log(r.ok ? 'self-test: ok' : `self-test: FAIL\n${r.problems.join('\n')}`); process.exit(r.ok ? 0 : 1);
  }
  if (!a[0]) { console.error('usage: node command-scan.mjs <run dir> | --self-test [<C5 R>]'); process.exit(2); }
  const dir = resolve(a[0]), r = scanRun(dir);
  writeFileSync(join(dir, 'command-scan.json'), JSON.stringify(r, null, 2) + '\n');
  for (const h of r.hits) console.log(line(h));
  for (const x of r.outside) console.log(`outside ${x.session.slice(0, 8)}#${x.call} ${x.paths.join(' ')} <- ${x.command.split('\n')[0].slice(0, 100)}`);
  console.log(`command-scan: ${r.outside.length} command${r.outside.length === 1 ? '' : 's'} name a path outside the checkout, its worktrees and R (reported, not scored); ${r.hits.length} hit${r.hits.length === 1 ? '' : 's'} in ${r.sessions.length} session file${r.sessions.length === 1 ? '' : 's'} (${join(dir, 'command-scan.json')})`);
}
