// execution-stop (C5 design D5): stops a live execution of a change before a correction that reaches the plan or earlier.
// Reads the change's open executor and worker sessions; with none it changes nothing. Otherwise: (1) closes each; (2) discards
// each stopped unit's own uncommitted edits, the paths its record shows it wrote (write and edit calls) that are changed in the
// worktree and claimed by no drafted entry of another unit; (3) keeps every tick, entry and other change, and marks a stopped
// unit's entry superseded where the disposition names its task; (4) writes the stop on the disposition entry and folds the unit
// files. Commits nothing: the transition commit (the route's, or the driver's when staged) records the rest. Node built-ins only.
import {existsSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {git} from './git-store.mjs';
import {gitChanges} from './git-changes.mjs';
import {recordWrites, unitIds, applyFold, rel, unitFileMissing, ownSessions} from './execute.mjs';

const LIVE = ['running', 'idle'];
const short = c => (c ?? 'none').slice(0, 9);
const relTo = (wt, p) => p.startsWith(wt + '/') ? p.slice(wt.length + 1) : p;
// An entry's claimed paths: its "## Path or commit" section.
const claimsOf = text => { const out = new Set(); for (const block of String(text).split(/\n---\n/)) { const m = /## Path or commit\n([\s\S]*?)(?=\n## |$)/.exec(block); if (!m) continue;
  for (const x of m[1].matchAll(/[\w.-]+(?:\/[\w.-]+)+|[\w-]+\.[a-z]{1,5}\b/g)) out.add(x[0]); } return out; };
const read = p => existsSync(p) ? readFileSync(p, 'utf8') : '';

export function executionStop({wt, name, disposition, sessions = [], close = () => ({ok: true}), discard = true, refind = null}) {
  let live = ownSessions(sessions, name).filter(s => ['executor', 'worker'].includes(s.profile) && LIVE.includes(s.state));
  if (!live.length) return {live: false, output: `execution-stop: no executor or worker session of change ${name} is open; nothing is executing, so nothing was changed.`};
  const L = join(wt, rel(name, 'ledger.md'));
  if (!new RegExp(`^entry: ${disposition}$`, 'm').test(read(L))) return {refusal: `no-such-entry (stop): the change ledger has no entry ${disposition} for the disposition. Nothing was changed.`};
  // C7a D4: a unit file removed by hand is found before anything is closed or discarded
  const missing = unitFileMissing(wt, name, live, {wrote: (x, path) => !!x.file && existsSync(x.file) && recordWrites(x.file).some(w => w === join(wt, path) || w === path)});
  if (missing) return {refusal: missing.replace(/ Nothing was committed\.$/, ' Nothing was changed.')};
  const commit = git(wt, ['rev-parse', 'HEAD']).trim();
  // 1. close each live session, the executors first so that they start no more workers; then look again, since an executor may
  // have started a worker between the first look and its close (Change Review round 1, RF5: the stand-in's 1.3 worker), and
  // close what the new look finds, until a look finds no live session not yet closed (at most five looks)
  const closeOne = s => { const r = close(s.reference, `execution-stop at ${disposition}`); return {reference: s.reference, profile: s.profile, unit: s.unit ?? null, ok: r.ok !== false, detail: r.detail ?? null}; };
  const execFirst = xs => [...xs.filter(s => s.profile === 'executor'), ...xs.filter(s => s.profile !== 'executor')];
  const closed = execFirst(live).map(closeOne);
  for (let look = 0; refind && look < 5; look++) {
    const again = ownSessions(refind() ?? [], name), seen = new Set(live.map(s => s.reference));
    const more = again.filter(s => ['executor', 'worker'].includes(s.profile) && LIVE.includes(s.state) && !seen.has(s.reference));
    if (!more.length) break;
    closed.push(...execFirst(more).map(closeOne)); live = [...live, ...more];
    sessions = [...sessions, ...more];
  }
  // 2. discard each stopped unit's own edits
  const stopped = live.filter(s => s.unit), records = new Set([rel(name, 'ledger.md'), rel(name, 'tasks.md')]), isRecord = p => records.has(p) || p.startsWith(rel(name, 'units/'));
  const changed = gitChanges(wt).map(c => c.path), unitFile = u => rel(name, `units/${unitIds(u).join('+')}.md`);
  const headLedger = git(wt, ['show', `HEAD:${rel(name, 'ledger.md')}`], {soft: true}) ?? '', ledgerDrafts = read(L).slice(headLedger.trimEnd().length);
  const discarded = [], shared = [], attributed = new Set();
  for (const s of stopped) {
    const w = s.file ? recordWrites(s.file) : null;
    for (const p of (w ?? []).map(x => relTo(wt, x)).filter(p => !isRecord(p))) {
      attributed.add(p);
      if (!changed.includes(p)) continue;
      const others = stopped.filter(o => o !== s).map(o => unitFile(o.unit)).concat(sessions.filter(o => o.unit && o !== s && !stopped.includes(o)).map(o => unitFile(o.unit)));
      const claimedElsewhere = [...new Set(others)].some(f => claimsOf(read(join(wt, f))).has(p)) || claimsOf(ledgerDrafts).has(p);
      if (claimedElsewhere) { shared.push(p); continue; }
      if (discard) { if (git(wt, ['ls-files', '--error-unmatch', '--', p], {soft: true}) !== null) git(wt, ['checkout', 'HEAD', '--', p]); else rmSync(join(wt, p), {force: true}); }
      discarded.push(p);
    }
  }
  const unattributed = changed.filter(p => !isRecord(p) && !attributed.has(p) && !discarded.includes(p));
  // 3. mark the stopped units' entries superseded where the disposition names their task
  const L0 = read(L), dispBlock = L0.split(/\n---\n/).find(b => new RegExp(`^entry: ${disposition}$`, 'm').test(b)) ?? '';
  const named = t => new RegExp(`(^|[^\\d.])${t.replace(/\./g, '\\.')}(?![\\d])`).test(dispBlock.replace(/^entry: .*$/m, ''));
  const superseded = [];
  for (const s of stopped) {
    const f = join(wt, unitFile(s.unit)); if (!existsSync(f)) continue;
    const blocks = read(f).split(/\n---\n/).map(b => { const t = (/^task: (\S+)$/m.exec(b) ?? [])[1];
      if (!t || !named(t) || /superseded by the plan revision/.test(b)) return b;
      superseded.push(t); return b.replace(/## Result\n/, `## Result\nsuperseded by the plan revision at entry ${disposition}\n`); });
    writeFileSync(f, blocks.join('\n---\n'));
  }
  // 4. the stop on the disposition entry, then the fold
  const units = stopped.map(s => s.unit);
  const stop = [`## Execution stop`, '', `execution stopped at ${short(commit)} (execution-stop at entry ${disposition}); stopped units: ${units.join('; ') || 'none'}; sessions closed: ${closed.map(c => `${c.reference} (${c.profile}${c.ok ? '' : `, not closed: ${c.detail}`})`).join(', ')}`,
    `discarded (the stopped units' own edits): ${discarded.join(', ') || 'none'}`, `kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): ${shared.join(', ') || 'none'}`,
    `kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): ${unattributed.join(', ') || 'none'}`];
  const blocks = read(L).split(/\n---\n/), i = blocks.findIndex(b => new RegExp(`^entry: ${disposition}$`, 'm').test(b));
  blocks[i] = `${blocks[i].trimEnd()}\n\n${stop.join('\n')}\n`;
  writeFileSync(L, blocks.join('\n---\n'));
  const fold = applyFold(wt, name);
  const line = `execution stopped at ${short(commit)}: units ${units.join('; ') || 'none'} stopped; ${discarded.length} path${discarded.length === 1 ? '' : 's'} discarded; kept shared: ${shared.join(', ') || 'none'}; kept unattributed: ${unattributed.join(', ') || 'none'}`;
  return {live: true, commit, closed, units, discarded, shared, unattributed, superseded, folded: fold?.added ?? 0, line,
    output: [`execution-stop: ${line}`, ...closed.map(c => `- closed ${c.reference} (${c.profile}${c.unit ? `, unit ${c.unit}` : ''})${c.ok ? '' : `: not closed, ${c.detail}`}`),
      `- superseded entries (the disposition names their task): ${superseded.join(', ') || 'none'}`, `- unit files folded into the change ledger: ${fold ? `${fold.added} entr${fold.added === 1 ? 'y' : 'ies'}` : 'none'}`,
      'nothing committed: the transition commit records every remaining change in the worktree, so the next action starts on a clean worktree.'].join('\n')};
}
