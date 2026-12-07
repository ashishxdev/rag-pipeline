export async function buildContext(chunks) {
    return chunks
        .map((chunk, index) => {
            const { filePath, paragraphIndex, text } = chunk.payload;
            return `File: ${filePath} - Paragraph: ${paragraphIndex + 1} - Content: ${text}`;
        })
        .join("\n\n")
}
