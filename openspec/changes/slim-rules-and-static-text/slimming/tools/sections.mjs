// Shared by check.mjs and apply.mjs: reads the "## id" sections of the Markdown files in a folder.
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
// Map(id -> body text) over every .md file of dir that keep() accepts, in file-name order. An id in two files is an error.
export const sections = (dir, keep = () => true) => { const out = new Map();
  for (const f of readdirSync(dir).filter(f => f.endsWith('.md') && keep(f)).sort()) { let id = null;
    for (const l of readFileSync(join(dir, f), 'utf8').split('\n')) { const m = l.match(/^## (\S+)\s*$/);
      if (m) { id = m[1]; if (out.has(id)) throw new Error(`${id} is in two files`); out.set(id, ''); } else if (id) out.set(id, out.get(id) + l + '\n'); } }
  return out; };
// A reduced section: an optional "**Summary:** …" first paragraph, then the Statement.
export const reducedOf = body => { const t = body.trim(), m = t.match(/^\*\*Summary:\*\* ([^\n]+)\n\n([\s\S]*)$/); return m ? {summary: m[1].trim(), statement: m[2].trim()} : {summary: null, statement: t}; };
