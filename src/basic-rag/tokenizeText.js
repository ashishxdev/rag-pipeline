const STOP_WORDS = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
    'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
    'to', 'was', 'were', 'will', 'with'
]);

export function tokenizeText(text) {
    if (!text) return [];

    const normalized = text
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const rawTokens = normalized.match(/[\p{L}\p{N}]+/gu) || [];

    const filteredTokens = rawTokens.filter(
        (token) => token.length > 1 && !STOP_WORDS.has(token)
    );
    return [...new Set(filteredTokens)];
}

// Example usage:
// console.log(tokenizeUnique("red fish, blue fish, red fish"));
// Output: ['red', 'fish', 'blue']
