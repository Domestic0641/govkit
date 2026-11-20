// Temporary folders for tests (docs/testing.md, "Temporary folders").
// `tempDir(t, prefix)` removes its folder when the test `t` ends, even if the test fails.
// `fileTempDir(prefix)` is for folders made outside any test, such as module-level setup.
// Both are also removed by one synchronous sweep when the process exits.
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const paths = new Set();

process.on('exit', () => {
  for (const path of paths) if (existsSync(path)) rmSync(path, { recursive: true, force: true });
});

export function tempDir(t, prefix) {
  const path = fileTempDir(prefix);
  t.after(() => rmSync(path, { recursive: true, force: true }));
  return path;
}

export function fileTempDir(prefix) {
  const path = mkdtempSync(join(tmpdir(), prefix));
  paths.add(path);
  return path;
}
