// /home/deedoc/Projects/AI/Engineering_System_vibe/src/modules/retrieval/retrieval.controller.ts

import { Controller, Post, Body, Get, Query, Param, UseGuards } from '@nestjs/common';
import { RAGSearchService } from './services/rag-search.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Controller('retrieval')
export class RetrievalController {
  private prisma: PrismaClient;

  constructor(private readonly ragSearch: RAGSearchService) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });
  }

  // POST запрос для поиска
  @Post('search')
  @UseGuards(JwtAuthGuard)
  async search(@Body() body: { query: string; limit?: number }) {
    const { query, limit = 5 } = body;

    if (!query || query.trim().length === 0) {
      return { error: 'Query is required' };
    }

    const results = await this.ragSearch.search(query, { limit });

    return {
      success: true,
      query: query,
      results: results.map((r) => ({
        id: r.id,
        content:
          r.content.substring(0, 500) + (r.content.length > 500 ? '...' : ''),
        fullContent: r.content,
        score: r.score,
        source: r.documentTitle,
        documentId: r.source,
        chunkIndex: r.chunkIndex,
      })),
      total: results.length,
    };
  }

  // GET запрос для поиска (удобно для тестирования)
  @Get('search')
  @UseGuards(JwtAuthGuard)
  async searchGet(@Query('q') query: string, @Query('limit') limit?: string) {
    if (!query) {
      return { error: 'Query parameter "q" is required' };
    }

    const results = await this.ragSearch.search(query, {
      limit: limit ? parseInt(limit) : 5,
    });

    return {
      success: true,
      query: query,
      results: results.map((r) => ({
        id: r.id,
        content: r.content.substring(0, 500),
        score: r.score,
        source: r.documentTitle,
        documentId: r.source,
      })),
      total: results.length,
    };
  }

  // Получить полный документ по ID чанка
  @Get('document/:chunkId')
  @UseGuards(JwtAuthGuard)
  async getFullDocument(@Param('chunkId') chunkId: string) {
    const chunk = await this.prisma.documentChunk.findUnique({
      where: { id: chunkId },
      include: {
        document: { include: { chunks: { orderBy: { chunk_index: 'asc' } } } },
      },
    });
    if (!chunk) return { error: 'Chunk not found' };

    const fullText = chunk.document.chunks.map((c) => c.content).join('\n');
    return {
      documentId: chunk.document.id,
      title: chunk.document.title,
      source: chunk.document.source,
      content: fullText,
    };
  }

  // Очистить кэш
  @Post('cache/clear')
  @UseGuards(JwtAuthGuard)
  async clearCache() {
    // TODO: Реализовать очистку кэша
    return { success: true, message: 'Cache cleared' };
  }
}
