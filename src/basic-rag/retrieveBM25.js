import { DOCUMENT_PATHS } from "./config.js";
import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { tokenizeText } from "./tokenizeText.js";

export async function retrieveBM25(query) {

    // Load Document
    // Chunks
    // Tokenization

    const chunks = [];

    for (const filePath of DOCUMENT_PATHS) {
        const paragraphs = chunkDocument(await loadDocument(filePath));
        for (const [index, text] of paragraphs.entries()) {
            const tokens = tokenizeText(text);
            const termFreqs = new Map();
            for (const token of tokens) {
                termFreqs.set(token, (termFreqs.get(token) ?? 0) + 1);
            }
            chunks.push({
                tokens,
                termFreqs,
                payload: {
                    text,
                    filePath,
                    paragraphIndex: index + 1,
                },
            })
        }
    }

    // For each unique query term - Query = "Refund recorded courses"
    const queryTerms = [...new Set(tokenizeText(query))];
    const N = chunks.length;
    if (N === 0 || queryTerms.length === 0) return [];

    const termWeights = queryTerms.map((term) => {
        const df = chunks.filter(({ termFreqs }) => termFreqs.has(term)).length;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));

        return { term, idf };
    })

    // For each chunk - Length Normalization + BM25 Score
    const totalTokens = chunks.reduce((sum, chunk) =>
        sum + chunk.tokens.length, 0
    );
    if (totalTokens === 0) return [];

    const avgdl = totalTokens / N;
    const k1 = 1.2;
    const b = 0.75;

    const storedChunks = chunks.map(({ payload, tokens, termFreqs }) => {
        let score = 0;
        const d = tokens.length;
        const lengthNorm = 1 - b + b * (d / avgdl);
        for (const { term, idf } of termWeights) {
            const tf = termFreqs.get(term) ?? 0;
            if (tf === 0) continue;
            score += (idf * (tf * (k1 + 1))) / (tf + k1 * lengthNorm);
        }
        return { payload, score };
    })

    return storedChunks
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
}