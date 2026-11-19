// The worker arrows of the framework flowchart: pure functions, shared by the server (which returns the edges in /api/data)
// and the page (which loads this file from /server/worker-edges.mjs). Not under bin/lib/, so the install manifest does not ship it.

const REVIEW_WORKER = 'review.worker';
const ISOLATED = /^by review\.isolation\b/;

// Edges from a caller to a worker: a delegate step's Invokes, and the reviewer dispatch of an action whose Isolation is
// "by review.isolation". Returns [{from, to, via}], duplicates merged.
export const workerEdges = doc => {
  const ids = new Set(doc.actions.map(a => a.id)), seen = new Set(), out = [];
  const add = (from, to, via) => { const k = [from, to, via].join('>'); if (!seen.has(k)) { seen.add(k); out.push({from, to, via}); } };
  for (const a of doc.actions) {
    for (const s of a.steps ?? []) { const to = String(s.invokes ?? '').trim(); if (to && ids.has(to)) add(a.id, to, 'invokes'); }
    if (ISOLATED.test(String(a.fields?.Isolation ?? '').trim()) && ids.has(REVIEW_WORKER)) add(a.id, REVIEW_WORKER, 'reviewer dispatch');
  }
  return out;
};

// Mermaid edge lines for the edges whose two ends are both drawn. drawn: Map (or object) from an action id to the ids of its
// drawn nodes (a shared action may be drawn more than once); name: maps a drawn id to its Mermaid node name.
export const workerEdgeLines = (edges, drawn, name = id => id) => {
  const nodes = id => (drawn instanceof Map ? drawn.get(id) : drawn[id]) ?? [];
  return edges.flatMap(e => { const to = nodes(e.to)[0]; return to === undefined ? [] : nodes(e.from).map(f => `  ${name(f)} -.->|"${e.via}"| ${name(to)}`); });
};
