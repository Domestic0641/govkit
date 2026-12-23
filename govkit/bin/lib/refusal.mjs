// A refusal: one line, `<code> (<class>): <why> <what was left>`. Shared by every command module.
export class Refusal extends Error {
  constructor(message, exit = 1) { super(message); this.name = 'Refusal'; this.exit = exit; }
}
export const NOTHING_WRITTEN = 'Nothing was written.', NOTHING_COMMITTED = 'Nothing was committed.';
export const refuse = (code, cls, text, tail = NOTHING_COMMITTED) => new Refusal(`${code} (${cls}): ${text} ${tail}`);
