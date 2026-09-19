const TOKEN = /\{\{([a-z][a-z0-9-]*)\}\}/gu;

export function resolveInstructionTemplate(template, values) {
  if (!template || typeof template.text !== 'string' || !Array.isArray(template.anchors)) throw new Error('instruction-template-invalid');
  const supplied = new Set(Object.keys(values));
  if (template.anchors.some((anchor) => !supplied.has(anchor))) throw new Error('missing-template-anchor');
  const rendered = template.text.replace(TOKEN, (_token, anchor) => String(values[anchor]));
  if (TOKEN.test(rendered)) throw new Error('unresolved-template-anchor');
  return rendered.endsWith('\n') ? rendered : `${rendered}\n`;
}

export function fenced(value) { return `\`\`\`json\n${JSON.stringify(value, null, 2)}\n\`\`\``; }

export function observationText(observation, presentation = {}) {
  const result = observation.failureResult ? { failure: observation.failureResult } : { value: observation.value };
  const label = presentation.label ?? observation.definition;
  return `### ${label} (\`${observation.definition}\`)\n\n${fenced(result)}\n\nSource: ${observation.source} · freshness: \`${observation.freshness}\` · failure: \`${observation.failure}\`\n\nUse: ${presentation.limitation ?? observation.limitation}`;
}

export function mappedObservations(observations, mappings, anchor, presentations = {}) {
  const selected = mappings.filter((mapping) => mapping.anchor === anchor).map((mapping) => observations.find((item) => item.definition === mapping.id)).filter(Boolean);
  return selected.length ? selected.map((observation) => observationText(observation, presentations[observation.definition])).join('\n\n') : '_No applicable selected facts._';
}

export function mappedRules(rules, mappings, anchor) {
  const selected = mappings.filter((mapping) => mapping.anchor === anchor).map((mapping) => rules.find((item) => item.id === mapping.id)).filter(Boolean);
  return selected.length ? selected.map((rule) => `### ${rule.id}\n\nSource: \`${rule.path}\` · applicability: \`${rule.applicability}\` · SHA-256: \`${rule.sha256}\`\n\n${rule.text}`).join('\n\n') : '_No applicable canonical rule._';
}
