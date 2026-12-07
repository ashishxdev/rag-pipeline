# QDrant Demo
1. Setup the Qdrant Account
2. Create a Cluster
3. Setup the project - empty repo
4. npm init
5. Create .env file and paste the QDRANT_API_KEY and QDRANT_HOST here
6. git init and add a gitignore file
7. Install Dependencies
   - npm install @qdrant/js-client-rest
8. Connect to qdrant cloud
9. Install dev Dependencies
   - npm install -D @types/node
10. Configure TypeScript
    - tsconfig.json
11. Creating a Collection which is named items
12. Building points array out of data
13. Upsert points to the collection
14. npm install dotenv and add import "dotenv/config" at the top of the file
15. Run the code and you should have the collection getting created and points being upserted


# Basic RAG Project
1. Create our knowledge base (some .txt files)
2. Document Loading
3. Chunking
4. Create Embeddings for each chunk
5. Store chunks and embeddings in vector db
6. Create query
7. Use embedding model to create embedding for query
8. Retrieve relevant chunks from vector db
9. Pass the chunks and query into LLM
10. Generate the final response for our query