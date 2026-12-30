import js from '@eslint/js';
import globals from 'globals';
import eslintReact from '@eslint-react/eslint-plugin';

export default [
    js.configs.recommended,
    eslintReact.configs.recommended,
    {
        ignores: [
            '.idea/',
            '*-debug.log',
            'build/',
            'node_modules/',
            'release/',
            'npm-*.log',
            'site/.docusaurus',
            'site/build',
            'site/node_modules',
            'site/static/css/pure',
            'tap-snapshots/',
        ],
    },
    {
        files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mtsx}'],
        languageOptions: {
            ecmaVersion: 'latest',
            globals: {
                ...globals.browser,
                ...globals.jest,
                ...globals.mocha,
                ...globals.node,
                ...globals.protractor,
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
                sourceType: 'module',
            },
        },
        rules: {
            indent: [2, 4, { SwitchCase: 1 }],
            quotes: [0, 'single'],
            'no-console': 0,
        },
    },
];
