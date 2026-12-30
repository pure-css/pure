# Working on Pure

Pure is a small CSS library, published to npm as `purecss`. This file is for AI
coding agents. [CONTRIBUTING.md](CONTRIBUTING.md) has the full contributor guide.

## Commands

Requires Node.js 26+ and npm 12+ (see `.nvmrc`). Run these from the repo root:

| Command | What it does |
| --- | --- |
| `npm ci` | Installs dependencies and builds Pure |
| `npm run build` | Lints the CSS and rebuilds `build/` |
| `npm test` | Builds, then runs the tests |
| `npm run test:snapshot` | Same, but updates `tap-snapshots/` |
| `npm run lint` | Checks JavaScript with ESLint (`npm run lint:fix` also fixes it) |

Run `npm run lint` and `npm test` before finishing. CI runs both.

## Where things are

- `src/<module>/css/`: source CSS for `base`, `buttons`, `forms`, `grids`,
  `menus` and `tables`
- `src/<module>/tests/manual/`: HTML pages for checking a module in a browser;
  they load CSS from `build/`
- `lib/grids.js`: generates the grid unit classes, and is public API
  (`generateGrids()`)
- `index.js`: the npm package's entry point
- `scripts/`: build, lint and release scripts
- `test/`: automated tests
- `site/`: the documentation site (Docusaurus), with its own `package.json`

`build/` and `release/` are generated and not committed. Don't edit them.

## Changing CSS

- Edit `src/`. For grid unit classes, edit `lib/grids.js`; for the built-in
  units and breakpoints, edit `GRIDS` in `scripts/build.mjs`.
- A new CSS file in a module must be added to `CONCAT` in `scripts/build.mjs`, or
  it won't be in `pure.css`. Order matters there.
- `*-r.css` files hold a module's responsive styles. They are left out of
  `pure-nr.css`, which must not contain media queries.
- Class names start with `pure-` and are public API. Don't rename or remove them
  unless asked. File size matters, so keep additions small.
- A CSS change makes the snapshot test fail. Check that the diff is only what you
  intended, then run `npm run test:snapshot` and commit the result. Never update
  snapshots just to make a test pass.
- Snapshots don't show how the CSS looks. Open the module's manual test page too.

`test/fixtures/` pins the grid generator's output. Don't regenerate those files to
fix a failure.

## Docs site

The site gets Pure's CSS from two places:

- Docs pages (`site/src/`) bundle the local `build/`, so run `npm run build` in the
  repo root first.
- Layout examples (`site/static/layouts/`), CDN links and file sizes use the
  published `purecss` package in `site/node_modules`. They don't show unreleased
  changes.

When adding or changing a class, update its page in `site/src/pages/` and the
reference in `site/llms.txt` too.

To check the site, after building Pure:

```shell
cd site
npm ci
npm run pure && npm run build
npx playwright install chromium
npm test
```

## Releases and pull requests

- Don't change `version` in `package.json` unless asked: when that lands on
  `main`, it publishes to npm. Never run `npm publish`. See
  [RELEASE.md](RELEASE.md).
- Add user-facing changes to `HISTORY.md`, under a `## NEXT` heading at the top
  (create it if needed).
- Work on a branch and open a pull request against `main`.
- Keep the license confirmation from the pull request template in the
  description. The contributor has to read and agree to it, and sign the CLA,
  themselves.
