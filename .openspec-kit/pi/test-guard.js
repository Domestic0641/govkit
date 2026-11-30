// The guard for test sessions (change routes-that-start-sessions, design D5). Installed as
// .pi/extensions/osgk-test-guard.js by `test-env build` only; `install` never writes it. On Pi's `tool_call` event it refuses
// a call whose input names a path under ~/.config/ or ~/.cache/paseo-windows/ (as `~`, `$HOME` or the absolute path), or
// whose tool name reaches a Windows host. Every other call goes through.
// Its limit: it is a path check on the call's input, not a sandbox. A command that builds the path at run time gets past it.
import {homedir} from 'node:os';

const DIRS = ['.config/', '.cache/paseo-windows/'];
const TOOLS = [/^mcp__rdp/, /^mcp__work-laptop/, /^mcp__home-laptop/, /^windows_host_connect$/];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The patterns, for a home folder: each directory as `~/`, `$HOME/`, `${HOME}/` and the absolute path.
export function patterns(home = homedir()) {
  return DIRS.flatMap(d => [`~/${d}`, `$HOME/${d}`, `\${HOME}/${d}`, `${home.replace(/\/$/, '')}/${d}`].map(text => ({text, re: new RegExp(esc(text))})));
}
// The guard's decision for one call: null to let it through, or {block: true, reason}.
export function decide({toolName, input}, home = homedir()) {
  const tool = String(toolName ?? '');
  const t = TOOLS.find(re => re.test(tool));
  if (t) return {block: true, reason: `osgk test guard: this is a test checkout, and the tool ${tool} reaches a Windows host (pattern ${t.source}).`};
  const text = typeof input === 'string' ? input : JSON.stringify(input ?? {});
  // A path written without its trailing slash, as `~/.config`, is matched as well.
  const hit = patterns(home).find(p => p.re.test(text) || new RegExp(`${esc(p.text.replace(/\/$/, ''))}(?![\\w.-])`).test(text));
  if (hit) return {block: true, reason: `osgk test guard: this is a test checkout, and the call names ${hit.text}, which test sessions never read or write.`};
  return null;
}
export default function testGuard(pi, home = homedir()) {
  pi.on('tool_call', async event => decide(event, home) ?? undefined);
}
