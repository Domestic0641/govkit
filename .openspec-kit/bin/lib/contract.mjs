// Prints a command's contract at use (design D10, "Printing the contract at use"). The first paragraph of a command's Definition
// in framework.md is what a card shows; the paragraphs after it are the command's contract (S §8, "A command's first paragraph").
// The text is read from framework.md when the command runs, so no copy is held here. A leading "**Not built yet.**" paragraph is
// skipped, so the result is the same before and after that paragraph is removed. Node built-ins only.
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {load} from './framework.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const NOT_BUILT = /^\*\*Not built yet\.\*\*/;

// The Definition's text after its first paragraph (the card), without a "Not built yet" paragraph. '' when there is none.
export function contractText(id, root = KIT) {
  const c = load(root).commands.find(x => x.id === id);
  if (!c) throw new Error(`framework.md has no command "${id}"`);
  let rest = (c.fields.Definition ?? '').trim();
  const cut = t => { const i = t.search(/\n\s*\n/); return i < 0 ? '' : t.slice(i).replace(/^\s*\n\s*\n/, ''); };
  if (NOT_BUILT.test(rest)) rest = cut(rest);   // the mark; then the card is the next paragraph
  return cut(rest).trim();
}
export const contractHeading = id => `Contract (framework.md, command ${id}):`;
// The heading line and the text, or '' when the command has no contract paragraph.
export function contractBlock(id, root = KIT) {
  const t = contractText(id, root);
  return t ? `${contractHeading(id)}\n${t}` : '';
}
// text followed by one blank line and the contract; text alone when there is no contract.
export function withContract(text, id, root = KIT) {
  const b = contractBlock(id, root);
  return b ? `${text}\n\n${b}` : text;
}

// A script's usage names `osgk <command>` when the entry point runs it (it sets OSGK_COMMAND), and the script itself when it
// is run directly (design D4). `script` is how the usage names it, such as `node bin/rule.mjs`.
export function asCommand(usage, script, env = process.env) {
  if (!env.OSGK_COMMAND) return usage;
  return usage.split(script).join(`osgk ${env.OSGK_COMMAND}`).replace(/[ \t]+\(osgk [^)\n]*\)/g, '');
}
