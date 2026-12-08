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
            chunks.push({
                tokens: tokenizeText(text),
                payload: {
                    text,
                    filePath,
                    paragraphIndex: index + 1,
                },
            })
        }
    }

    // For each query term - Query = "Refund recorded courses"
    const queryTerms = tokenizeText(query);
    console.log(queryTerms);
}

retrieveBM25("I want the refund for my recorded course, the course amount is full");