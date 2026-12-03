// plan-readiness (change change-write-and-planning-review, design D4): whether a change's plan in its worktree is ready for
// review. Each failing check adds one exact line; any line means not ready. Reads the worktree's files, the approval commit
// (approvalCommit) and the idea's records on `ideas`. Writes nothing in the repository; the archive rehearsal (check 6, from rehearsal.mjs) works
// in a temporary copy under the system's temporary folder and removes it. Node built-ins only.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines, reviewedCommit} from './records.mjs';
import {ideasRead} from './state.mjs';
import {approvalCommit} from './chain.mjs';
import * as O from './openspec.mjs';
import {rehearseSubset, deltaFiles} from './rehearsal.mjs';
import {sameButDirection, hasDirectionSection} from './execution-direction.mjs';

const folderOf = (wt, name) => join(wt, 'openspec', 'changes', name);
// Every checkbox line, as OpenSpec counts them.
export const checkboxLines = text => String(text).split('\n').filter(l => /^\s*- \[( |x|X)\] /.test(l));
const fieldAfter = (line, label) => { const i = line.indexOf(`${label}:`); return i < 0 ? null : line.slice(i + label.length + 1); };

// Whether tasks.md has a `## Tests` section with text (the heading read case-insensitively, as hasDirectionSection reads its own).
export function hasTestsSection(text) {
  const ls = String(text ?? '').split('\n'), i = ls.findIndex(l => /^## tests[ \t]*$/i.test(l));
  if (i < 0) return false;
  const j = ls.findIndex((l, k) => k > i && /^#{1,2} /.test(l));
  const sect = ls.slice(i + 1, j < 0 ? undefined : j).join('\n').replace(/<!--[\s\S]*?(?:-->|$)/g, '');
  return sect.split('\n').some(l => l.trim() && !/^#{1,6}( |$)/.test(l.trim()));
}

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
  const lines = sectionLines(body(latest), 'Definition of done').filter(l => /^\d+\.\s/.test(l));
  const items = lines.map(l => Number(l.match(/^(\d+)\./)[1]));
  // K3 D4: an item that an independent review or the owner's acceptance establishes says so, and no task has to name it
  const lifecycle = new Set(lines.filter(l => /observed by:\s*lifecycle\b/i.test(l)).map(l => Number(l.match(/^(\d+)\./)[1])));
  // task 6.1 of change kit-breaking-defect-fixes: a sequence item with a `done-items:` line asks only for the done items it lists (and the lifecycle marks among them)
  const only = sequenceDoneItems(repo, ideas.ref, idea, String(get(origin, 'item') ?? ''));
  if (only) { const keep = items.filter(n => only.includes(n)); return {idea, items: keep, lifecycle: new Set([...lifecycle].filter(n => only.includes(n)))}; }
  return {idea, items, lifecycle};
}
// The numbers the item's `done-items:` line lists, from the latest sequence entry of the idea; null when there is no such entry, item or line.
function sequenceDoneItems(repo, ref, idea, itemText) {
  const num = /^(\d+)\./.exec(itemText.trim())?.[1]; if (!num) return null;
  const text = readAt(repo, ref, `ideas/${idea}/idea.md`);
  const seqs = text ? parseRecord(text).entries.filter(e => get(e, 'kind') === 'sequence') : [];
  if (!seqs.length) return null;
  const latest = seqs.reduce((a, b) => Number(numberOf(b)) > Number(numberOf(a)) ? b : a), ls = body(latest).split('\n');
  const at = ls.findIndex(l => new RegExp(`^###\\s+${num}\\.\\s`).test(l)); if (at < 0) return null;
  const end = ls.findIndex((l, i) => i > at && /^#{2,3}\s/.test(l)), block = ls.slice(at + 1, end < 0 ? undefined : end);
  const line = block.find(l => /^done-items:/.test(l)); if (!line) return null;
  const nums = [...line.replace(/^done-items:/, '').matchAll(/\d+/g)].map(m => Number(m[0]));
  return nums.length ? nums : null;
}

// ---- K3 D6: where a task's proof lives, and whether a correction narrowed it
// The backticked items of a task's Proof: field (Depends on: is not part of it), by the task's label.
const proofItems = line => [...String(fieldAfter(line, 'Proof') ?? '').replace(/Depends on:.*$/, '').matchAll(/`([^`]+)`/g)].map(m => m[1].trim());
const labelOf = line => /^\s*- \[[ xX]\] (\d+(?:\.\d+)*)\b/.exec(line)?.[1] ?? null;
// 6a: absolute paths in a Proof: that lie outside the repository (and /tmp always)
export function proofOutside(line, roots) {
  const proof = String(fieldAfter(line, 'Proof') ?? '').replace(/Depends on:.*$/, '');
  // review finding 4: a URL route after an HTTP method (`GET /api/health`) and the device files under `/dev/` are not file paths
  const found = [...proof.matchAll(/(?<![\w./:~-])(?<!\b(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+)(\/tmp\b[^\s`'")]*|\/[\w.@+-]+(?:\/[\w.@+-]+)+)/g)].map(m => m[1].replace(/[.,;]+$/, ''));
  return found.find(p => !p.startsWith('/dev/') && !roots.some(r => p === r || p.startsWith(r + '/')));
}
// 6b: the latest correct-plan disposition's reviewed plan commit, and the proof items it dropped without the owner's words
export function narrowedProofs({repo, name, ledgerText, tasksNow, rel}) {
  if (!ledgerText) return [];
  const entries = parseRecord(ledgerText).entries, disp = [...entries].reverse().find(e => get(e, 'kind') === 'review disposition' && get(e, 'route') === 'correct plan');
  if (!disp) return [];
  const rev = String(get(disp, 'of') ?? '').match(/\breview (\d+)/)?.[1];
  const review = entries.find(e => get(e, 'kind') === 'review' && String(numberOf(e)) === rev), commit = review ? reviewedCommit(review) : null;
  const then = commit ? readAt(repo, commit, rel('tasks.md')) : null; if (!then) return [];
  // a replaced proof item: `old` → `new` on a line holding "Replaced proof:" anywhere in the disposition, or in its Owner direction
  const PAIR = /`([^`]+)`\s*(?:→|->)\s*`([^`]+)`/g, ownerText = sectionLines(body(disp), 'Owner direction').join('\n');
  const pairs = [...body(disp).split('\n').filter(x => x.includes('Replaced proof:')).join('\n').matchAll(PAIR), ...ownerText.matchAll(PAIR)].map(m => [m[1].trim(), m[2].trim()]);
  const now = new Map(checkboxLines(tasksNow).map(l => [labelOf(l), l])), dispText = ownerText.replace(PAIR, '');
  const out = [];
  for (const l of checkboxLines(then)) {
    const lab = labelOf(l), cur = now.get(lab); if (!lab || !cur) continue;
    const keep = new Set(proofItems(cur)), had = new Set(proofItems(l));
    for (const it of had) {
      if (keep.has(it)) continue;
      const to = pairs.find(([old]) => old === it)?.[1];
      if (to === undefined) { if (!dispText.includes(it)) out.push(`task ${lab}: \`${it}\` (the reviewed plan commit ${commit.slice(0, 9)} had it)`); }
      else if (!keep.has(to)) out.push(`task ${lab}: \`${it}\` named replaced by \`${to}\`, which its Proof: does not hold`);
      else if (had.has(to)) out.push(`task ${lab}: \`${it}\` named replaced by \`${to}\`, which it already had`);
    }
  }
  return out;
}

// ---- check 6: the archive rehearsal, the readiness subset of the one rehearsal library (C6 design D2)
export const rehearse = opts => rehearseSubset(opts);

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
  // 1b. (K3 D5) the design's one-line specification impact agrees with the skip_specs marker in .openspec.yaml
  const dText = existsSync(join(folder, 'design.md')) ? readFileSync(join(folder, 'design.md'), 'utf8') : null;
  if (dText !== null) {
    const impact = /^Specification impact:[ \t]*(.*?)[ \t]*$/m.exec(dText)?.[1] ?? null;
    const yml = join(folder, '.openspec.yaml'), marker = existsSync(yml) && /^skip_specs:[ \t]*true[ \t]*$/m.test(readFileSync(yml, 'utf8'));
    if (impact === null || !impact) lines.push('check 1: design.md has no "Specification impact:" line; state it on one line, "Specification impact: none" or "Specification impact: <capability>, …"');
    else if (/^none$/i.test(impact) && !marker) lines.push(`check 1: design.md says "Specification impact: ${impact}" and .openspec.yaml has no skip_specs: true; add skip_specs: true to .openspec.yaml`);
    else if (!/^none$/i.test(impact) && marker) lines.push(`check 1: design.md says "Specification impact: ${impact}" and .openspec.yaml sets skip_specs: true; remove skip_specs: true and write the delta for each capability`);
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
  // 3b. the plan has its Tests section: a level-2 `## Tests` heading (case-insensitive) with text before the next heading of level 1 or 2
  if (tasksText !== null && !hasTestsSection(tasksText)) lines.push(`check 3: tasks.md has no "## Tests" section with text; name the tests that prove the change works, the large tests and what needs the owner's decision, in the form of the plan template, or write "None: <the reason>"`);
  // 4. every numbered done item is named by a task's Proof: or Owner observes:
  const ledgerText = readAt(repo, `refs/heads/change/${name}`, rel('ledger.md')) ?? (existsSync(join(folder, 'ledger.md')) ? readFileSync(join(folder, 'ledger.md'), 'utf8') : null);
  const di = doneItems(repo, name, ledgerText), met = [];
  if (di.failure) lines.push(`check 4: ${di.failure}`);
  else for (const n of di.items) {
    if (di.lifecycle.has(n)) { met.push(`done item ${n}: met by the lifecycle`); continue; }
    const named = tasks.some(t => { const p = fieldAfter(t, 'Proof') ?? '', o = fieldAfter(t, 'Owner observes') ?? ''; return new RegExp(`\\bdone item ${n}\\b`).test(p) || new RegExp(`\\bdone item ${n}\\b`).test(o); });
    if (!named) lines.push(`check 4: done item ${n} of idea ${di.idea} is named by no task's Proof: or Owner observes:`);
  }
  // 4b. (K3 D4) a task's proof is something the task itself can produce: a task with a `Proof after:` line says its proof waits
  // for a later action. The field counts at the start of the task text or after ". ", never inside backticks; its value runs to the next field label.
  for (const tk of tasks) {
    const masked = tk.replace(/`[^`]*`/g, m => ' '.repeat(m.length)), at = /(?:^|\.\s)Proof after:\s*/.exec(masked); if (!at) continue;
    const rest = tk.slice(at.index + at[0].length), end = rest.search(/\b(?:Depends on|Independent|Isolated|Owner observes):/), what = (end < 0 ? rest : rest.slice(0, end)).trim().replace(/\.$/, '').trim();
    lines.push(`check 4b: a task's proof waits for ${what} (its Proof after: line), which comes after this task; give it a proof the task itself can produce, or mark the done item observed by: lifecycle: ${tk.trim().slice(0, 80)}`);
  }
  // 6a. (K3 D6) proof is kept in the change folder: a Proof: naming a path outside the repository, or under /tmp, is refused
  const roots = [...new Set([wt, repo].filter(Boolean).map(r => r.replace(/\/$/, '')))];
  for (const tk of tasks) { const bad = proofOutside(tk, roots); if (bad) lines.push(`check 6a: a task's Proof: names ${bad}, outside the repository; commit the script or output under openspec/changes/${name}/evidence/ and name that path: ${tk.trim().slice(0, 80)}`); }
  // 6b. (K3 D6) a correction does not remove a proof item the reviewed plan named, unless the disposition records the owner's words
  if (tasksText) for (const n of narrowedProofs({repo, name, ledgerText, tasksNow: tasksText, rel})) lines.push(`check 6b: proof-narrowed: ${n}; keep it, name its replacement in the disposition as Replaced proof: \`old\` → \`new\`, or record the owner's words naming the removal`);
  // 5. the CLI's task ledger agrees with the checkbox lines
  const ai = O.applyInstructions(name, {cwd: wt, env});
  if (!ai.ok) lines.push(`check 5: ${ai.failure}`);
  else if (Number(ai.data.progress?.total) !== tasks.length) lines.push(`check 5: openspec instructions apply reports ${ai.data.progress?.total} tasks, and tasks.md has ${tasks.length} checkbox lines`);
  // 6. the archive rehearsal
  const rh = rehearse({wt, name, env});
  lines.push(...rh.lines);
  return {ok: !lines.length, version: v.version, lines, met, deltas: rh.deltas, rehearsal: rh.note ?? (rh.ok ? 'passed' : 'failed'), approval: ap};
}
export const trailer = r => `Osgk-Readiness: ready; openspec ${r.version}; ${r.deltas} delta files rehearsed`;
export const render = r => r.ok ? [`plan-readiness: ready · openspec ${r.version} · ${r.deltas ? `${r.deltas} delta files rehearsed` : 'no deltas'}`, ...(r.met ?? []).map(l => `- ${l}`)].join('\n')
  : [`plan-readiness: not ready (${r.lines.length})`, ...r.lines.map(l => `- ${l}`)].join('\n');
