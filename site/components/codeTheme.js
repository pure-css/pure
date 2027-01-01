import { a11yLight } from 'react-syntax-highlighter/dist/esm/styles/hljs';

// The highlighter writes its colors as inline styles, which are fixed when the
// page is built. Swapping them for the custom properties in main.css lets CSS
// pick the light or dark color, so code doesn't flash when a page loads.
const COLORS = {
    '#fefefe': 'var(--code-background)',
    '#545454': 'var(--code-text)',
    '#696969': 'var(--code-comment)',
    '#d91e18': 'var(--code-red)',
    '#aa5d00': 'var(--code-orange)',
    '#008000': 'var(--code-green)',
    '#007faa': 'var(--code-blue)',
    '#7928a1': 'var(--code-purple)',
};

const codeTheme = Object.fromEntries(
    Object.entries(a11yLight).map(([selector, styles]) => [
        selector,
        Object.fromEntries(
            Object.entries(styles).map(([property, value]) => [property, COLORS[value] || value]),
        ),
    ]),
);

export default codeTheme;
