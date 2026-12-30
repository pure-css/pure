# Pure Documentation

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ npm install
```

### Local Development

```
$ npm run start
```

This command starts a local development server and open up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm run pure && npm run build
```

These commands copy in the CSS for the layout examples (see [Including Pure](#including-pure)), then generate static content into the `build` directory, which can be served using any static contents hosting service.

### Deployment

The site is hosted on [GitHub Pages](https://pure-css.github.io). The [Deploy workflow](../.github/workflows/deploy.yml) deploys it automatically when commits are merged to `main`.

### Including Pure

The site gets Pure's CSS from two places:

- The docs pages import it from the repo's root `build/` directory, so they show the local version of Pure. Run `npm install` and `npm run build` in the repo root before starting or building the site.
- The [layout examples](https://purecss.io/layouts/), CDN links, SRI hash and file sizes use the published `purecss` package in `node_modules`, so they match a released version.

The layout examples load Pure as static files, which have to exist in the `static/` directory before the site is built. `npm run pure` copies the package's `build/` files to `static/css/pure/`, which is ignored by Git. `npm run start` does this for you.

### llms.txt

[`llms.txt`](llms.txt) is a short reference to Pure for AI tools, served at `/llms.txt`. The site build fills in the published version and SRI hash. The root `npm test` checks its class names and breakpoints against the built CSS, so update it when you add or change a class.
