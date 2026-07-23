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
export class MdxParserService {
  /**
   * Парсинг MDX файла - просто читаем текст, без разбивки
   */
  async parseFile(filePath: string): Promise<ParsedDocument> {
    try {
      const buffer = await fs.readFile(filePath);
      const content = buffer.toString('utf-8');
      const stats = await fs.stat(filePath);

      return {
        fileName: path.basename(filePath),
        path: filePath,
        content: this.stripJsxComponents(content), // Очищаем от JSX
        metadata: {
          size: stats.size,
          encoding: 'utf-8',
          lastModified: stats.mtime,
          type: path.extname(filePath).toLowerCase(),
        },
      };
    } catch (error) {
      throw new Error(`Failed to parse MDX file ${filePath}: ${error.message}`);
    }
  }

  /**
   * Парсинг всех MDX файлов в директории
   */
  async parseDirectory(directoryPath: string): Promise<ParsedDocument[]> {
    try {
      const files = await fs.readdir(directoryPath);
      const mdxFiles = files.filter((file) =>
        path.extname(file).toLowerCase() === '.mdx'
      );

      const results = await Promise.all(
        mdxFiles.map(async (fileName) => {
          const filePath = path.join(directoryPath, fileName);
          return await this.parseFile(filePath);
        })
      );

      return results;
    } catch (error) {
      throw new Error(`Failed to parse MDX directory ${directoryPath}: ${error.message}`);
    }
  }

  /**
   * Очистка MDX от JSX компонентов, оставляем только текст
   */
  private stripJsxComponents(content: string): string {
    let cleaned = content;

    // Удаляем JSX компоненты <Component />
    cleaned = cleaned.replace(/<[A-Z][a-zA-Z0-9]*[^>]*\/?>/g, '');

    // Удаляем компоненты с содержимым <Component>...</Component>
    cleaned = cleaned.replace(/<[A-Z][a-zA-Z0-9]*[^>]*>[\s\S]*?<\/[A-Z][a-zA-Z0-9]*>/g, '');

    // Удаляем импорты
    cleaned = cleaned.replace(/import\s+.*?from\s+['"][^'"]+['"]\s*;?\n?/g, '');

    // Удаляем экспорты
    cleaned = cleaned.replace(/export\s+.*?;?\n?/g, '');

    // Очищаем от лишних пробелов
    cleaned = cleaned.replace(/\n{3,}/g, '\n\n');

    return cleaned.trim();
  }
}
