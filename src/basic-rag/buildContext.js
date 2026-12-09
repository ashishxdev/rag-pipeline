export function buildContext(chunks) {
    return chunks
        .map((chunk, index) => {
            const { filePath, paragraphIndex, text } = chunk.payload;
            return `File: ${filePath} - Paragraph: ${paragraphIndex} - Content: ${text}`;
        })
        .join("\n\n")
}
