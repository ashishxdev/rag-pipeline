import { GoogleGenAI } from "@google/genai";
import "dotenv/config"

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_API_KEY,
});

export async function generateResponse(query, context) {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `Question: ${query} Context: ${context}`,
        config: {
            systemInstruction: `You are a helpful assistant that answers questions using query and context. If the answer is not there, reply with 'I don't know'. Do not ever answer out of context. Write the answer in basic plain english. Along with the answer, always give information about the file and paragraph where the answer exist, this information is available in the context.`,
        },
    });
    return response;
}