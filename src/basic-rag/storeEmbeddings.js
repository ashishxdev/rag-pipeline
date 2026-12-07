import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const { exists } = await qdrant.collectionExists("peoples");

if (!exists) {
    await qdrant.createCollection("peoples", {
        vectors: { size: 768, distance: "Cosine" },
    });
}

export async function storeEmbeddings(filePath, chunks, embeddings) {
    const points = chunks.map((chunk, index) => ({
        id: index + 1,
        vector: embeddings[index],
        payload: {
            text: chunk,
            filePath: filePath,
            paragraphIndex: index + 1,
        },
    }));

    await qdrant.upsert("peoples", { points });
}