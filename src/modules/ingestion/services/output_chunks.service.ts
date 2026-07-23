import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

export interface ParsedDocument {
  fileName: string;
  path: string;
  content: string;
  chunks: string[];
  metadata: {
    size: number;
    encoding?: string;
    lastModified: Date;
    type: string;
    totalChunks: number;
  };
}

export interface RAGChunk {
  id: string;
  content: string;
  fileName: string;
  source: string;
  fileHash: string;
  chunkHash: string;
  metadata: {
    size: number;
    type: string;
    lastModified: Date;
    chunkIndex: number;
    totalChunks: number;
  };
}

@Injectable()
export class OutputChunksService {
  private readonly CHUNK_SIZE = 1000; // размер чанка
  private readonly CHUNK_OVERLAP = 200; // перекрытие 200 символов

  createChunks(data: ParsedDocument[][]){
    if (!data || !Array.isArray(data)) return [];

    const flatFiles = data.flat();
    const uniqueFiles = Array.from(
      new Map(flatFiles.map((f) => [f.path, f])).values(),
    );

    const result: RAGChunk[] = [];

    for (const file of uniqueFiles) {
      const fileHash = this.hash(file.content || '');
      const chunks = this.smartChunking(file.content || '');

      chunks.forEach((chunk, index) => {
        const chunkHash = this.hash(chunk);

        result.push({
          id: this.generateId(file.path, index),
          content: chunk,
          fileName: file.fileName,
          source: file.path,
          fileHash,
          chunkHash,
          metadata: {
            size: file.metadata.size,
            type: file.metadata.type,
            lastModified: file.metadata.lastModified,
            chunkIndex: index,
            totalChunks: chunks.length,
          },
        });
      });
    }

    const uniqueChunks = Array.from(
      new Map(result.map((c) => [c.chunkHash, c])).values(),
    );

    return uniqueChunks;
  }

  /**
   * Умный чанкинг с перекрытием и разбиением по границам
   */
  private smartChunking(text: string): string[] {
    if (!text || text.length === 0) return [];

    // Если текст маленький - возвращаем как есть
    if (text.length <= this.CHUNK_SIZE) {
      return [text];
    }

    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      let end = start + this.CHUNK_SIZE;

      // Если дошли до конца
      if (end >= text.length) {
        chunks.push(text.substring(start));
        break;
      }

      // Ищем границу для разбиения (от конца к началу)
      end = this.findBreakPoint(text, start, end);

      // Добавляем чанк
      chunks.push(text.substring(start, end));

      // Сдвигаем start с учетом перекрытия
      start = end - this.CHUNK_OVERLAP;

      // Защита от зацикливания
      if (start < 0 || start >= text.length) {
        break;
      }
    }

    return chunks;
  }

  /**
   * Поиск оптимальной точки разрыва
   * Приоритет: абзац > строка > пробел
   */
  private findBreakPoint(
    text: string,
    start: number,
    targetEnd: number,
  ): number {
    // Ограничиваем поиск в разумных пределах
    const searchStart = Math.max(0, start);
    const searchEnd = Math.min(targetEnd + 100, text.length);
    const searchWindow = text.substring(searchStart, searchEnd);

    // 1. Ищем конец абзаца (два переноса строки)
    let breakPoint = searchWindow.lastIndexOf('\n\n');
    if (breakPoint > this.CHUNK_SIZE * 0.6) {
      return start + breakPoint + 2;
    }

    // 2. Ищем конец строки (один перенос)
    breakPoint = searchWindow.lastIndexOf('\n');
    if (breakPoint > this.CHUNK_SIZE * 0.6) {
      return start + breakPoint + 1;
    }

    // 3. Ищем пробел
    breakPoint = searchWindow.lastIndexOf(' ', this.CHUNK_SIZE);
    if (breakPoint > this.CHUNK_SIZE * 0.5) {
      return start + breakPoint + 1;
    }

    // 4. Если ничего не нашли - режем по размеру
    return start + this.CHUNK_SIZE;
  }

  /**
   * SHA256 hash
   */
  private hash(content: string): string {
    return crypto.createHash('sha256').update(content).digest('hex');
  }

  /**
   * стабильный id
   */
  private generateId(path: string, index: number): string {
    return crypto.createHash('md5').update(`${path}_${index}`).digest('hex');
  }
}
