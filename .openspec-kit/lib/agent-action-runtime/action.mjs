import { readFile, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';
import { parseReadableYaml } from './yaml.mjs';
import { validateFactValue } from './facts.mjs';

const ACTION_KEYS = new Set(['schema','id','purpose','inputSchema','resultSchema','consumer','facts','rules','contextOrder','permittedEffects','failureRoute','procedure','frameSections','decisionModes']);
const LIST_KEYS = new Set(['facts','rules','contextOrder','permittedEffects','procedure','frameSections','decisionModes']);
const EFFECTS = new Set(['session-read','session-compare-and-swap']);
const SUPPLIERS = new Set(['git','environment','caller','osgk-preflight','openspec','openspec-status','openspec-apply']);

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
async function containedFile(root, path) {
  const full = await contained(root, path); const [actualRoot, actual] = await Promise.all([realpath(root), realpath(full)]); const rel = relative(actualRoot, actual);
  if (rel === '..' || rel.startsWith('../')) throw new Error('unsafe-canonical-rule-path');
  return actual;
}

export async function loadAction(root, id = 'governance.confirm-frame') {
  if (id !== 'governance.confirm-frame') throw new Error('unknown-action');
  const path = await containedFile(root, `.openspec-kit/config/agent-actions/${id}.yaml`);
  const action = parseActionYaml(await readFile(path, 'utf8'));
  if (action.schema !== 'osgk-agent-action/v1' || action.id !== id || action.inputSchema !== 'osgk-governed-frame-record/v1' || action.resultSchema !== 'osgk-frame-confirmation-result/v1' || action.failureRoute !== 'governance-requalification') throw new Error('unsupported-action-contract');
  if (action.permittedEffects.some((effect) => !EFFECTS.has(effect))) throw new Error('unsupported-action-effect');
  const catalog = parseReadableYaml(await readFile(await containedFile(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const rules = parseReadableYaml(await readFile(await containedFile(root, '.openspec-kit/config/agent-actions/rules.yaml'), 'utf8'));
  const factIds = new Set(catalog.facts.map(({ id: fact }) => fact));
  for (const definition of catalog.facts) {
    for (const key of ['id','valueContract','supplier','source','freshness','failure','applicability','limitation']) if (typeof definition[key] !== 'string' || !definition[key]) throw new Error(`fact-definition-incomplete:${definition.id ?? 'unknown'}:${key}`);
    if (!SUPPLIERS.has(definition.supplier) || typeof catalog.supplierImplementations?.[definition.supplier] !== 'string') throw new Error(`unknown-fact-supplier:${definition.id}:${definition.supplier}`);
  }
  if (catalog.schema !== 'osgk-fact-catalog/v1' || !Array.isArray(catalog.baseSelection) || action.facts.some((fact) => !factIds.has(fact) || !catalog.baseSelection.includes(fact))) throw new Error('unknown-or-inapplicable-fact');
  const ruleMap = new Map(rules.rules.map((rule) => [rule.id, rule]));
  const canonicalRules = [];
  for (const id2 of action.rules) {
    const rule = ruleMap.get(id2); if (!rule) throw new Error('unknown-canonical-rule');
    const sourcePath = await containedFile(root, rule.path); const content = await readFile(sourcePath, 'utf8');
    if (!rule.applicability || !content.includes(rule.anchor)) throw new Error('canonical-rule-anchor-missing');
    const start = content.indexOf(rule.anchor); const next = content.indexOf('\n## ', start + rule.anchor.length);
    const text = content.slice(start, next < 0 ? content.length : next).trim();
    canonicalRules.push({ id: id2, path: rule.path, anchor: rule.anchor, sha256: createHash('sha256').update(text).digest('hex'), text });
  }
  return { action, catalog, canonicalRules, source: await realpath(path) };
}

export async function assembleContext({ root, priorRecord = null, observations, targetFacts = [] }) {
  const loaded = await loadAction(root);
  const selectedFacts = [...loaded.action.facts, ...targetFacts];
  if (!Array.isArray(observations) || JSON.stringify(observations.map(({ definition }) => definition)) !== JSON.stringify(selectedFacts)) throw new Error('observation-selection-mismatch');
  const definitions = new Map(loaded.catalog.facts.map((definition) => [definition.id, definition]));
  for (const observation of observations) {
    const definition = definitions.get(observation.definition);
    if (!definition || observation.supplier !== definition.supplier || observation.source !== definition.source || observation.freshness !== definition.freshness || observation.limitation !== definition.limitation) throw new Error('observation-provenance-mismatch');
    validateFactValue(observation.definition, observation.value);
  }
  const values = { procedure: loaded.action.procedure, action: loaded.action, 'prior-record': priorRecord, observations, 'canonical-rules': loaded.canonicalRules, submission: { interface: 'one structured judgment on standard input or one file', classification: ['operate','build-change'], sections: loaded.action.frameSections, decisions: loaded.action.decisionModes } };
  const order = ['procedure', ...loaded.action.contextOrder, 'submission'];
  const sections = order.map((id) => ({ id, value: values[id] }));
  const digestInput = { action: loaded.action.id, priorRevision: priorRecord?.revision ?? 0, observations: observations.map(({ observedAt, ...observation }) => observation), canonicalRules: loaded.canonicalRules.map(({ id, path, anchor, sha256 }) => ({ id, path, anchor, sha256 })) };
  return { schema: 'osgk-agent-context/v1', action: loaded.action.id, order, sections, contextDigest: createHash('sha256').update(JSON.stringify(digestInput)).digest('hex'), complete: true, completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE' };
}
