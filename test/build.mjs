// Snapshots the built CSS, so any change to it shows up in review. `npm test`
// builds first. After an intended change, run `npm run test:snapshot` and
// commit the updated files in `tap-snapshots/`.

import { readFileSync, readdirSync } from 'node:fs';

import t from 'tap';

import pkg from '../package.json' with { type: 'json' };

const BUILD_DIR = new URL('../build/', import.meta.url);

// The banner's version is replaced so that releases don't change the snapshots.
const read = (name) => readFileSync(new URL(name, BUILD_DIR), 'utf8')
    .replace(`Pure v${pkg.version}`, 'Pure v{version}');

t.matchSnapshot(
    readdirSync(BUILD_DIR).filter((name) => name.endsWith('.css')).sort().join('\n'),
    'built files',
);

// pure.css contains every module except the responsive grid.
t.matchSnapshot(read('pure.css'), 'pure.css');
t.matchSnapshot(read('grids-responsive.css'), 'grids-responsive.css');

// Preview files, which nothing else should include.
t.matchSnapshot(read('grids-next.css'), 'grids-next.css');
t.matchSnapshot(read('grids-next-responsive.css'), 'grids-next-responsive.css');
t.notMatch(read('pure.css'), /--pure-grid-/, 'pure.css should not include the grids preview');

t.notMatch(read('pure-nr.css'), /@media/, 'pure-nr.css should not be responsive');
