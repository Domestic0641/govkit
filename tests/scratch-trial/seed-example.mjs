import {commitRecords} from '/tmp/toy3/kit/govkit/bin/lib/store.mjs';
import {PURPOSE} from '/tmp/toy3/kit/tests/govkit/fixtures.mjs';
commitRecords({repo: '/tmp/toy3/notes', files: [{path: 'capabilities/notes/purpose.md', content: PURPOSE('notes')}], message: 'seed'});
