import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

export const RULES_PATH = '.openspec-kit/config/governance-qualification/rules.json';
export const CONTRACT_PATH = '.openspec-kit/config/governance-qualification/rules.generated.json';
export const CATALOG_PATH = '.openspec-kit/docs/generated/governance-qualification-rules.md';

const topKeys = ['schemaVersion','contractVersion','reportSchema','source','operation','freshness','resultClasses','conflicts','failureMapping','publicFields','supportedReviewers','rules'];
const ruleKeys = ['id','title','field','contractVersion','applicability','precedence','possibleResults','firstSliceUse','check','supplier','source','purpose','consequence','limitation','nextLookup','excluded','order'];
const inventory = [
  ['request-identity','request.identity','validated-request','caller'],['openspec-runtime','openspec.runtime','preflight-runtime','osgk-preflight'],['openspec-health','openspec.health','preflight-health','osgk-preflight'],['openspec-schema','openspec.schema','preflight-schema','osgk-preflight'],['openspec-templates','openspec.templates','preflight-templates','osgk-preflight'],['change-identity','change.identity','compare-change-identity','caller,status,apply'],['plan-schema','plan.schema','compare-schema-identity','osgk-preflight,status,apply'],['plan-artifact-paths','plan.artifactPaths','status-artifact-paths','openspec-status'],['plan-artifacts','plan.artifacts','status-artifacts','openspec-status'],['planning-complete','plan.isPlanningComplete','status-planning-complete','openspec-status'],['plan-action-context','plan.actionContext','status-action-context','openspec-status'],['task-progress','tasks.progress','apply-progress','openspec-apply-instructions'],['task-items','tasks.items','apply-tasks','openspec-apply-instructions'],['task-state','tasks.state','apply-state','openspec-apply-instructions'],['documentation-plan','planning.documentationPlan','exact-documentation-plan-heading','schema-reported-design'],['evidence-acceptance-plan','planning.evidenceAcceptancePlan','exact-evidence-acceptance-heading','schema-reported-proposal-or-design'],['reviewer-configuration','reviewer.configuration','exact-reviewer-configuration','schema-reported-design']
];

export async function loadManifest(root = process.cwd(), path = RULES_PATH) {
  const text = await readFile(new URL(`file://${root}/${path}`), 'utf8');
  const manifest = JSON.parse(text);
  validateManifest(manifest);
  await validateSourceAnchors(manifest, root);
  return { manifest, text, sha256: createHash('sha256').update(text).digest('hex') };
}

export async function validateSourceAnchors(manifest, root) {
  const extraAnchors=[manifest.supportedReviewers.source,...manifest.rules.map(rule=>rule.nextLookup).filter(Boolean)];
  for (const reference of extraAnchors) await assertAnchor(reference,root,'manifest reference');
  for (const rule of manifest.rules) {
    await assertAnchor(rule.source,root,`${rule.id}.source`);
  }
}

async function assertAnchor(reference,root,label) {
    const [path, anchor] = reference.split('#');
    if (!path || !anchor) throw new Error(`${label} requires an exact source anchor`);
    let text;
    try { text = await readFile(new URL(`file://${root}/${path}`), 'utf8'); }
    catch { throw new Error(`${label} owner is unreadable: ${path}`); }
    const anchors = text.split(/\r?\n/).filter(line => /^#{1,6} /.test(line)).map(line => slug(line.replace(/^#{1,6} /,'')));
    if (!anchors.includes(anchor)) throw new Error(`${label} anchor is absent: ${reference}`);
}

function slug(heading) {
  return heading.toLowerCase().trim().replace(/[`*_]/g,'').replace(/[^a-z0-9 -]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-');
}

export function validateManifest(value) {
  objectExact(value, topKeys, 'manifest');
  if (value.schemaVersion !== 1 || value.contractVersion !== '1.0.0' || value.reportSchema !== 'osgk-governance-qualification-report/v1') throw new Error('unsupported manifest or contract version');
  objectExact(value.operation, ['action','operation'], 'operation');
  if (value.operation.action !== 'plan-review' || value.operation.operation !== 'preflight') throw new Error('unsupported operation');
  objectExact(value.freshness,['mode','productionPayloadInputs','observedAt'],'freshness');
  if(value.freshness.mode!=='current-invocation'||value.freshness.productionPayloadInputs!=='rejected')throw new Error('unsupported freshness contract');
  const classes=['fact','unknown','conflict','deterministic_blocker'];
  if(JSON.stringify(value.resultClasses)!==JSON.stringify(classes))throw new Error('unsupported result classes');
  if(!Array.isArray(value.conflicts)||value.conflicts.length!==3)valueError('conflicts');
  for(const conflict of value.conflicts){objectExact(conflict,['id','inputs','precedence'],`conflict ${conflict?.id}`);if(conflict.precedence!=='none'||!stringArray(conflict.inputs))valueError(`conflict ${conflict.id}`);}
  if(!value.failureMapping||typeof value.failureMapping!=='object'||Object.keys(value.failureMapping).length!==7)valueError('failureMapping');
  for(const [condition,mapping] of Object.entries(value.failureMapping)){if(!mapping||!classes.includes(mapping.class)||typeof mapping.attentionRequired!=='boolean'||![0,1].includes(mapping.exit))valueError(`failureMapping.${condition}`);}
  objectExact(value.supportedReviewers, ['models','reasoning','source'], 'supportedReviewers');
  if(JSON.stringify(value.supportedReviewers.models)!==JSON.stringify(['gpt-5.6-luna','gpt-5.6-terra','gpt-5.6-sol','gpt-6-astra'])||JSON.stringify(value.supportedReviewers.reasoning)!==JSON.stringify(['low','medium','high','xhigh','max'])||typeof value.supportedReviewers.source!=='string')throw new Error('unsupported reviewer contract');
  objectExact(value.publicFields,inventory.map(item=>item[1]),'publicFields');
  for(const [field,definition] of Object.entries(value.publicFields)){objectExact(definition,['valueSchema','inputs'],`publicFields.${field}`);if(typeof definition.valueSchema!=='string'||!definition.valueSchema||!stringArray(definition.inputs))valueError(`publicFields.${field}`);}
  if (!Array.isArray(value.rules) || value.rules.length === 0) throw new Error('rules must be a non-empty array');
  const ids = new Set(), fields = new Set(), orders = new Set();
  for (const [index,rule] of value.rules.entries()) {
    objectExact(rule, ruleKeys, `rule ${rule?.id ?? '?'}`);
    for (const key of ['id','title','field','contractVersion','applicability','precedence','firstSliceUse','check','supplier','source','purpose','consequence','limitation']) if (typeof rule[key] !== 'string' || !rule[key]) throw new Error(`${rule.id ?? 'rule'}.${key} must be a non-empty string`);
    if(rule.contractVersion!==value.contractVersion||rule.applicability!=='plan-review.preflight'||JSON.stringify(rule.possibleResults)!==JSON.stringify(classes))throw new Error(`${rule.id}.contract metadata is invalid`);
    const expected=inventory[index];if(!expected||JSON.stringify([rule.id,rule.field,rule.check,rule.supplier])!==JSON.stringify(expected))throw new Error(`rule inventory mismatch at ${index}`);
    if (!Array.isArray(rule.excluded) || rule.excluded.length === 0) throw new Error(`${rule.id}.excluded must declare judgments`);
    if (!Number.isInteger(rule.order) || rule.order < 1) throw new Error(`${rule.id}.order must be positive`);
    if (ids.has(rule.id) || fields.has(rule.field) || orders.has(rule.order)) throw new Error(`duplicate rule id, field, or order: ${rule.id}`);
    ids.add(rule.id); fields.add(rule.field); orders.add(rule.order);
    if (!rule.source.includes('#')) throw new Error(`${rule.id}.source requires an exact anchor`);
  }
  if (value.rules.some((rule, index) => rule.order !== index + 1)) throw new Error('rules must be in contiguous presentation order');
  if (JSON.stringify(value).includes('deterministic facts, deterministic gates, constraints, and human judgment')) throw new Error('historical taxonomy is excluded');
  return value;
}

function objectExact(value, keys, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${label} must be an object`);
  const actual = Object.keys(value).sort(); const expected = [...keys].sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`${label} has unknown or missing fields: ${actual.join(',')}`);
}

export function normalizedContract(manifest) {
  return {schemaVersion:manifest.schemaVersion,contractVersion:manifest.contractVersion,reportSchema:manifest.reportSchema,source:manifest.source,operation:manifest.operation,freshness:manifest.freshness,resultClasses:manifest.resultClasses,conflicts:manifest.conflicts,failureMapping:manifest.failureMapping,publicFields:manifest.publicFields,supportedReviewers:manifest.supportedReviewers,rules:manifest.rules.map(({id,title,field,contractVersion,applicability,precedence,possibleResults,firstSliceUse,check,supplier,source,consequence,limitation,nextLookup,excluded,order})=>({id,title,field,contractVersion,applicability,precedence,possibleResults,firstSliceUse,check,supplier,source,consequence,limitation,nextLookup,excluded,order}))};
}

function stringArray(value){return Array.isArray(value)&&value.length>0&&value.every(item=>typeof item==='string'&&item.length>0);}
function valueError(label){throw new Error(`${label} is invalid`);}

export function stableJson(value) { return `${JSON.stringify(sort(value), null, 2)}\n`; }
function sort(value) { if (Array.isArray(value)) return value.map(sort); if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k=>[k,sort(value[k])])); return value; }

export function renderCatalog(manifest) {
  const sections = manifest.rules.map(r=>{const definition=manifest.publicFields[r.field];return `### ${r.title}\n\n- **Fact-definition ID:** \`${r.id}\` (the v1 report retains this as \`ruleId\`).\n- **Report field:** \`${r.field}\`.\n- **Meaning and rationale:** ${r.purpose}\n- **Provenance:** Read ${definition.inputs.map(value=>`\`${value}\``).join(', ')} through \`${r.supplier}\`; validate with \`${r.check}\`. [Canonical source](../../../${r.source}).\n- **Value shape:** \`${definition.valueSchema}\`.\n- **Possible structural outcomes:** ${r.possibleResults.map(value=>`\`${value}\``).join(', ')}. ${r.precedence}.\n- **If attention is required:** ${r.consequence}\n- **Limitation:** ${r.limitation}\n- **Does not decide:** ${r.excluded.map(value=>`\`${value}\``).join(', ')}.\n${r.nextLookup?`- **Safe next lookup:** [canonical guidance](../../../${r.nextLookup}).\n`:''}`;}).join('\n').trimEnd();
  return `<!-- Generated from ${manifest.source}; do not edit. -->\n# Governance qualification fact catalog\n\nThis catalog defines the meaning, provenance, rationale, and limits of facts in contract \`${manifest.reportSchema}\` version \`${manifest.contractVersion}\`. It does not tell a lifecycle phase how to act on those facts. A future rule catalog may serve several lifecycle phases, and a lifecycle procedure may own narrower rules. No current Plan Review procedure consumes this report automatically.\n\nProduction observations are current-invocation only. The report is advisory: it does not establish phase, authority, approval, acceptance, quality, strategy, or readiness.\n\n\`\`\`mermaid\nflowchart LR\n  R[Explicit request] --> P[Existing OSGK preflight]\n  P --> S[OpenSpec Status and Apply Instructions]\n  S --> N[Neutral observations]\n  N --> F[Fact definitions]\n  F --> A[Advisory v1 report]\n\`\`\`\n\n## Fact catalog\n\n${sections}\n`;
}
