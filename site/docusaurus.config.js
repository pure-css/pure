const fs = require('fs');
const path = require('path');

// Use the installed purecss package (not ../package.json) so every CDN link
// points at a published version that matches the snippet's SRI hash.
const { moduleSizes, PURE_DOWNLOAD_SNIPPET, version } = require('./lib/pure');

// Adds llms.txt, a reference for AI tools, to the build with the current
// version and SRI hash filled in. (Not served by `npm run start`.)
function llmsTxtPlugin() {
    return {
        name: 'llms-txt',
        postBuild({ outDir }) {
            const text = fs.readFileSync(path.join(__dirname, 'llms.txt'), 'utf8')
                .replaceAll('{{PURE_DOWNLOAD_SNIPPET}}', PURE_DOWNLOAD_SNIPPET)
                .replaceAll('{{PURE_VERSION}}', version);

            fs.writeFileSync(path.join(outDir, 'llms.txt'), text);
        },
    };
}

module.exports = {
    title: 'Pure',
    tagline: 'Pure is a ridiculously tiny CSS library you can use to start any web project.',
    url: 'https://pure-css.github.io',
    baseUrl: '/',
    favicon: 'img/favicon.ico',
    organizationName: 'pure-css',
    plugins: [
        llmsTxtPlugin,
        [
            '@docusaurus/plugin-content-pages',
            {
                path: 'src/pages',
            },
        ],
        [
            '@docusaurus/plugin-google-analytics',
            {
                trackingID: 'UA-41480445-1',
                anonymizeIP: true,
            },
        ],
    ],
    projectName: 'pure-css.github.io',
    scripts: [
        {
            src: 'https://kit.fontawesome.com/f7f35653b1.js',
            defer: true,
        }
    ],
    themes: ['@docusaurus/theme-classic'],
    themeConfig: {
        colorMode: {
            respectPrefersColorScheme: true,
        },
    },
    trailingSlash: true,
    customFields: {
        PURE_DOWNLOAD_SNIPPET,
        moduleSizes: moduleSizes(),
        pureVersion: version,
        repoName: 'pure',
    },
};
