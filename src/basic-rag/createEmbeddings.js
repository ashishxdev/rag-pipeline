import { GoogleGenAI } from "@google/genai";
import "dotenv/config"

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_API_KEY,
})

export async function createEmbeddings(chunks) {
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: chunks,
        config: {
            taskType: "RETRIEVAL_DOCUMENT",
            outputDimensionality: 768,
        },
    })
    return response.embeddings.map((item) => item.values);
}