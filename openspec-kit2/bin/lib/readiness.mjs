// plan-readiness (change change-write-and-planning-review, design D4): whether a change's plan in its worktree is ready for
// review. Each failing check adds one exact line; any line means not ready. Reads the worktree's files, the approval commit
// (approvalCommit) and the idea's records on `ideas`. Writes nothing in the repository; the archive rehearsal (check 6) works
// in a temporary copy under the system's temporary folder and removes it. Node built-ins only.
import {existsSync, readFileSync, mkdtempSync, cpSync, rmSync, readdirSync, statSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {tmpdir} from 'node:os';
import {readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {ideasRead} from './state.mjs';
import {approvalCommit} from './chain.mjs';
import * as O from './openspec.mjs';
import {sameButDirection, hasDirectionSection} from './execution-direction.mjs';

const folderOf = (wt, name) => join(wt, 'openspec', 'changes', name);
// Every checkbox line, as OpenSpec counts them.
export const checkboxLines = text => String(text).split('\n').filter(l => /^\s*- \[( |x|X)\] /.test(l));
const fieldAfter = (line, label) => { const i = line.indexOf(`${label}:`); return i < 0 ? null : line.slice(i + label.length + 1); };

// The idea's numbered done items, through the became lineage: the idea the change's origin entry names, whose ledger holds a
// `became` disposition for this change. Returns {idea, items: [n…]} or {failure}.
export function doneItems(repo, name, ledgerText) {
  const origin = ledgerText ? parseRecord(ledgerText).entries.find(e => get(e, 'kind') === 'origin') : null;
  const idea = origin ? get(origin, 'idea') : null;
  if (!idea || idea === 'none') return {failure: `the change ledger has no origin entry naming an idea, so the idea's done items cannot be read`};
  const ideas = ideasRead(repo);
  const ledger = ideas ? readAt(repo, ideas.ref, `ideas/${idea}/ledger.md`) : null;
  const became = ledger ? parseRecord(ledger).entries.some(e => get(e, 'kind') === 'disposition' && get(e, 'outcome') === 'became' && new RegExp(`^change ${name.replace(/\./g, '\\.')}(\\s|$)`).test(String(get(e, 'target') ?? ''))) : false;
  if (!became) return {failure: `idea ${idea}'s ledger on ideas has no became disposition for change ${name}`};
  const text = readAt(repo, ideas.ref, `ideas/${idea}/idea.md`);
  const intents = text ? parseRecord(text).entries.filter(e => get(e, 'kind') === 'intent') : [];
  if (!intents.length) return {failure: `idea ${idea} has no intent entry on ideas`};
  const latest = intents.reduce((a, b) => Number(numberOf(b)) > Number(numberOf(a)) ? b : a);
  const items = sectionLines(body(latest), 'Definition of done').map(l => l.match(/^(\d+)\.\s/)?.[1]).filter(Boolean).map(Number);
  return {idea, items};
}

// ---- check 6: the archive rehearsal
const deltaFiles = dir => { const out = []; const walk = d => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.md')) out.push(p); } }; if (existsSync(dir)) walk(dir); return out; };
// The requirements of a spec or a delta section: [{name, scenarios: [names]}].
function requirements(text) {
  const out = []; let cur = null;
  for (const l of String(text).split('\n')) {
    const r = l.match(/^### Requirement:\s*(.+?)\s*$/), s = l.match(/^#### Scenario:\s*(.+?)\s*$/);
    if (r) out.push(cur = {name: r[1], scenarios: []});
    else if (s && cur) cur.scenarios.push(s[1]);
    else if (/^## /.test(l)) cur = null;
  }
  return out;
}
const section = (text, op) => { const m = String(text).split(/^(?=## )/m).find(p => new RegExp(`^## ${op} Requirements`).test(p)); return m ?? ''; };
const dupes = list => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
// Runs the rehearsal. Returns {ok, deltas, lines: [failure…], note}.
export function rehearse({wt, name, env = process.env}) {
  const folder = folderOf(wt, name), deltas = deltaFiles(join(folder, 'specs'));
  if (!deltas.length) return {ok: true, deltas: 0, lines: [], note: 'no deltas'};
  const lines = [];
  let tmp = null;
  try {
    tmp = mkdtempSync(join(tmpdir(), 'osgk-rehearsal-'));
    // the copy: the accepted specs and this change, its drafts/ left out (open item 33)
    const src = join(wt, 'openspec'), dst = join(tmp, 'openspec');
    if (existsSync(join(src, 'specs'))) cpSync(join(src, 'specs'), join(dst, 'specs'), {recursive: true});
    if (existsSync(join(src, 'config.yaml'))) cpSync(join(src, 'config.yaml'), join(dst, 'config.yaml'));
    if (existsSync(join(src, 'schemas'))) cpSync(join(src, 'schemas'), join(dst, 'schemas'), {recursive: true});
    const drafts = join(folder, 'drafts');
    cpSync(folder, join(dst, 'changes', name), {recursive: true, filter: p => p !== drafts && !p.startsWith(drafts + sep)});
    // the scenario comparison, for each MODIFIED requirement, before the archive changes the copy
    for (const f of deltas) {
      const cap = relative(join(folder, 'specs'), f).split(sep)[0], accepted = join(dst, 'specs', cap, 'spec.md');
      const was = existsSync(accepted) ? requirements(readFileSync(accepted, 'utf8')) : [];
      for (const r of requirements(section(readFileSync(f, 'utf8'), 'MODIFIED'))) {
        const prior = was.find(x => x.name === r.name);
        for (const d of dupes(r.scenarios)) lines.push(`rehearsal: ${cap} MODIFIED "${r.name}" repeats the scenario name "${d}"`);
        if (prior) for (const s of prior.scenarios.filter(s => !r.scenarios.includes(s))) lines.push(`rehearsal: ${cap} MODIFIED "${r.name}" drops the accepted scenario "${s}" with no REMOVED operation`);
      }
    }
    const v = O.run(['validate', name, '--type', 'change', '--strict'], {cwd: tmp, env});
    if (!v.ok) lines.push(`rehearsal: ${v.call} failed:\n${(v.stdout + v.stderr).trimEnd()}`);
    else {
      const a = O.run(['archive', name, '--yes'], {cwd: tmp, env});
      if (!a.ok) lines.push(`rehearsal: ${a.call} failed:\n${(a.stdout + a.stderr).trimEnd()}`);
      else for (const f of deltas) {
        const cap = relative(join(folder, 'specs'), f).split(sep)[0], p = join(dst, 'specs', cap, 'spec.md');
        if (!existsSync(p)) { lines.push(`rehearsal: after the archive, specs/${cap}/spec.md does not exist`); continue; }
        for (const r of requirements(readFileSync(p, 'utf8'))) for (const d of dupes(r.scenarios)) lines.push(`rehearsal: after the archive, ${cap} "${r.name}" repeats the scenario name "${d}"`);
      }
    }
  } catch (e) { lines.push(`rehearsal: could not be set up: ${e.message.split('\n')[0]}`); }
  finally { if (tmp) rmSync(tmp, {recursive: true, force: true}); }
  return {ok: !lines.length, deltas: deltas.length, lines: [...new Set(lines)], tmp};
}

// ---- the whole check. opts: {repo (the primary checkout), wt (the change's worktree), name, env}
export function readiness({repo, wt, name, env = process.env}) {
  const lines = [], folder = folderOf(wt, name), rel = f => `openspec/changes/${name}/${f}`;
  const v = O.version({cwd: wt, env});
  if (!v.ok) return {ok: false, version: v.version ?? null, lines: [`openspec: ${v.failure}`], deltas: 0};
  // 1. status
  const st = O.status(name, {cwd: wt, env});
  if (!st.ok) lines.push(`check 1: ${st.failure}`);
  else {
    if (!st.data.isPlanningComplete) lines.push(`check 1: openspec status reports isPlanningComplete false${deltaFiles(join(folder, 'specs')).length ? '' : '; a plan with no spec delta sets skip_specs: true in .openspec.yaml'}`);
    for (const [k, a] of Object.entries(st.data.artifactPaths ?? {})) {
      for (const p of a.existingOutputPaths ?? []) if (!existsSync(p)) lines.push(`check 1: the artifact ${k} path ${p} does not exist`);
      if (!/[*?]/.test(a.outputPath ?? '') && a.resolvedOutputPath && !existsSync(a.resolvedOutputPath)) lines.push(`check 1: the artifact ${k} (${a.outputPath}) does not exist`);
    }
  }
  // 2. proposal and design unchanged since the approval commit
  const ap = approvalCommit(repo, name, `refs/heads/change/${name}`);
  if (!ap) lines.push(`check 2: change/${name} has no approval commit (change.propose's route meaning written)`);
  else for (const f of ['proposal.md', 'design.md']) {
    const then = readAt(repo, ap, rel(f)), now = existsSync(join(folder, f)) ? readFileSync(join(folder, f), 'utf8') : null;
    // the design's Execution direction section is change.write's (C5 design D14); the rest is frozen
    if (then === null || (f === 'design.md' ? !sameButDirection(now, then) : now !== then)) lines.push(`check 2: ${f} differs from its text at the approval commit ${ap.slice(0, 9)}${f === 'design.md' ? ' outside its Execution direction section' : ''}`);
  }
  // 2a. the design has its Execution direction section, the owner's direction or "none" (C5 design D14, Plan Review round 9)
  const designNow = existsSync(join(folder, 'design.md')) ? readFileSync(join(folder, 'design.md'), 'utf8') : null;
  if (designNow !== null && !hasDirectionSection(designNow)) lines.push(`check 2: design.md has no "## Execution direction" section with text; write the owner's execution direction there, citing its entry, or "none"`);
  // 3. every task line has a Proof: with text
  const tasksText = existsSync(join(folder, 'tasks.md')) ? readFileSync(join(folder, 'tasks.md'), 'utf8') : null;
  const tasks = tasksText ? checkboxLines(tasksText) : [];
  if (tasksText === null) lines.push(`check 3: tasks.md does not exist`);
  for (const t of tasks) if (!String(fieldAfter(t, 'Proof') ?? '').replace(/Depends on:.*$/, '').trim()) lines.push(`check 3: a task has no Proof: field with text: ${t.trim().slice(0, 80)}`);
  // 4. every numbered done item is named by a task's Proof: or Owner observes:
  const ledgerText = readAt(repo, `refs/heads/change/${name}`, rel('ledger.md')) ?? (existsSync(join(folder, 'ledger.md')) ? readFileSync(join(folder, 'ledger.md'), 'utf8') : null);
  const di = doneItems(repo, name, ledgerText);
  if (di.failure) lines.push(`check 4: ${di.failure}`);
  else for (const n of di.items) {
    const named = tasks.some(t => { const p = fieldAfter(t, 'Proof') ?? '', o = fieldAfter(t, 'Owner observes') ?? ''; return new RegExp(`\\bdone item ${n}\\b`).test(p) || new RegExp(`\\bdone item ${n}\\b`).test(o); });
    if (!named) lines.push(`check 4: done item ${n} of idea ${di.idea} is named by no task's Proof: or Owner observes:`);
  }
  // 5. the CLI's task ledger agrees with the checkbox lines
  const ai = O.applyInstructions(name, {cwd: wt, env});
  if (!ai.ok) lines.push(`check 5: ${ai.failure}`);
  else if (Number(ai.data.progress?.total) !== tasks.length) lines.push(`check 5: openspec instructions apply reports ${ai.data.progress?.total} tasks, and tasks.md has ${tasks.length} checkbox lines`);
  // 6. the archive rehearsal
  const rh = rehearse({wt, name, env});
  lines.push(...rh.lines);
  return {ok: !lines.length, version: v.version, lines, deltas: rh.deltas, rehearsal: rh.note ?? (rh.ok ? 'passed' : 'failed'), approval: ap};
}
export const trailer = r => `Osgk-Readiness: ready; openspec ${r.version}; ${r.deltas} delta files rehearsed`;
export const render = r => r.ok ? `plan-readiness: ready · openspec ${r.version} · ${r.deltas ? `${r.deltas} delta files rehearsed` : 'no deltas'}`
  : [`plan-readiness: not ready (${r.lines.length})`, ...r.lines.map(l => `- ${l}`)].join('\n');
