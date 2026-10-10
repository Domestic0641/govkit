import { readFile as instructionReadFile, realpath as instructionRealpath } from 'node:fs/promises';
import { resolve as instructionResolve, relative as instructionRelative, isAbsolute as instructionIsAbsolute, sep as instructionSep } from 'node:path';
const TOKEN = /\{\{([a-z][a-z0-9-]*)\}\}/gu;

export function resolveInstructionTemplate(template, values) {
  if (!template || typeof template.text !== 'string' || !Array.isArray(template.anchors)) throw new Error('instruction-template-invalid');
  const anchors = [...template.text.matchAll(TOKEN)].map((match) => match[1]);
  if (new Set(anchors).size !== anchors.length) throw new Error('duplicate-template-anchor');
  if (anchors.some((anchor) => !template.anchors.includes(anchor))) throw new Error('unknown-template-anchor');
  if (template.anchors.some((anchor) => !anchors.includes(anchor) || !Object.hasOwn(values, anchor))) throw new Error('missing-template-anchor');
  const rendered = template.text.replace(TOKEN, (_token, anchor) => String(values[anchor]));
  return rendered.endsWith('\n') ? rendered : `${rendered}\n`;
}

export function fenced(value) { return block(JSON.stringify(value, null, 2), 'json'); }
function block(text, language = '') {
  const runs = String(text).match(/`+/gu) ?? [];
  const fence = '`'.repeat(Math.max(3, ...runs.map((run) => run.length + 1)));
  return `${fence}${language}\n${text}\n${fence}`;
}
function scalar(value) {
  if (typeof value === 'string') return block(value);
  if (value === null) return '`null`';
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value)) return value.length ? value.map((item, index) => `${index + 1}. ${scalar(item)}`).join('\n\n') : '`[]`';
  const entries = Object.entries(value);
  return entries.length ? entries.map(([key, item]) => `**${key}**\n\n${scalar(item)}`).join('\n\n') : '`{}`';
}
function cell(value) { return JSON.stringify(value).replaceAll('|', '&#124;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }
function table(value) {
  const rows = Array.isArray(value) ? value : Object.entries(value ?? {}).map(([field, item]) => ({ field, value: item }));
  if (!rows.length) return '`[]`';
  // Multiline cells use the lossless field view instead of escaped line breaks.
  if (rows.some((row) => JSON.stringify(row).includes('\\n'))) return scalar(value);
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [`| ${columns.join(' | ')} |`, `| ${columns.map(() => '---').join(' | ')} |`, ...rows.map((row) => `| ${columns.map((key) => Object.hasOwn(row, key) ? cell(row[key]) : '—').join(' | ')} |`)].join('\n');
}
export const factPresenters = Object.freeze({
  scalar,
  path: (value) => `Path:\n\n${scalar(value)}`,
  branch: (value) => value === null ? 'Detached HEAD.' : `Branch:\n\n${scalar(value)}`,
  fields: (value) => value && typeof value === 'object' && !Array.isArray(value) ? table(value) : scalar(value),
  table,
  multiline: (value) => scalar(value),
  'target-catalog': (value) => {
    const plain = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replace(/[\r\n]/gu, ' ').replace(/([\\`*_[\]{}|])/gu, '\\$1');
    const groups = [
      ['Changes', row => row.kind === 'change'],
      ['Bugs', row => row.kind === 'improvement' && (row.improvementClass === 'bug' || row.path?.startsWith('improvements/bugs/'))],
      ['Features', row => row.kind === 'improvement' && (row.improvementClass === 'feature' || row.path?.startsWith('improvements/features/'))],
      ['Roadmaps', row => row.kind === 'roadmap'],
    ];
    const placement = row => {
      if (row.onDefaultBranch === true) return '';
      const active = (row.sources ?? []).filter(source => source.status !== 'archived');
      const local = [...new Set(active.flatMap(source => source.observedBranch ? [source.observedBranch] : source.source?.startsWith('refs/heads/') ? [source.source.slice(11)] : []))].sort();
      const remote = [...new Set(active.flatMap(source => source.source?.startsWith('refs/remotes/') ? [source.source.slice(13)] : []))].sort();
      const own = row.ownBranch ?? `${row.kind}/${row.identity}`;
      const preferred = local.includes(own) ? own : remote.find(branch => branch === `origin/${own}`) ?? remote.find(branch => branch.endsWith('/'+own)) ?? local[0] ?? remote[0];
      const label = preferred ?? (active.some(source => source.worktreeRoot && source.observedBranch === null) ? 'detached worktree' : 'placement unconfirmed');
      return ` [${plain(label)}]`;
    };
    const sections = ['Bugs/Features are improvement proposals. No label: confirmed default branch. [branch]: preferred observed location; other copies are in audit. Detached/unconfirmed placement is marked.'];
    sections.push(...groups.map(([label, select]) => {
      const rows = value.candidates.filter(row => row.status !== 'archived' && select(row));
      return `#### ${label}\n\n` + (rows.length ? rows.map(row => `- ${plain(row.identity)}${placement(row)}`).join('\n') : 'None found.');
    }));
    sections.push(value.coverage.complete ? 'Local scope: current checkout, available worktrees and local/fetched branches. No fetch.' : 'Warning: local coverage incomplete; do not infer target absence. No fetch.');
    if (value.defaultInspected === false) sections.push('Default-branch coverage is unconfirmed; labelled targets may also exist there.');
    const absent = value.coverage.sources.filter(source => source.status === 'absent' && source.diagnostic === 'registered-worktree-not-present');
    if (absent.length) sections.push(`Note: ${absent.length} registered worktree${absent.length === 1 ? ' is' : 's are'} no longer present locally; details in audit.`);
    const failures = value.coverage.sources.filter(source => !['inspected','absent'].includes(source.status));
    if (failures.length) sections.push(failures.map(source => `- ${plain(source.source)}: ${plain(source.diagnostic ?? source.status)}`).join('\n'));
    return sections.join('\n\n');
  },
  binding: (value) => scalar(value),
  'git-porcelain': (value) => value.length ? `Index/worktree columns and paths (verbatim):\n\n${block(value.join('\n'))}` : 'Clean worktree.',
});

export function observationText(observation, presentation = {}, previous, change = null) {
  const current = observation;
  const representative = current ?? previous;
  if (!representative) throw new Error('fact-observation-missing');
  const presenter = factPresenters[presentation.presenter ?? 'fields'];
  if (!presenter) throw new Error('unknown-fact-presenter');
  const valueText = (item) => !item ? 'Not observable now: no change is selected.' : item.failureResult ? `Not observable now: ${item.failureResult.diagnostic ?? item.failureResult.kind} (\`${item.failureResult.kind}\`).` : presenter(item.value);
  const same = previous && current && JSON.stringify(previous.value) === JSON.stringify(current.value) && JSON.stringify(previous.failureResult) === JSON.stringify(current.failureResult);
  const metadata = (item) => {
    if (!item) return '';
    const historicalDefinition = item === previous && current && previous.definitionDigest !== current.definitionDigest;
    return historicalDefinition
      ? `Historical definition \`${item.definitionDigest}\` differs; source and freshness cannot be assigned from the current catalog.`
      : `Source: ${presentation.source ?? item.source ?? 'unknown'} · freshness: \`${presentation.freshness ?? item.freshness ?? 'unknown'}\``;
  };
  let content;
  if (presentation.presenter === 'binding' && previous?.value && current?.value && !previous.failureResult && !current.failureResult && !same) {
    const keys = [...new Set([...Object.keys(previous.value), ...Object.keys(current.value)])].filter((key) => previous.value[key] !== current.value[key]);
    content = `Binding mismatch:\n\n${table(keys.map((field) => ({ field, before: previous.value[field] ?? null, after: current.value[field] ?? null })))}\n\n${metadata(current)}`;
  } else if (previous !== undefined && !same) content = `Before:\n\n${valueText(previous)}\n\n${metadata(previous)}\n\nAfter:\n\n${valueText(current)}\n\n${metadata(current)}`;
  else if (presentation.presenter === 'binding' && same) content = `Binding matched; no distinct mismatches.\n\n${metadata(current)}`;
  else content = `${valueText(current)}\n\n${metadata(current)}`;
  if (change && !['changed','added','removed','newly-available','newly-unavailable'].includes(change.kind)) content += `\n\nComparison: ${scalar(Object.fromEntries(Object.entries(change).filter(([key]) => !['definition','kind'].includes(key))))}`;
  return `### ${presentation.label ?? representative.definition} (\`${representative.definition}\`)${change ? ` — ${change.kind}` : ''}\n\n${content}\n\nUse: ${presentation.limitation ?? representative.limitation}`;
}

export function renderFacts(observations, previous = [], presentations = {}, selected = null, deltas = []) {
  const ids = [...new Set([...(selected ?? observations.map((item) => item.definition)), ...deltas.map((item) => item.definition)])];
  return ids.map((id) => {
    const current = observations.find((item) => item.definition === id);
    const prior = previous.find((item) => item.definition === id);
    if (!current && !prior) return `### ${presentations[id]?.label ?? id} (\`${id}\`)\n\nNot observable now: no change is selected.`;
    return observationText(current, presentations[id], prior, deltas.find((item) => item.definition === id));
  }).join('\n\n');
}

export function renderRules(contract, { referencesOnly = false, stage = null } = {}) {
  const parts = (stage ? contract.stages?.[stage]?.rules ?? [] : contract.rules).map((rule) => referencesOnly
    ? `- \`${rule.id}\`: read \`${rule.path}\` (${rule.anchor}) before relying on it.`
    : `### ${rule.id}\n\nSource: \`${rule.path}\` · condition: ${rule.applicability}\n\n${rule.text.replace(/^(#{1,6}) /gmu, (_match, hashes) => `${'#'.repeat(Math.min(6, hashes.length + 3))} `)}`);
  for (const rule of contract.conditionalRules) parts.push(`- Conditional rule \`${rule.id}\` (${rule.applicability}): applicability is unknown. If this condition affects the response, read \`${rule.path}\` (${rule.anchor}) before relying on it; otherwise no rule body is needed.`);
  return parts.join('\n\n');
}

// Source-owned instruction rendering shared by finite action families.
function instructionFailure(detail) { throw new Error('action-instruction-invalid:'+detail); }
export async function readInstructionSource(root, path) {
  if (typeof path !== 'string' || instructionIsAbsolute(path) || path.includes('\\') || path.includes('\0') || path.split('/').includes('..') || !path.startsWith('.openspec-kit/')) instructionFailure('source-path');
  const actualRoot = await instructionRealpath(root), actual = await instructionRealpath(instructionResolve(root, path)), rel = instructionRelative(actualRoot, actual);
  if (instructionIsAbsolute(rel) || rel === '..' || rel.startsWith('..' + instructionSep)) instructionFailure('source-path');
  return instructionReadFile(actual, 'utf8');
}
function headings(text) {
  let fence = false;
  return text.split('\n').flatMap((line, index) => {
    if (/^\s*```/u.test(line)) { fence = !fence; return []; }
    const match = !fence && /^(#{1,6}) (.+)$/u.exec(line);
    return match ? [{ level: match[1].length, title: match[2], index }] : [];
  });
}
const slug = title => title.toLowerCase().replace(/<[^>]*>/gu, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/gu, '-');
// Compare loaded instructions across native line endings only; preserve all other bytes.
export function instructionPresent(context, body) {
  return typeof context === 'string' && context.replace(/\r\n/gu, '\n').includes(body.replace(/\r\n/gu, '\n'));
}
export function instructionSection(text, title, anchor = false) {
  text = text.replace(/\r\n/gu, '\n');
  const list = headings(text), found = list.filter(item => (anchor ? slug(item.title) : item.title) === title);
  if (found.length !== 1) instructionFailure(`section:${title}`);
  const start = found[0], end = list.find(item => item.index > start.index && item.level <= start.level);
  return text.split('\n').slice(start.index + (anchor ? 0 : 1), end?.index).join('\n').trim();
}
