import { GoogleGenAI } from "@google/genai";
import "dotenv/config"
import { EMBEDDING_MODEL, VECTOR_DIMENSION } from "./config.js";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_API_KEY,
})

export async function createEmbeddings(chunks) {
    const response = await ai.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: chunks,
        config: {
            taskType: "RETRIEVAL_DOCUMENT",
            outputDimensionality: VECTOR_DIMENSION,
        },
    })
    return response.embeddings.map((item) => item.values);
}