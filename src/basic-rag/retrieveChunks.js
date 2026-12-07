import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveChunks(embedding) {
    const results = await client.query("peoples", {
        query: embedding,
        with_payload: true,
        limit: 3, // top 3 relevant chunks
    })

    return results.points;
}