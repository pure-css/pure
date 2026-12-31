// Checks the docs site's `llms.txt` against the built CSS, so it can't list
// classes or breakpoints that Pure doesn't have.

import { readFileSync } from 'node:fs';

import t from 'tap';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const llms = read('site/llms.txt');
const responsive = read('build/grids-responsive.css');
const classNames = (css) => css.match(/(?<=\.)pure-[\w-]+/g);
const next = read('build/grids-next.css');
const built = [...new Set(classNames(read('build/pure.css') + responsive + next))];

// Class names in the text, without URLs, file names and custom properties. `pure-u-md-*` stands
// for every class that starts with `pure-u-md-`.
const listed = new Set(
    llms.replace(/https?:\S+/g, '')
        .match(/(?<!--)\bpure-[\w-]+(\.css|\*)?/g)
        .filter((name) => !name.endsWith('.css')),
);

const missing = [...listed].filter((name) => !(
    name.endsWith('*')
        ? built.some((className) => className.startsWith(name.slice(0, -1)))
        : built.includes(name)
));

t.ok(listed.size > 0, 'should list class names');
t.same(missing, [], 'every class name should be in the built CSS');

// breakpoints
const documented = [...llms.matchAll(/`pure-u-(\w+)-\*` \| `(.+?)`/g)]
    .map(([, name, query]) => `${name}: ${query}`);
const actual = [...responsive.matchAll(/@media (.+?) \{\s*\.pure-u-(\w+?)-/g)]
    .map(([, query, name]) => `${name}: ${query}`);

t.same(documented, actual, 'breakpoints should match grids-responsive.css');
