# How to Contribute to Pure

Feel free to [open issues][] and send pull requests on GitHub! When sending a
pull request, please create a new topic/feature branch, and send your pull
request from that branch. Please do _not_ send pull requests from your `main`
branch because this tends to lead to merge conflicts.

In order for us to to merge your pull requests, we need you to review and sign
our [Contributor License Agreement][]. The CLA protects you and your
contributions along with all other developers who use Pure.

[contributor license agreement]: #contributor-license-agreement
[open issues]: https://github.com/pure-css/pure/issues

## Docs and Website

[Pure's website][pure] is located in the `site` directory. Please feel free
to open issues or questions in the Issue tab.

[pure]: http://purecss.io/
[pure-site]: https://github.com/pure-css/pure/tree/main/site

## Building and Testing Pure

Pure is built and tested with npm scripts (see `scripts/`) that run on
[Node.js][]. You'll need Node.js 26+ and npm 12+ installed to work on Pure (the
exact Node.js version is in `.nvmrc`). Once installed, clone the `pure` repo
(either the main repo or your fork) and install its dependencies via npm:

```shell
$ git clone git://github.com/pure-css/pure.git
$ cd pure/
$ npm install
```

Building Pure is easy, run `npm run build`:

```shell
$ npm run build
```

Pure uses [CSSLint][] for basic testing to make sure we're shipping valid CSS
which complies with standard best practices. To lint and build Pure and run its
tests, run `npm test`:

```shell
$ npm test
```

The tests compare the built CSS with the snapshots in `tap-snapshots/`, so
changing the CSS makes them fail until the snapshots are updated. Once you've
checked that the differences are what you intended, update the snapshots and
commit them with your change:

```shell
$ npm run test:snapshot
```

To check the JavaScript with ESLint, run `npm run lint`. `npm run lint:fix` also
fixes what it can.

**Note:** To save your fingers from The Developer Konami Code: ⌘⇥ ↑ ⏎ run the
`npm run watch` script which will continuously test and build Pure anytime a
CSS file changes:

```shell
$ npm run watch
```

The documentation site in `site/` bundles the built CSS, except for the layout
examples, which use the published `purecss` package. CI also checks that every
docs page renders in a browser (desktop and mobile). To run that check locally
after `npm run build`:

```shell
$ cd site
$ npm install
$ npm run pure && npm run build
$ npx playwright install chromium
$ npm test
```

### Browser Support and Testing

Pure is tested and works in:

- Latest Stable: Edge, Firefox, Chrome, Safari

Before sending pull requests, please ensure that you open the test HTML files
in these environments. If you don't have access to all these environments, list
the ones that you have tested in on the pull request description. That way, we
know what's missing, and can help you out.

[node.js]: http://nodejs.org/
[csslint]: https://github.com/stubbornella/csslint

## Coding Standards and Style Guide

Pure has adopted the [SMACSS][] conventions for writing CSS. If you are new to
SMACSS, you should give it a read, especially the section on [module rules][].

The [Extend][] section of the Pure website more info about the style guide and
naming conventions, along with examples of how to extend the library.

[smacss]: http://smacss.com/
[module rules]: http://smacss.com/book/type-module
[extend]: http://purecss.io/extend/

## Contributor License Agreement

Please [sign the Yahoo CLA][cla] after sending pull requests. We can't merge
your pull requests unless you have a signed CLA.

The CLA ensures that everyone who submits a work of authorship to Pure is
contributing work that is their own or for which they can authoritatively speak.
This protects the all of of developers who use Pure in their daily work, all of
whom rely on Pure's BSD license to appropriately cover their use of the library.

The CLA does **not** transfer title or copyright of your contributed work to
Yahoo!. It merely guarantees that you approve the use of your work within Pure
and by those who use the library under the terms of its license.

If you want to make contributions (software, documentation or other material) to
the Pure Project and such contributions could be covered under intellectual
property laws, you must submit a Contributor License Agreement (CLA) prior to
making your contribution:

1. Review Pure's BSD license. All of Pure's code is issued under this license,
   and contributions you make to the library will be subject to this license.
   **Note:** that the BSD license is very liberal; it allows for reuse and
   adaptation in commercial projects.

2. [Sign the Yahoo CLA][cla] online. If you have questions about the CLA, you
   can address them to opensource-cla@yahoo-inc.com.

[cla]: https://yahoocla.herokuapp.com/
