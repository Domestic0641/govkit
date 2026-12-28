import {changeFile} from './paths.mjs';

export const CHANGE_DRAFT = 'change.md';

export function resolveArtifactAt(readAtFn, ref, name) {
  const path = changeFile(name), text = readAtFn(ref, path);
  return text === null ? null : {path, text};
}

export const isChangeFormat = text => /^ {0,3}# Intent(?:[ \t]+#*[ \t]*)?$/m.test(String(text ?? ''));

// The Tests bullets `- V<n> [<kind>] <behaviour> · <risk> · <proof> · task <n>` and case answers `- <entry>.<n>: <text>`: the well-formed items, the answers, and the malformed bullets.
export function plannedProofs(testsText) {
  const items = [], answers = [], bad = [];
  for (const text of String(testsText ?? '').split('\n').filter(l => /^- /.test(l))) {
    const a = /^- (\d+\.\d+):[ \t]*(.*)$/.exec(text);
    if (a) { answers.push({id: a[1], text: a[2].trim(), line: text}); continue; }
    const m = /^- V(\d+) \[([^\]]*)\] (.*) · task (\d+)\s*$/.exec(text), id = Number(m?.[1]);
    if (!m || !['suite everyday', 'suite feature', 'suite live', 'one-off', 'inspect', 'owner'].includes(m[2])) bad.push(text);
    else if (items.some(x => x.id === id)) bad.push(`V${id} is used twice: ${text}`);
    else {
      const c = / · cheaper:\s*(.+?)\s*$/.exec(m[3]);
      items.push({id, kind: m[2], task: Number(m[4]), text, ...(c ? {cheaper: c[1]} : {})});
    }
  }
  return {items, answers, bad};
}
