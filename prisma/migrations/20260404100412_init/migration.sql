-- CreateTable
CREATE TABLE "Document" (
    "id" UUID NOT NULL,
    "source" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content_hash" TEXT NOT NULL,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentChunk" (
    "id" UUID NOT NULL,
    "document_id" UUID NOT NULL,
    "chunk_index" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "token_count" INTEGER NOT NULL,
    "embedding_id" TEXT,
    "metadata" JSON,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DocumentChunk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmbeddingMetadata" (
    "id" UUID NOT NULL,
    "chunk_id" UUID NOT NULL,
    "vector_db_id" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EmbeddingMetadata_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RagQuery" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "query" TEXT NOT NULL,
    "query_hash" TEXT NOT NULL,
    "embedding_cached" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RagQuery_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RagResult" (
    "id" UUID NOT NULL,
    "query_id" UUID NOT NULL,
    "chunk_id" UUID NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "rerank_score" DOUBLE PRECISION,

    CONSTRAINT "RagResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentRun" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "status" TEXT NOT NULL,
    "plan" JSON,
    "result" JSON,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AgentRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentStep" (
    "id" UUID NOT NULL,
    "run_id" UUID NOT NULL,
    "step_type" TEXT NOT NULL,
    "input" JSON,
    "output" JSON,
    "latency_ms" INTEGER NOT NULL,
    "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AgentStep_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "started_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ended_at" TIMESTAMP(3),

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Document_content_hash_key" ON "Document"("content_hash");

-- CreateIndex
CREATE INDEX "Document_content_hash_idx" ON "Document"("content_hash");

-- CreateIndex
CREATE INDEX "Document_source_idx" ON "Document"("source");

-- CreateIndex
CREATE INDEX "Document_created_at_idx" ON "Document"("created_at");

-- CreateIndex
CREATE INDEX "DocumentChunk_document_id_idx" ON "DocumentChunk"("document_id");

-- CreateIndex
CREATE INDEX "DocumentChunk_embedding_id_idx" ON "DocumentChunk"("embedding_id");

-- CreateIndex
CREATE UNIQUE INDEX "DocumentChunk_document_id_chunk_index_key" ON "DocumentChunk"("document_id", "chunk_index");

-- CreateIndex
CREATE UNIQUE INDEX "EmbeddingMetadata_chunk_id_key" ON "EmbeddingMetadata"("chunk_id");

-- CreateIndex
CREATE INDEX "EmbeddingMetadata_vector_db_id_idx" ON "EmbeddingMetadata"("vector_db_id");

-- CreateIndex
CREATE INDEX "EmbeddingMetadata_model_idx" ON "EmbeddingMetadata"("model");

-- CreateIndex
CREATE INDEX "RagQuery_user_id_idx" ON "RagQuery"("user_id");

-- CreateIndex
CREATE INDEX "RagQuery_query_hash_idx" ON "RagQuery"("query_hash");

-- CreateIndex
CREATE INDEX "RagQuery_created_at_idx" ON "RagQuery"("created_at");

-- CreateIndex
CREATE INDEX "RagQuery_query_hash_embedding_cached_idx" ON "RagQuery"("query_hash", "embedding_cached");

-- CreateIndex
CREATE INDEX "RagResult_query_id_idx" ON "RagResult"("query_id");

-- CreateIndex
CREATE INDEX "RagResult_chunk_id_idx" ON "RagResult"("chunk_id");

-- CreateIndex
CREATE INDEX "RagResult_score_idx" ON "RagResult"("score");

-- CreateIndex
CREATE INDEX "AgentRun_user_id_idx" ON "AgentRun"("user_id");

-- CreateIndex
CREATE INDEX "AgentRun_status_idx" ON "AgentRun"("status");

-- CreateIndex
CREATE INDEX "AgentRun_created_at_idx" ON "AgentRun"("created_at");

-- CreateIndex
CREATE INDEX "AgentStep_run_id_idx" ON "AgentStep"("run_id");

-- CreateIndex
CREATE INDEX "AgentStep_step_type_idx" ON "AgentStep"("step_type");

-- CreateIndex
CREATE INDEX "AgentStep_created_at_idx" ON "AgentStep"("created_at");

-- CreateIndex
CREATE INDEX "Session_user_id_idx" ON "Session"("user_id");

-- CreateIndex
CREATE INDEX "Session_started_at_idx" ON "Session"("started_at");

-- AddForeignKey
ALTER TABLE "DocumentChunk" ADD CONSTRAINT "DocumentChunk_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "Document"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmbeddingMetadata" ADD CONSTRAINT "EmbeddingMetadata_chunk_id_fkey" FOREIGN KEY ("chunk_id") REFERENCES "DocumentChunk"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RagResult" ADD CONSTRAINT "RagResult_query_id_fkey" FOREIGN KEY ("query_id") REFERENCES "RagQuery"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RagResult" ADD CONSTRAINT "RagResult_chunk_id_fkey" FOREIGN KEY ("chunk_id") REFERENCES "DocumentChunk"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AgentStep" ADD CONSTRAINT "AgentStep_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "AgentRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;
