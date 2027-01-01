import { useEffect, useRef, useState } from 'react';
import classnames from 'classnames';
import SyntaxHighlighter from 'react-syntax-highlighter';
import codeTheme from './codeTheme';
import CopyButton from './CopyButton';

// Lets keyboard users focus and scroll code that is too wide for its box. Code
// that fits isn't focusable, so it doesn't add a tab stop.
const SCROLLABLE_PROPS = { tabIndex: 0, role: 'group', 'aria-label': 'Code example' };

function CodeBlock({ children, language = 'html', wrap = false }) {
    const codeRef = useRef(null);
    const [scrollable, setScrollable] = useState(false);

    useEffect(() => {
        const pre = codeRef.current.querySelector('pre');
        const observer = new ResizeObserver(() => setScrollable(pre.scrollWidth > pre.clientWidth));
        observer.observe(pre);
        return () => observer.disconnect();
    }, []);

    var codeClass = classnames({ code: true, 'code-wrap': wrap });
    // Leave out the `$ ` prompt so that copied commands can be run as they are.
    var copyText = [].concat(children).join('').trim().replace(/^\$ /gm, '');
    return (
        <div className="code-block">
            <div className={codeClass} ref={codeRef}>
                <SyntaxHighlighter language={language} style={codeTheme} {...(scrollable && SCROLLABLE_PROPS)}>{children}</SyntaxHighlighter>
            </div>
            <CopyButton text={copyText} />
        </div>
    );
}

export default CodeBlock;
