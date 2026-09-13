import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';

const ACTION_KEYS = new Set(['schema','id','purpose','inputSchema','resultSchema','consumer','facts','rules','contextOrder','permittedEffects','failureRoute']);
const LIST_KEYS = new Set(['facts','rules','contextOrder','permittedEffects']);
const EFFECTS = new Set(['session-read','session-compare-and-swap']);

function parseScalar(value) { return value.trim(); }
export function parseActionYaml(text) {
  const result = {}; let list = null;
  for (const [index, raw] of text.split(/\r?\n/u).entries()) {
    if (!raw.trim() || raw.trimStart().startsWith('#')) continue;
    const item = /^  - ([^#]+)$/u.exec(raw);
    if (item && list) { result[list].push(parseScalar(item[1])); continue; }
    const pair = /^([A-Za-z][A-Za-z0-9]*):(?: (.*))?$/u.exec(raw);
    if (!pair || !ACTION_KEYS.has(pair[1])) throw Object.assign(new Error(`unsafe-action-yaml:${index + 1}`), { code: 'unsafe-action-yaml' });
    if (pair[1] in result) throw Object.assign(new Error('duplicate-action-key'), { code: 'duplicate-action-key' });
    if (LIST_KEYS.has(pair[1])) { if (pair[2]) throw new Error('action-list-must-be-block'); result[pair[1]] = []; list = pair[1]; }
    else { if (!pair[2]) throw new Error('action-scalar-required'); result[pair[1]] = parseScalar(pair[2]); list = null; }
  }
  if ([...ACTION_KEYS].some((key) => !(key in result))) throw new Error('action-definition-incomplete');
  return result;
}

async function contained(root, path) {
  if (isAbsolute(path) || path.includes('\\') || path.includes('\0')) throw new Error('unsafe-canonical-rule-path');
  const full = resolve(root, path); const rel = relative(root, full);
  if (rel === '..' || rel.startsWith('../')) throw new Error('unsafe-canonical-rule-path');
  return full;
}

export async function loadAction(root, id = 'governance.confirm-frame') {
  if (id !== 'governance.confirm-frame') throw new Error('unknown-action');
  const path = await contained(root, `.openspec-kit/config/agent-actions/${id}.yaml`);
  const action = parseActionYaml(await readFile(path, 'utf8'));
  if (action.schema !== 'osgk-agent-action/v1' || action.id !== id || action.inputSchema !== 'osgk-governed-frame-record/v1' || action.resultSchema !== 'osgk-frame-confirmation-result/v1' || action.failureRoute !== 'governance-requalification') throw new Error('unsupported-action-contract');
  if (action.permittedEffects.some((effect) => !EFFECTS.has(effect))) throw new Error('unsupported-action-effect');
  const catalog = JSON.parse(await readFile(await contained(root, '.openspec-kit/config/agent-actions/facts.json'), 'utf8'));
  const rules = JSON.parse(await readFile(await contained(root, '.openspec-kit/config/agent-actions/rules.json'), 'utf8'));
  const factIds = new Set(catalog.facts.map(({ id: fact }) => fact));
  const selected = catalog.consumers[action.consumer];
  if (!selected || action.facts.some((fact) => !factIds.has(fact) || !selected.includes(fact))) throw new Error('unknown-or-inapplicable-fact');
  const ruleMap = new Map(rules.rules.map((rule) => [rule.id, rule]));
  const canonicalRules = [];
  for (const id2 of action.rules) {
    const rule = ruleMap.get(id2); if (!rule) throw new Error('unknown-canonical-rule');
    const sourcePath = await contained(root, rule.path); const content = await readFile(sourcePath, 'utf8');
    if (!content.includes(rule.anchor)) throw new Error('canonical-rule-anchor-missing');
    canonicalRules.push({ id: id2, path: rule.path, anchor: rule.anchor, sha256: createHash('sha256').update(content).digest('hex'), content });
  }
  return { action, catalog, canonicalRules, source: await realpath(path) };
}

export async function assembleContext({ root, priorRecord = null, observations }) {
  const loaded = await loadAction(root);
  const values = { action: loaded.action, 'prior-record': priorRecord, observations, 'canonical-rules': loaded.canonicalRules };
  return { schema: 'osgk-agent-context/v1', action: loaded.action.id, order: loaded.action.contextOrder, sections: loaded.action.contextOrder.map((id) => ({ id, value: values[id] })), complete: true };
}
