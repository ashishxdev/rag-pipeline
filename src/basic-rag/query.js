import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query = "Who is Riccardo Amodei?"

// Running sequentialy
// const [embedding] = await createEmbeddings([query])
// const vectorChunks = await retrieveChunks(embedding) // Dense Retrieval (Vector Similarity Search)

// // Keyword Search - retrieveBM25.js
// const bm25Chunks = await retrieveBM25(query); // Spare Retrieval (BM25 Algorithm based Keyword Search)

// Running Parallely
const [vectorChunks, bm25Chunks] = await Promise.all([
    createEmbeddings([query], "RETRIEVAL_QUERY").then(([embedding]) => retrieveChunks(embedding)),
    retrieveBM25(query)
])

// RRF
const relevantChunks = rrf([vectorChunks, bm25Chunks], 3);

const context = buildContext(relevantChunks);
const response = await generateResponse(query, context)

console.log(response.text);