import { readFile } from 'node:fs/promises';

export function source(supplier, command, path, identity, observedValue) { return {supplier,command,path,identity,observedValue}; }
export function get(value, path, type) {
  let current = value;
  for (const part of path.split('.')) current = current?.[part];
  const actual = Array.isArray(current) ? 'array' : current === null ? 'null' : typeof current;
  if (actual !== type) throw new Error(`${path} expected ${type}, received ${actual}`);
  return current;
}

export async function planningObjects(artifactPaths) {
  const texts = {};
  for (const [id, path] of Object.entries(artifactPaths)) texts[id] = await readFile(path, 'utf8');
  const count = (text, heading) => text.split(/\r?\n/).filter(line => line === heading).length;
  const proposalLines = texts.proposal.split(/\r?\n/);
  const evidenceStart = proposalLines.findIndex(line => line === '## Evidence and Acceptance Plan');
  const evidenceEndOffset = evidenceStart < 0 ? -1 : proposalLines.slice(evidenceStart + 1).findIndex(line => /^#{1,2} /.test(line));
  const evidenceLines = evidenceStart < 0 ? [] : proposalLines.slice(evidenceStart + 1, evidenceEndOffset < 0 ? proposalLines.length : evidenceStart + 1 + evidenceEndOffset);
  const labels = evidenceLines.map(line => line.match(/^#{3,6} (Automated Evidence|Human Acceptance) (\d+): (.+)$/u)).filter(Boolean)
    .map(([, kind, number, claim]) => ({ kind, number: Number(number), claim }));
  const automated = labels.filter(label => label.kind === 'Automated Evidence');
  const human = labels.filter(label => label.kind === 'Human Acceptance');
  const sequential = group => group.length > 0 && group.every((label, index) => label.number === index + 1 && label.claim.trim().length > 0);
  return {
    documentationPlan: {
      artifactPath: artifactPaths.design,
      heading: '## Documentation Plan',
      canonicalCount: count(texts.design, '## Documentation Plan'),
      misplacedCount: count(texts.proposal, '## Documentation Plan')
    },
    evidenceAcceptancePlan: {
      artifactPath: artifactPaths.proposal,
      heading: '## Evidence and Acceptance Plan',
      canonicalCount: count(texts.proposal, '## Evidence and Acceptance Plan'),
      misplacedCount: count(texts.design, '## Evidence and Acceptance Plan'),
      labels: { automatedCount: automated.length, humanCount: human.length, sequential: sequential(automated) && sequential(human) }
    }
  };
}

export async function reviewerConfiguration(artifactPath, supported) {
  const text = await readFile(artifactPath, 'utf8');
  const lines = text.split(/\r?\n/);
  const sections = lines.map((line,index)=>line==='## Review configuration'?index:-1).filter(index=>index>=0);
  if (sections.length === 0) return {status:'not-configured',artifactPath,model:null,reasoning:null};
  if (sections.length !== 1) return {status:'invalid',artifactPath,model:null,reasoning:null};
  const start = sections[0];
  const endOffset = lines.slice(start + 1).findIndex(line => /^## /.test(line));
  const section = lines.slice(start + 1, endOffset < 0 ? lines.length : start + 1 + endOffset);
  const candidates = section.filter(line => line.startsWith('- **Isolated Stage 1 reviewer:**'));
  if (candidates.length === 0) return {status:'not-configured',artifactPath,model:null,reasoning:null};
  if (candidates.length !== 1) return {status:'invalid',artifactPath,model:null,reasoning:null};
  const match = candidates[0].match(/^- \*\*Isolated Stage 1 reviewer:\*\* ([^,]+), reasoning ([^ ]+)$/);
  if (!match) return {status:'invalid',artifactPath,model:null,reasoning:null};
  const [,model,reasoning] = match;
  return {status:supported.models.includes(model)&&supported.reasoning.includes(reasoning)?'supported':'invalid',artifactPath,model,reasoning};
}

export function artifactPath(status, id) {
  const record = status?.artifactPaths?.[id];
  if (Array.isArray(record?.existingOutputPaths) && record.existingOutputPaths.length === 1) return record.existingOutputPaths[0];
  if (typeof record?.resolvedOutputPath === 'string' && !record.resolvedOutputPath.includes('*')) return record.resolvedOutputPath;
  throw new Error(`artifactPaths.${id} does not resolve exactly one readable artifact`);
}
