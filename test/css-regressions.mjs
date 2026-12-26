import t from 'tap';

import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

// Arrange
const buttons = read('../src/buttons/css/buttons.css');
const forms = read('../src/forms/css/forms.css');
const buttonDocs = read('../site/src/pages/buttons/index.js');
const buttonManual = read('../src/buttons/tests/manual/button.html');
const formsManual = read('../src/forms/tests/manual/forms.html');

// Act
const hasForcedColorsFocus = /@media\s*\(forced-colors:\s*active\)[\s\S]*?\.pure-button:focus[\s\S]*?outline:\s*2px solid ButtonText/i.test(buttons);
const hasVisibleFocus = /\.pure-button:focus\s*\{[^}]*outline:\s*2px solid/i.test(buttons);
const nativeDisabledDocumented = /disabled[\s\S]*?native[\s\S]*?attribute/i.test(buttonDocs)
    || /native[\s\S]*?disabled[\s\S]*?attribute/i.test(buttonDocs);
const listboxSizing = /\.pure-form select\[size\]:not\(\[size="1"\]\)\s*\{\s*height:\s*auto;/i.test(forms);
const manualUsesNativeDisabled = /class="pure-button pure-button-disabled" disabled/.test(buttonManual);
const manualHasSingleSelectListbox = /<select size="5"/.test(formsManual);

// Assert
t.ok(hasForcedColorsFocus, 'buttons retain a system-color focus indicator in forced-colors mode');
t.ok(hasVisibleFocus, 'buttons have a visible keyboard focus outline');
t.ok(nativeDisabledDocumented, 'documentation explains native disabled semantics');
t.ok(listboxSizing, 'single-select listboxes with size greater than one retain automatic height');
t.ok(manualUsesNativeDisabled, 'manual button test uses the native disabled attribute');
t.ok(manualHasSingleSelectListbox, 'manual forms test includes a single-select listbox');
