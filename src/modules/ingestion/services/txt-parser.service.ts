import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

export interface ParsedDocument {
  fileName: string;
  path: string;
  content: string;
  metadata: {
    size: number;
    encoding: string;
    lastModified: Date;
    type: string;
  };
}

@Injectable()
export class TxtParserService {
  /**
   * Парсинг TXT файла - просто читаем текст, без разбивки
   */
  async parseFile(filePath: string): Promise<ParsedDocument> {
    try {
      const buffer = await fs.readFile(filePath);
      const content = buffer.toString('utf-8');
      const stats = await fs.stat(filePath);

      return {
        fileName: path.basename(filePath),
        path: filePath,
        content: content.trim(),
        metadata: {
          size: stats.size,
          encoding: 'utf-8',
          lastModified: stats.mtime,
          type: path.extname(filePath).toLowerCase(),
        },
      };
    } catch (error) {
      throw new Error(`Failed to parse TXT file ${filePath}: ${error.message}`);
    }
  }

  /**
   * Парсинг всех TXT файлов в директории
   */
  async parseDirectory(directoryPath: string): Promise<ParsedDocument[]> {
    try {
      const files = await fs.readdir(directoryPath);
      const txtFiles = files.filter((file) =>
        path.extname(file).toLowerCase() === '.txt'
      );

      const results = await Promise.all(
        txtFiles.map(async (fileName) => {
          const filePath = path.join(directoryPath, fileName);
          return await this.parseFile(filePath);
        })
      );

      return results;
    } catch (error) {
      throw new Error(`Failed to parse TXT directory ${directoryPath}: ${error.message}`);
    }
  }
}
