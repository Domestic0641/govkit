// Done item 3, read-only: does change-measurement-report get past this kit's tasks-done checks? Writes nothing.
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), wt = resolve(here, '../../../..');
const primary = resolve(wt, '../..'), cmr = join(primary, '.osgk-worktrees/change-measurement-report');
const {tasksDoneCheck} = await import(join(wt, '.openspec-kit/bin/action.mjs'));
const {findSessions} = await import(join(wt, '.openspec-kit/bin/session.mjs'));
const ss = findSessions('change change-measurement-report', primary).sessions;
console.log(`sessions found: ${ss.length}; ${ss.map(s => `${s.reference.slice(0, 8)} ${s.profile} ${s.unit ?? '-'} ${s.label?.target ?? 'no label'}`).join('; ')}`);
console.log(`tasksDoneCheck: ${tasksDoneCheck(cmr, 'change-measurement-report', ss) ?? 'null (no unit-taken or unit-file-missing refusal)'}`);
