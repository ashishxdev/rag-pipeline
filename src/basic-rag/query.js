import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";

const query = "Who is Sundar Pichai?"
const [embedding] = await createEmbeddings([query])
const relevantChunks = await retrieveChunks(embedding) // Dense Retrieval (Vector Similarity Search)

// Keyword Search - retrieveBM25.js

// RRF

const context = await buildContext(relevantChunks);
const response = await generateResponse(query, context)

console.log(response.text);