import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

for (const name of [
  'GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_COMMON_DIR', 'GIT_OBJECT_DIRECTORY',
  'GIT_ALTERNATE_OBJECT_DIRECTORIES', 'GIT_NAMESPACE', 'GIT_PREFIX', 'GIT_CEILING_DIRECTORIES',
  'GIT_CONFIG_PARAMETERS', 'GIT_CONFIG_COUNT',
]) delete process.env[name];

const dir = mkdtempSync(join(tmpdir(), 'osgk-git-isolation-'));
const file = join(dir, 'gitconfig');
writeFileSync(file, '[user]\n    name = Fixture\n    email = fixture@example.invalid\n');
process.env.GIT_CONFIG_GLOBAL = file;
process.on('exit', () => rmSync(dir, { recursive: true, force: true }));
