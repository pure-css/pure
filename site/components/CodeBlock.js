import classnames from 'classnames';
import SyntaxHighlighter from 'react-syntax-highlighter';
import codeTheme from './codeTheme';
import CopyButton from './CopyButton';

function CodeBlock({ children, language = 'html', wrap = false }) {
    var codeClass = classnames({ code: true, 'code-wrap': wrap });
    // Leave out the `$ ` prompt so that copied commands can be run as they are.
    var copyText = [].concat(children).join('').trim().replace(/^\$ /gm, '');
    return (
        <div className="code-block">
            <div className={codeClass}>
                <SyntaxHighlighter language={language} style={codeTheme}>{children}</SyntaxHighlighter>
            </div>
            <CopyButton text={copyText} />
        </div>
    );
}

export default CodeBlock;
