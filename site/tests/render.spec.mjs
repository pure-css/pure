// Loads every page of the built site in a browser and checks that it renders:
// the page responds, Pure's CSS is applied, content is present, the layout fits
// the viewport, and there are no JavaScript or same-origin loading errors.

import { existsSync, globSync } from 'node:fs';

import { expect, test } from '@playwright/test';

const BUILD_DIR = new URL('../build/', import.meta.url);

if (!existsSync(BUILD_DIR)) {
    throw new Error('site/build/ not found. Run `npm run pure && npm run build` in site/ first.');
}

// Every page in the build: `index.html` -> `/`, `grids/index.html` -> `/grids/`.
const PAGES = globSync('**/index.html', { cwd: BUILD_DIR })
    .map((file) => `/${file.replace(/index\.html$/, '')}`)
    .sort();

const EXPECTED_PAGES = [
    '/', '/start/', '/base/', '/grids/', '/forms/', '/buttons/', '/tables/',
    '/menus/', '/layouts/', '/customize/', '/extend/', '/tools/',
];

// Pages that already scroll horizontally on the live site (pre-existing bugs in
// the static layout examples). Remove an entry once that layout is fixed.
const KNOWN_HORIZONTAL_SCROLL = {
    '/layouts/tucked-menu/': ['desktop', 'mobile'],
    '/layouts/tucked-menu-vertical/': ['mobile'],
};

test('build contains the documentation pages', () => {
    expect(PAGES).toEqual(expect.arrayContaining(EXPECTED_PAGES));
});

test('llms.txt is filled in and its docs links work', async ({ request, baseURL }) => {
    const response = await request.get('/llms.txt');
    expect(response.status()).toBe(200);

    const text = await response.text();
    expect(text).toMatch(/purecss@\d+\.\d+\.\d+\S*\/build\/pure-min\.css" integrity="sha384-/);
    expect(text).not.toContain('{{');

    const links = [...text.matchAll(/\]\(https:\/\/pure-css\.github\.io(\/[^)]*)\)/g)];
    expect(links.length).toBeGreaterThan(0);
    for (const [, path] of links) {
        expect((await request.get(new URL(path, baseURL).href)).status(), path).toBe(200);
    }
});

for (const path of PAGES) {
    test(`renders ${path}`, async ({ page, baseURL }) => {
        const origin = new URL(baseURL).origin;
        const problems = [];

        // Keep the test hermetic: block third-party requests (analytics, icon kits, CDNs).
        await page.route((url) => url.origin !== origin, (route) => route.abort());

        page.on('pageerror', (err) => problems.push(`uncaught error: ${err.message}`));
        page.on('console', (msg) => {
            if (msg.type() === 'error' && /hydrat|Minified React error/i.test(msg.text())) {
                problems.push(`React error: ${msg.text()}`);
            }
        });
        page.on('response', (res) => {
            if (new URL(res.url()).origin === origin && res.status() >= 400) {
                problems.push(`${res.status()} ${res.url()}`);
            }
        });
        page.on('requestfailed', (req) => {
            if (new URL(req.url()).origin === origin) {
                problems.push(`request failed: ${req.url()} (${req.failure()?.errorText})`);
            }
        });

        const response = await page.goto(path, { waitUntil: 'networkidle' });

        expect(response?.status()).toBe(200);
        await expect(page).toHaveTitle(/Pure/);

        // Pure's CSS is loaded and applied: `.pure-g` is a wrapping flex row and
        // `.pure-u-1-2` is half its width. (Some layout examples restyle buttons,
        // but none restyle the grid.)
        const grid = await page.evaluate(() => {
            const row = document.createElement('div');
            row.className = 'pure-g';
            row.style.width = '200px';
            row.innerHTML = '<div class="pure-u-1-2"></div>';
            document.body.append(row);
            const { display, flexWrap } = getComputedStyle(row);
            const unitWidth = row.firstElementChild.getBoundingClientRect().width;
            row.remove();
            return { display, flexWrap, unitWidth };
        });
        expect(grid, 'Pure CSS should style .pure-g and .pure-u-1-2')
            .toEqual({ display: 'flex', flexWrap: 'wrap', unitWidth: 100 });

        const text = await page.locator('body').innerText();
        expect(text.trim().length, 'page should render content').toBeGreaterThan(100);

        // Can the visitor actually scroll sideways? (Off-canvas menus that are
        // clipped don't count.)
        const scrollX = await page.evaluate(() => {
            window.scrollTo(100000, window.scrollY);
            return window.scrollX;
        });
        const project = test.info().project.name;
        if (KNOWN_HORIZONTAL_SCROLL[path]?.includes(project)) {
            test.info().annotations.push({ type: 'known issue', description: `scrolls horizontally by ${scrollX}px` });
        } else {
            expect(scrollX, 'page should not scroll horizontally').toBe(0);
        }

        expect(problems).toEqual([]);
    });
}

// On small screens the docs menu should slide in over the content, not push the
// page sideways past the edge of the screen (#1143). `window.scrollX` stays 0
// here even when the page overflows, so compare widths instead.
for (const path of EXPECTED_PAGES) {
    test(`opening the menu keeps ${path} within the viewport`, async ({ page, baseURL }) => {
        test.skip(test.info().project.name !== 'mobile', 'the menu toggle only shows on small screens');

        const origin = new URL(baseURL).origin;
        await page.route((url) => url.origin !== origin, (route) => route.abort());
        await page.goto(path, { waitUntil: 'networkidle' });

        await page.locator('#menuLink').click();
        await expect(page.locator('#menu')).toHaveClass(/\bactive\b/);
        // Wait for the 0.2s slide-in transition to finish.
        await expect(page.locator('#menu')).toHaveJSProperty('offsetLeft', 0);

        const size = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            page: document.documentElement.scrollWidth,
            contentLeft: Math.round(document.getElementById('layout').getBoundingClientRect().left),
        }));
        expect(size.page, 'page should not be wider than the viewport').toBeLessThanOrEqual(size.viewport);
        expect(size.contentLeft, 'content should stay in place under the menu').toBe(0);
    });
}

test('the menu marks the current page', async ({ page, baseURL }) => {
    const origin = new URL(baseURL).origin;
    await page.route((url) => url.origin !== origin, (route) => route.abort());
    await page.goto('/buttons/', { waitUntil: 'networkidle' });

    const current = page.locator('#menu [aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText('Buttons');
});

test.describe('color mode', () => {
    const LIGHT = 'rgb(255, 255, 255)';
    const DARK = 'rgb(18, 23, 28)';

    test.beforeEach(async ({ page, baseURL }) => {
        const origin = new URL(baseURL).origin;
        await page.route((url) => url.origin !== origin, (route) => route.abort());
    });

    test('follows the system setting', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.goto('/forms/', { waitUntil: 'networkidle' });
        await expect(page.locator('body')).toHaveCSS('background-color', DARK);
        // The docs darken the examples too, though Pure has no dark styles.
        await expect(page.locator('.example-demo input').first()).toHaveCSS('background-color', 'rgb(25, 32, 39)');

        await page.emulateMedia({ colorScheme: 'light' });
        await expect(page.locator('body')).toHaveCSS('background-color', LIGHT);
    });

    test('can be changed from the menu and is remembered', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light' });
        await page.goto('/', { waitUntil: 'networkidle' });

        const isMobile = test.info().project.name === 'mobile';
        if (isMobile) {
            await page.locator('#menuLink').click();
        }

        // The button goes from the system setting to light, then dark.
        const toggle = page.locator('.theme-toggle button');
        await toggle.click();
        await expect(page.locator('html')).toHaveAttribute('data-theme-choice', 'light');
        await toggle.click();
        await expect(page.locator('body')).toHaveCSS('background-color', DARK);
        if (isMobile) {
            await expect(page.locator('#menu')).toHaveClass(/\bactive\b/);
        }

        await page.goto('/grids/', { waitUntil: 'networkidle' });
        await expect(page.locator('body')).toHaveCSS('background-color', DARK);
    });
});

test.describe('copy button', () => {
    test.beforeEach(async ({ page, context, baseURL }) => {
        const origin = new URL(baseURL).origin;
        await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
        await page.route((url) => url.origin !== origin, (route) => route.abort());
    });

    const clipboard = (page) => page.evaluate(() => navigator.clipboard.readText());

    test('copies the code and says so', async ({ page }) => {
        await page.goto('/buttons/', { waitUntil: 'networkidle' });

        const block = page.locator('.code-block').first();
        await block.getByRole('button', { name: 'Copy code' }).click();
        await expect(block.getByRole('status')).toHaveText('Copied');
        expect(await clipboard(page)).toBe((await block.locator('pre').textContent()).trim());

        await expect(block.getByRole('status')).toHaveText('');
    });

    test('works from the keyboard', async ({ page }) => {
        await page.goto('/tools/', { waitUntil: 'networkidle' });

        const button = page.getByRole('button', { name: 'Copy code' }).first();
        await button.focus();
        for (const key of ['Enter', 'Space']) {
            await page.evaluate(() => navigator.clipboard.writeText(''));
            await page.keyboard.press(key);
            await expect.poll(() => clipboard(page)).toBe('npm install purecss --save');
            await expect(button).toBeFocused();
        }
        await expect(button).toHaveCSS('outline-style', 'solid');
    });

    test('says when copying fails', async ({ page }) => {
        await page.goto('/tools/', { waitUntil: 'networkidle' });
        await page.evaluate(() => {
            navigator.clipboard.writeText = () => Promise.reject(new Error('blocked'));
        });

        await page.getByRole('button', { name: 'Copy code' }).first().click();
        await expect(page.getByRole('status').first()).toHaveText('Copy failed');
    });

    test('leaves the prompt out of commands', async ({ page }) => {
        await page.goto('/tools/', { waitUntil: 'networkidle' });

        await page.getByRole('button', { name: 'Copy code' }).first().click();
        await expect(page.getByRole('status').first()).toHaveText('Copied');
        expect(await clipboard(page)).toBe('npm install purecss --save');
    });
});

test('only code that scrolls sideways can be focused', async ({ page, baseURL }) => {
    const origin = new URL(baseURL).origin;
    await page.route((url) => url.origin !== origin, (route) => route.abort());
    // The CDN snippet's hash is too long for its box on a small screen.
    await page.setViewportSize({ width: 400, height: 800 });
    await page.goto('/start/', { waitUntil: 'networkidle' });

    const code = page.locator('.code-block pre').first();
    await expect(code).toHaveAttribute('tabindex', '0');
    await expect(code).toHaveRole('group');
    await expect(code).toHaveAccessibleName('Code example');

    await code.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => code.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);

    // Every block should match whether it scrolls, before and after a resize.
    const mismatches = () => page.locator('.code-block pre').evaluateAll((blocks) => blocks
        .filter((el) => (el.scrollWidth > el.clientWidth) !== el.hasAttribute('tabindex')).length);
    await expect.poll(mismatches).toBe(0);
    await page.setViewportSize({ width: 2000, height: 800 });
    await expect.poll(mismatches).toBe(0);
    await page.setViewportSize({ width: 340, height: 800 });
    await expect.poll(mismatches).toBe(0);
});
