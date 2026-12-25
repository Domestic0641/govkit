// Pure zero-I/O framework assembly and parsing for minimal Phase B cards, rules, records, profiles, and gates.

const CATALOGUES = [
  {heading: 'Rules', key: 'rules'},
  {heading: 'Information', key: 'information'},
  {heading: 'Profiles', key: 'profiles'},
];

const unesc = l => l.replace(/^\\(#|\*\*)/, '$1');
const escBody = t => t.split('\n').map(l => l.replace(/^(#)/, '\\$1')).join('\n').trim();

export function parse(text) {
  const lines = String(text ?? '').replace(/\r\n/g, '\n').split('\n');
  const doc = {topics: [], actions: [], rules: [], information: [], profiles: []};
  let section = null, item = null, field = null, entries = false;

  for (const line of lines) {
    const h1 = line.match(/^# (.+)$/);
    if (h1) {
      const t = h1[1].trim();
      const key = t === 'Actions' ? 'actions' : t === 'Gates' ? 'gates' : CATALOGUES.find(c => c.heading === t)?.key;
      if (key) { section = key; item = null; field = null; entries = false; continue; }
      if (!section) continue;   // the document's title
    }
    if (section === 'gates') continue;
    const h2 = line.match(/^## ([^·]+?) · (.+)$/);
    if (h2) {
      field = null; entries = false;
      const id = h2[1].trim(), title = h2[2].trim();
      if (!section) { item = {id, title, fields: {}}; doc.topics.push(item); continue; }
      if (section === 'actions') { item = {id, title, fields: {}, steps: []}; doc.actions.push(item); continue; }
      item = {id, title, fields: {}, ...(section === 'information' ? {entries: []} : {})};
      doc[section].push(item);
      continue;
    }
    if (!item) continue;
    const fm = line.match(/^\*\*([A-Za-z][A-Za-z ]*):\*\*\s*(.*)$/);
    if (fm) {
      const k = fm[1].trim(), rest = fm[2].trim();
      if (k === 'Entries' && section === 'information') { field = null; entries = true; continue; }
      entries = false; field = k;
      item.fields[k] = rest ? [unesc(rest)] : [];
      continue;
    }
    if (entries && section === 'information') {
      const em = line.match(/^- \*\*([^*]+)\*\*/);
      if (em) item.entries.push({name: em[1].trim()});
      continue;
    }
    if (field && item.fields[field]) item.fields[field].push(unesc(line));
  }

  for (const x of [doc.topics, doc.actions, ...CATALOGUES.map(c => doc[c.key])].flat()) {
    for (const k of Object.keys(x.fields)) x.fields[k] = x.fields[k].join('\n').trim();
  }
  return doc;
}

export function ruleSection({id, text}) {
  const lines = text.split('\n'), title = (lines.find(l => /^# /.test(l)) ?? `# ${id}`).slice(2).trim();
  const head = k => {
    const i = lines.findIndex(l => new RegExp(`^${k}:\\s*`).test(l));
    if (i < 0) return ['', -1];
    let j = i + 1;
    while (j < lines.length && lines[j].trim() && !/^[A-Z][a-z]+:\s/.test(lines[j]) && !/^#/.test(lines[j])) j++;
    return [lines.slice(i, j).join(' ').replace(new RegExp(`^${k}:\\s*`), '').replace(/\s+/g, ' ').trim(), j];
  };
  const [applies, aEnd] = head('Applies'), [summary, sEnd] = head('Summary');
  const body = escBody(lines.slice(Math.max(aEnd, sEnd, 1)).join('\n'));
  return [`## ${id} · ${title}`, '', '**Applies:**', applies || 'pasted', '', '**Summary:**', summary, '', '**Statement:**', body].join('\n');
}

export function recordSections(readmeText) {
  const rows = readmeText.split('\n').filter(l => /^\|/.test(l) && !/^\|[-| :]+\|$/.test(l)).slice(1)
    .map(l => l.split('|').slice(1, -1).map(c => c.trim()));
  const byId = new Map();
  for (const [recCell, kind, lives, entriesCell, tplCell] of rows) {
    const id = recCell.match(/`([^`]+)`/)?.[1];
    if (!id) continue;
    const tpl = tplCell.match(/`([^`]+)`/)?.[1] ?? `${id}.md`;
    const list = entriesCell.split(',').map(x => x.trim()).filter(Boolean);
    if (!byId.has(id)) byId.set(id, {id, kind, lives, entries: []});
    for (const name of list) byId.get(id).entries.push({name, template: `records/${tpl}`});
  }
  return [...byId.values()].map(r => [
    `## ${r.id} · ${r.id}`, '', '**Kind:**', r.kind, '', '**Lives on:**', r.lives, '', '**Entries:**',
    ...r.entries.map(e => `- **${e.name}**\n  - Template: \`${e.template}\``),
  ].join('\n'));
}

export function profileSections(yamlText) {
  const names = new Set(); let inRoles = false, inFlows = false;
  for (const l of yamlText.split('\n')) {
    if (/^roles:/.test(l)) { inRoles = true; continue; }
    if (!inRoles || /^\s*#/.test(l)) continue;
    const r = l.match(/^ {2}([a-z][a-z0-9-]*):\s*$/);
    if (r) { names.add(r[1]); inFlows = false; continue; }
    if (/^ {4}workflows:/.test(l)) { inFlows = true; continue; }
    const w = l.match(/^ {6}- ([a-z0-9-]+)/);
    if (inFlows && w) names.add(w[1]); else if (/^ {4}\S/.test(l)) inFlows = false;
  }
  return [...names].map(n => `## ${n} · ${n}\n\n**Status:**\ndraft\n\n**Model:**\nFrom host (~/.config/govkit/model-roles.yaml) and project (govkit.yaml) model settings.\n\n**Definition:**\nThe ${n} profile.\n`);
}

// The two history cells of a project's entry; `use` is what config.mjs `entryUse` found, null when it cannot tell.
function useCells(use) {
  if (!use) return ['cannot tell', 'cannot tell'];
  const count = use.changes ? `${use.changes}, last ${use.last}` : '0';
  return [use.since, use.exists ? count : `${count}; no such file`];
}
const USE_LIMITS = 'These figures say what happened, not that the list is right. Changes to a file do not show that its entry is still needed, and no changes do not show that it can go. A file that should be listed and is not cannot be seen here.';

export function gateSections(gatesConfig, revisionLabel = 'governing-kit', descriptor, minimums) {
  if (!gatesConfig?.milestones) return [];
  const d = descriptor ?? gatesConfig;
  const ms = Object.values(d.milestones ?? {});
  const ps = d.protectedSurfaces ?? gatesConfig.protectedSurfaces ?? {prefixes: []};
  const th = d.thresholds ?? gatesConfig.thresholds ?? {};
  const rb = d.readBudget ?? th.research?.inlineReadBudget ?? {};
  const ex = th.execution ?? {}, di = th.diffIsolation ?? {}, am = th.autoMerge ?? {};
  // `minimums`: the project's setting; null when it has set none; left out when no project is read.
  const own = ['reach', 'risk'].flatMap(factor => (minimums?.[factor] ?? []).map(m => [m.path, `${factor} at least ${m.minimum}`, 'the project', ...useCells(m.use)]));
  const rows = [...(ps.prefixes ?? []).map(path => [path, 'protected', 'the kit', '-', '-']), ...own];
  const table = [...(own.length ? [USE_LIMITS, ''] : []), '| Path | Asks for | Set by | Listed since | Accepted changes since |', '|---|---|---|---|---|', ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n');
  const none = minimums === null ? 'The project has set no minimum ratings in `govkit.yaml`.\n' : '';
  return [
    `## Gates · Four-milestone policy (${revisionLabel})\n`,
    `### Milestones\n${ms.map(m => `- **${m.name}**: ${m.summary}`).join('\n')}\n`,
    `### Decision rules\n` +
      `- **Plan review:** skipped only when risk, openness and reach are all low and no protected surface is touched; required for all other work, also when its plan is already approved.\n` +
      `- **Research inline budget:** <= ${rb.maxLines ?? 400} lines (${(rb.tools ?? []).join(', ')}) when min(risk, openness) <= ${th.research?.inlineMaxMinRiskOpenness ?? 'low'}.\n` +
      `- **Execution mode:** in-context (all-low unprotected, command proof, warm anchor); worker (<= ${ex.workerMaxTasks ?? 2} tasks); serial loop (>= ${ex.loopMinTasks ?? 3} tasks).\n` +
      `- **Isolation bounds:** in-context <= ${di.inContextMaxLines ?? 50} lines / ${di.inContextMaxFiles ?? 2} files / ${di.inContextMaxHunks ?? 3} hunks; worker <= ${di.workerMaxLines ?? 150} lines / ${di.workerMaxFiles ?? 5} files / ${di.workerMaxHunks ?? 12} hunks.\n` +
      `- **Auto-merge exception:** risk <= ${am.maxRisk ?? 'low'}, reach <= ${am.maxReach ?? 'low'}, unprotected, passing check, no manual scenarios or open findings.\n`,
    `### Files that matter\n${table}\n\n${none}- Capability deltas protected: ${ps.capabilityDeltasAlwaysProtected ? 'yes' : 'no'}\n`,
  ];
}
