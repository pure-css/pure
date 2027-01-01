/**
 * Calculates filesize for a given module
 */
export function fileSize({ module, decimals = 1, filesizes }) {
    const filesize = (filesizes[module] / 1024);
    return filesize.toFixed(decimals) + 'KB';
}

/**
 * Generic click handler for pages
 */
export function handleClick(e) {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
}

// put each attribute of an HTML tag on its own line
export const attributePerLine = (tag) => tag.replace(/ (?=[\w-]+=")/g, '\n  ');
