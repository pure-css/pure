import { useEffect, useState } from 'react';

const ICONS = {
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    copied: 'M4 12.5l5 5L20 6.5',
};

function CopyButton({ text }) {
    const [copied, setCopied] = useState(false);

    // Go back to the copy icon after a moment.
    useEffect(() => {
        if (!copied) {
            return undefined;
        }
        const timer = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timer);
    }, [copied]);

    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
        } catch {
            // The browser blocked clipboard access, so don't say it was copied.
            setCopied(false);
        }
    }

    return (
        <>
            <button type="button" className="code-copy" aria-label="Copy code" title="Copy code" onClick={copy}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={copied ? ICONS.copied : ICONS.copy} />
                </svg>
            </button>
            <span className="code-copy-status" role="status">{copied ? 'Copied' : ''}</span>
        </>
    );
}

export default CopyButton;
