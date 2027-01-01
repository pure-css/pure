import { useEffect, useState } from 'react';

const ICONS = {
    '': 'M9 9h11v11H9zM5 15H4V4h11v1',
    Copied: 'M4 12.5l5 5L20 6.5',
    'Copy failed': 'M6 6l12 12M18 6L6 18',
};

function CopyButton({ text }) {
    const [status, setStatus] = useState('');

    // Go back to the copy icon after a moment.
    useEffect(() => {
        if (!status) {
            return undefined;
        }
        const timer = setTimeout(() => setStatus(''), 2000);
        return () => clearTimeout(timer);
    }, [status]);

    async function copy() {
        // Clear the status first, so copying again is announced again.
        setStatus('');
        try {
            await navigator.clipboard.writeText(text);
            setStatus('Copied');
        } catch {
            setStatus('Copy failed');
        }
    }

    // The button keeps the same name, and the status tells screen readers the
    // result. The status element has to be there before its text changes.
    return (
        <>
            <button type="button" className="code-copy" aria-label="Copy code" title="Copy code" onClick={copy}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={ICONS[status]} />
                </svg>
            </button>
            <span className="code-copy-status" role="status">{status}</span>
        </>
    );
}

export default CopyButton;
