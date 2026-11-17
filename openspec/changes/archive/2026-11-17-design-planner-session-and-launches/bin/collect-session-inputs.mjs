#!/usr/bin/env node
// Change-local apparatus for design-planner-session-and-launches (design D3).
// Run from the worktree root. It never edits a ledger, a draft of another
// change, `openspec-kit2/` or the kit.
//
//   (no option)         collect: write README.md, rows.md, mentions.md and
//                       sources.md into W/conversion/sessions/. Refuses when
//                       any of them exists.
//   --dry-run           print the collection counts; write nothing.
//   --check             read-only: check the filled files and the drafts
//                       (design D3). Exit 1 when any check fails.
//   --drafts-problems   read-only: start the front end on a free local port,
//                       print what /api/drafts reports, stop it.
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:net';

const SELF = 'openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs';
const W = 'roadmaps/action-framework-conversion/workspace';
const K = 'openspec-kit2';
const OUT = join(W, 'conversion', 'sessions');
const DRAFT = join(W, 'drafts', 'sessions.md');
const MAPPING = join(W, 'drafts', 'sessions.mapping.md');
const BASE = '137ebaa38e99b4caf87b705976ca4f1d8f2d5a80'; // this change's base
const LEDGER_BASE = '64424a6f'; // the frame ledger's recorded kit commit
const A6A_BASE = '2a15af7a'; // A6a's base: its drift notes end here
const HOMES = ['drafted', 'held-text', 'carried', 'retired', 'after-cutover'];
const DISPOSITIONS = ['replaced', 'kept', 'background'];

// The launch, session and cleanup sources A6b reads (design D4): every source
// a collected row cites, the cleanup helpers, and every changed kit file whose
// diff names a launch, session or cleanup word (see `outsideList` below).
const SOURCES = [
  '.openspec-kit/standards/harness-workspaces.md',
  '.openspec-kit/standards/operations-and-handoffs.md',
  '.openspec-kit/standards/isolated-agent-profiles.md',
  '.openspec-kit/templates/agents-block.md',
  '.openspec-kit/config/model-roles.yaml',
  '.openspec-kit/config/session-admission.yaml',
  '.openspec-kit/bin/session-handoff.mjs',
  '.openspec-kit/lib/session-handoff/admission.mjs',
  '.openspec-kit/lib/session-handoff/index.mjs',
  '.openspec-kit/lib/session-handoff/launch.mjs',
  '.openspec-kit/lib/session-handoff/paseo.mjs',
  '.openspec-kit/lib/session-handoff/profiles.mjs',
  '.openspec-kit/lib/session-handoff/review.mjs',
  '.openspec-kit/lib/session-handoff/snapshot.mjs',
  '.openspec-kit/bin/paseo-workspace.mjs',
  '.openspec-kit/lib/governed-workspace.mjs',
  '.openspec-kit/bin/branch-cleanup.mjs',
  '.openspec-kit/lib/branch-cleanup.mjs',
  '.openspec-kit/lib/local-residue.mjs',
  '.openspec-kit/pi/package/extensions/index.ts',
  '.openspec-kit/pi/package/README.md',
  'openspec/specs/governed-work/spec.md',
  'openspec/specs/roadmap-development/spec.md',
  'openspec/specs/default-branch-integration/spec.md',
  'openspec/specs/change-completion/spec.md',
  '.agents/skills/osgk-change-initiate/SKILL.md',
  '.agents/skills/osgk-roadmap-develop/SKILL.md',
  '.agents/skills/osgk-change-complete/SKILL.md',
  '.agents/skills/osgk-change-execute/SKILL.md',
  '.agents/skills/osgk-plan-review/SKILL.md',
  '.agents/skills/osgk-change-review/SKILL.md',
  '.openspec-kit/standards/review-and-response.md',
  '.openspec-kit/docs/governance-confirmation.md',
  '.openspec-kit/lib/integrate.mjs',
  'openspec/specs/governed-review/spec.md',
  'openspec/specs/agent-action-runtime/spec.md',
  'AGENTS.md',
];
// Where changed kit files are looked for, and the words that mark a launch,
// session or cleanup change in a diff line.
const KIT_PATHS = ['.openspec-kit', '.agents/skills', 'openspec/specs', '.pi', 'AGENTS.md'];
const KIT_TEST = /(^|\/)(tests?|fixtures)\/|\.test\./;
const KIT_WORDS = /paseo|session-handoff|planner session|work session|launch|review-poll|branch-cleanup|close-source|mark-planner|worktree/i;

// Where a mention of Paseo or of today's launch helper is looked for.
// `adopted`: adopted or drafted text, which needs replacement text.
// `background`: non-normative documents, listed and not redrafted.
const PATTERNS = [['paseo', /paseo/i], ['session-launch', /session-launch/], ['session-handoff', /session-handoff/]];
const mdFiles = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => join(dir, f)) : []);
const mentionFiles = () => [
  ...[join(K, 'framework.md'), ...mdFiles(join(W, 'drafts')).filter((f) => f !== DRAFT && f !== MAPPING)].map((f) => [f, 'adopted']),
  ...[join(K, 'README.md'), join(K, 'runtime.md'), ...mdFiles(join(K, 'docs')), ...mdFiles(join(K, 'schema'))].filter((f) => existsSync(f)).map((f) => [f, 'background']),
];

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim());
const esc = (s) => s.replace(/(?<!\\)\|/g, '\\|');

function collectRows() {
  const rows = [];
  for (const line of readFileSync(join(W, 'conversion', 'routing', 'held-rows.md'), 'utf8').split('\n')) {
    if (!line.startsWith('|') || !line.includes('design: A6b')) continue;
    const c = cells(line);
    rows.push({ ledger: c[0], row: c[1], kind: c[2], topic: c[3], source: c[4], statement: c[5], note: c[6], a6a: `${c[7]}: ${c.slice(8).join(' \\| ')}` });
  }
  return rows;
}

function collectMentions() {
  const out = [];
  for (const [file, scope] of mentionFiles()) {
    let item = '(top)';
    readFileSync(file, 'utf8').split('\n').forEach((text, i) => {
      if (/^#{1,3} /.test(text)) item = text.replace(/^#+ /, '').trim();
      const hits = PATTERNS.filter(([, re]) => re.test(text)).map(([name]) => name);
      if (!hits.length) return;
      const at = text.search(/paseo|session-launch|session-handoff/i);
      const from = Math.max(0, at - 90);
      const excerpt = (from ? '…' : '') + text.slice(from, at + 150).trim() + (text.length > at + 150 ? '…' : '');
      out.push({ file, line: i + 1, scope, item, patterns: hits.join(', '), excerpt });
    });
  }
  return out;
}

function collectSources(rows) {
  const drift = readFileSync(join(W, 'conversion', 'routing', 'drift.md'), 'utf8');
  const numstat = (from, f) => { const s = git('diff', '--numstat', from, BASE, '--', f); return s ? `+${s.split('\t')[0]} -${s.split('\t')[1]}` : 'unchanged'; };
  const files = SOURCES.map((f) => ({
    file: f,
    exists: existsSync(f),
    full: numstat(LEDGER_BASE, f),
    sinceA6a: numstat(A6A_BASE, f),
    inA6aDrift: drift.includes(f) ? 'yes' : 'no',
    citedBy: rows.filter((r) => r.source.includes(f)).length,
  }));
  const archived = [...new Set(git('diff', '--name-only', '--diff-filter=A', LEDGER_BASE, BASE, '--', 'openspec/changes/archive').split('\n').filter(Boolean).map((p) => p.split('/')[3]))].sort();
  const uncited = [...new Set(rows.flatMap((r) => [...r.source.matchAll(/`([^`#]+)(?:#[^`]*)?`/g)].map((m) => m[1])))].filter((p) => /[/.]/.test(p) && !p.startsWith('conversion/') && !SOURCES.includes(p));
  // Changed kit files that are not in the list and whose diff names a launch,
  // session or cleanup word. Expected: none.
  const outsideList = git('diff', '--name-only', LEDGER_BASE, BASE, '--', ...KIT_PATHS).split('\n').filter((f) => f && !KIT_TEST.test(f) && !SOURCES.includes(f))
    .map((f) => ({ file: f, lines: git('diff', LEDGER_BASE, BASE, '--', f).split('\n').filter((l) => /^[+-](?![+-])/.test(l) && KIT_WORDS.test(l)).length }))
    .filter((x) => x.lines > 0);
  return { files, archived, uncited, outsideList };
}

function consumers() {
  const ids = ['session-launch', 'worktree', 'branch-cleanup', 'model-roles', 'reviewer-dispatch'];
  const out = {};
  for (const dir of readdirSync(join(W, 'conversion')).sort()) {
    const file = join(W, 'conversion', dir, 'ledger.md');
    if (!existsSync(file)) continue;
    const lines = readFileSync(file, 'utf8').split('\n').filter((l) => l.startsWith('|'));
    for (const id of ids) { const n = lines.filter((l) => l.includes(`command:${id}`)).length; if (n) (out[id] ||= {})[dir] = n; }
  }
  return out;
}

function summary() {
  const rows = collectRows();
  const mentions = collectMentions();
  const sources = collectSources(rows);
  const count = (xs, key) => xs.reduce((o, x) => ((o[key(x)] = (o[key(x)] || 0) + 1), o), {});
  return {
    rows, mentions, sources,
    counts: {
      base: BASE,
      at: git('rev-parse', 'HEAD'),
      rows: rows.length,
      rowsByLedger: count(rows, (r) => r.ledger),
      rowsByKind: count(rows, (r) => r.kind),
      mentions: mentions.length,
      mentionsAdopted: mentions.filter((m) => m.scope === 'adopted').length,
      mentionsBackground: mentions.filter((m) => m.scope === 'background').length,
      mentionsByFile: count(mentions, (m) => m.file),
      sources: sources.files.length,
      sourcesChanged: sources.files.filter((f) => f.full !== 'unchanged').length,
      sourcesChangedSinceA6a: sources.files.filter((f) => f.sinceA6a !== 'unchanged').length,
      sourcesMissing: sources.files.filter((f) => !f.exists).map((f) => f.file),
      citedOutsideList: sources.uncited,
      changedKitFilesOutsideList: sources.outsideList,
      archivedInRange: sources.archived.length,
      ledgerRowsCitingCommands: consumers(),
    },
  };
}

function collect(dry) {
  const { rows, mentions, sources, counts } = summary();
  if (dry) { console.log(JSON.stringify(counts, null, 2)); return; }
  const names = ['README.md', 'rows.md', 'mentions.md', 'sources.md'];
  const present = names.filter((n) => existsSync(join(OUT, n)));
  if (present.length) { console.error(`refused: ${present.join(', ')} already in ${OUT}; the collection runs once`); process.exit(1); }
  mkdirSync(OUT, { recursive: true });
  const head = `Collected by \`${SELF}\` at \`${counts.at}\` (base \`${BASE.slice(0, 8)}\`).`;

  let md = `# Launch and session rows\n\n${head} These are the rows that \`conversion/routing/held-rows.md\` places \`governance-today\` with "design: A6b". That file and the ledgers stay as they are. Fill **Home** and **Locator** (design D5).\n\n| Ledger | Row | Kind | Topic | Source | Statement | Note | A6a placement | Home | Locator |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of rows) md += `| ${r.ledger} | ${r.row} | ${r.kind} | ${r.topic} | ${r.source} | ${r.statement} | ${r.note} | ${r.a6a} | | |\n`;
  md += `\n## Drift\n\nNew launch, session or cleanup statements found in the drift (design D4) are added here by the drafting sitting, as rows \`SD1\`, \`SD2\` and so on, and placed like the rows above.\n\n| Ledger | Row | Kind | Topic | Source | Statement | Note | A6a placement | Home | Locator |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  writeFileSync(join(OUT, 'rows.md'), md);

  const table = (scope) => {
    let t = '| File | Line | Item | Names | Excerpt | Disposition | Locator or reason |\n|---|---|---|---|---|---|---|\n';
    for (const m of mentions.filter((x) => x.scope === scope)) t += `| \`${m.file}\` | ${m.line} | ${esc(m.item)} | ${m.patterns} | ${esc(m.excerpt)} | | |\n`;
    return t;
  };
  writeFileSync(join(OUT, 'mentions.md'), `# Mentions of Paseo and of today's launch helper\n\n${head} One row for each line that names Paseo, \`session-launch\` or \`session-handoff\`. Line numbers are those at the base; the files are not edited. Fill **Disposition** and **Locator or reason** (design D5).\n\n## Adopted and drafted text\n\n${table('adopted')}\n## Background documents\n\nListed and given a disposition; not redrafted in this change.\n\n${table('background')}`);

  let s = `# Launch, session and cleanup sources\n\n${head} The ledgers were read at \`${LEDGER_BASE}\`. A6a's drift notes (\`conversion/routing/drift.md\`) cover \`${LEDGER_BASE}\` to \`${A6A_BASE}\` for the files they name.\n\n| Source | \`${LEDGER_BASE}\` to base | \`${A6A_BASE}\` to base | Named in A6a's drift notes | Cited by rows |\n|---|---|---|---|---|\n`;
  for (const f of sources.files) s += `| \`${f.file}\` | ${f.exists ? f.full : 'missing at base'} | ${f.exists ? f.sinceA6a : ''} | ${f.inA6aDrift} | ${f.citedBy} |\n`;
  s += `\n## Changed kit files outside the list (${sources.outsideList.length})\n\nNon-test files under ${KIT_PATHS.map((p) => `\`${p}\``).join(', ')} that changed between \`${LEDGER_BASE}\` and the base, are not in the table above, and have a diff line that names a launch, session or cleanup word. Expected: none.\n\n${sources.outsideList.length ? sources.outsideList.map((x) => `- \`${x.file}\`: ${x.lines} lines`).join('\n') : 'None.'}\n`;
  s += `\n## Changes archived in the range (${sources.archived.length})\n\n${sources.archived.map((a) => `- \`${a}\``).join('\n')}\n`;
  writeFileSync(join(OUT, 'sources.md'), s);

  const list = (o) => Object.entries(o).map(([k, v]) => `- ${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`).join('\n');
  writeFileSync(join(OUT, 'README.md'), `# Sessions conversion (A6b)\n\nBase: \`${BASE.slice(0, 8)}\`. Collected at: \`${counts.at}\`. Command: \`node ${SELF}\` from the worktree root. The same script with \`--check\` checks the filled files and the drafts.\n\n## Rows\n\n${counts.rows} rows (\`rows.md\`).\n\n${list(counts.rowsByLedger)}\n\nBy kind:\n\n${list(counts.rowsByKind)}\n\n## Mentions\n\n${counts.mentions} lines (\`mentions.md\`): ${counts.mentionsAdopted} in adopted and drafted text, ${counts.mentionsBackground} in background documents.\n\n${list(counts.mentionsByFile)}\n\n## Sources\n\n${counts.sources} files (\`sources.md\`): ${counts.sourcesChanged} changed between \`${LEDGER_BASE}\` and the base, ${counts.sourcesChangedSinceA6a} of them after \`${A6A_BASE}\`. ${counts.archivedInRange} changes were archived in the range.\n\n## Ledger rows whose Destination names a command this design redefines\n\nThe ledgers are not edited. The replacement text keeps these rows covered (design D5, clause tables).\n\n${list(counts.ledgerRowsCitingCommands)}\n\n## Home vocabulary (\`rows.md\`)\n\n- \`drafted\`: carried by an item of \`drafts/sessions.md\`; the locator names it.\n- \`held-text\`: carried by replacement text held for A4b; the locator names the held item in \`drafts/sessions.mapping.md\`.\n- \`carried\`: already carried by adopted or drafted text that stays as it is; the locator names it.\n- \`retired\`: not carried after cutover; the locator gives the reason and the owner direction.\n- \`after-cutover\`: belongs to a later item; the locator names its owner.\n\n## Disposition vocabulary (\`mentions.md\`)\n\n- \`replaced\`: replacement text is held for A4b; the locator names the held item.\n- \`kept\`: still correct under this design; the reason says why. Never used for a line that names Paseo or \`session-launch\` in adopted or drafted text.\n- \`background\`: a non-normative document outside adoption; the reason names what it describes and who owns any later edit.\n`);
  console.log(JSON.stringify(counts, null, 2));
}

function tableRows(file, heading) {
  if (!existsSync(file)) return null;
  const out = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.startsWith('|') || /^\|\s*-/.test(line)) continue;
    const c = cells(line);
    if (c[0] === heading) continue;
    out.push(c);
  }
  return out;
}

function check() {
  const { rows, mentions, sources } = summary();
  const fail = {};
  const add = (k, v) => (fail[k] ||= []).push(v);

  const filled = tableRows(join(OUT, 'rows.md'), 'Ledger');
  if (!filled) add('rows', 'rows.md is missing');
  else {
    for (const r of rows) {
      const c = filled.find((x) => x[0] === r.ledger && x[1] === r.row);
      if (!c) { add('rows', `${r.ledger} ${r.row}: row missing`); continue; }
      const home = c[c.length - 2], locator = c[c.length - 1];
      if (!HOMES.includes(home)) add('rows', `${r.ledger} ${r.row}: Home "${home}" is not in the vocabulary`);
      if (!locator) add('rows', `${r.ledger} ${r.row}: no Locator`);
    }
    for (const c of filled.filter((x) => /^SD\d+$/.test(x[1]))) {
      if (!HOMES.includes(c[c.length - 2]) || !c[c.length - 1]) add('rows', `${c[1]}: drift row without a Home or Locator`);
    }
  }

  const done = tableRows(join(OUT, 'mentions.md'), 'File');
  if (!done) add('mentions', 'mentions.md is missing');
  else for (const m of mentions) {
    const c = done.find((x) => x[0] === `\`${m.file}\`` && Number(x[1]) === m.line);
    if (!c) { add('mentions', `${m.file}:${m.line}: row missing`); continue; }
    const disposition = c[c.length - 2], why = c[c.length - 1];
    if (!DISPOSITIONS.includes(disposition)) add('mentions', `${m.file}:${m.line}: Disposition "${disposition}" is not in the vocabulary`);
    else if (m.scope === 'adopted' && /paseo|session-launch/.test(m.patterns) && disposition !== 'replaced') add('mentions', `${m.file}:${m.line}: names Paseo or session-launch in adopted or drafted text and is not \`replaced\``);
    if (!why) add('mentions', `${m.file}:${m.line}: no locator or reason`);
  }

  if (!existsSync(DRAFT)) add('neutral', `${DRAFT} is missing`);
  else {
    const lines = readFileSync(DRAFT, 'utf8').split('\n');
    let h1 = 0, adapters = false, kitSource = false, sawAdapters = false;
    lines.forEach((text, i) => {
      if (/^# /.test(text)) { h1++; adapters = /^# Harness adapters\b/.test(text); sawAdapters ||= adapters; }
      // The opening note is the text between the title and the first section
      // heading. No item may sit there, or it would escape this check.
      if (h1 < 2 && /^#{2,} /.test(text)) add('neutral', `${DRAFT}:${i + 1}: an item heading before the first \`# \` section heading`);
      if (/^\*\*Kit source:\*\*/.test(text)) kitSource = true;
      else if (kitSource && (text.trim() === '' || /^#/.test(text) || /^\*\*[^*]+:\*\*/.test(text))) kitSource = false;
      if (h1 < 2 || adapters || kitSource) return;
      if (/paseo/i.test(text) || /\bPi\b/.test(text) || /claude code/i.test(text)) add('neutral', `${DRAFT}:${i + 1}: ${text.trim().slice(0, 140)}`);
    });
    if (!sawAdapters) add('neutral', `${DRAFT}: no \`# Harness adapters\` section`);
  }

  const driftFile = join(OUT, 'drift.md');
  if (!existsSync(driftFile)) add('drift', 'drift.md is missing');
  else {
    const drift = readFileSync(driftFile, 'utf8');
    for (const f of sources.files.filter((x) => x.full !== 'unchanged')) if (!drift.includes(f.file)) add('drift', `${f.file}: changed and not named in drift.md`);
  }
  for (const x of sources.outsideList) add('drift', `${x.file}: a changed kit file outside the source list names a launch, session or cleanup word on ${x.lines} diff lines`);

  const allowed = [`${OUT}/`, DRAFT, MAPPING, join(W, 'STATUS.md'), 'openspec/changes/design-planner-session-and-launches/'];
  const mergeBase = git('merge-base', 'HEAD', 'main');
  const changed = [...new Set([...git('diff', '--name-only', mergeBase, 'HEAD').split('\n'), ...execFileSync('git', ['status', '--porcelain', '--untracked-files=all'], { encoding: 'utf8' }).split('\n').filter(Boolean).map((l) => l.slice(3).split(' -> ').pop())].filter(Boolean))];
  for (const p of changed) if (!allowed.some((a) => (a.endsWith('/') ? p.startsWith(a) : p === a))) add('scope', p);

  const sections = ['rows', 'mentions', 'neutral', 'drift', 'scope'];
  console.log(JSON.stringify({ mergeBase, checked: { rows: rows.length, mentions: mentions.length, changedSources: sources.files.filter((x) => x.full !== 'unchanged').length, changedPaths: changed.length }, failures: Object.fromEntries(sections.map((s) => [s, fail[s] || []])) }, null, 2));
  process.exit(Object.keys(fail).length ? 1 : 0);
}

async function draftsProblems() {
  const port = await new Promise((res) => { const s = createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
  const server = spawn(process.execPath, [join(K, 'bin', 'framework-server.mjs'), '--host', '127.0.0.1', '--port', String(port), '--kit', '.'], { stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  server.stdout.on('data', (d) => (log += d)); server.stderr.on('data', (d) => (log += d));
  try {
    for (let i = 0; i < 50 && !log.includes('framework tool on'); i++) await new Promise((r) => setTimeout(r, 100));
    const d = await (await fetch(`http://127.0.0.1:${port}/api/drafts`)).json();
    console.log(`actions: ${d.doc.actions.length}`);
    console.log(`problems: ${d.problems.length}`);
    for (const p of d.problems) console.log(`- ${p}`);
  } finally { server.kill(); }
}

const arg = process.argv[2];
if (arg === '--check') check();
else if (arg === '--drafts-problems') await draftsProblems();
else if (arg === '--dry-run' || arg === undefined) collect(arg === '--dry-run');
else { console.error(`unknown option ${arg}`); process.exit(2); }
