import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import Tesseract from 'tesseract.js';

export interface ParsedImage {
  fileName: string;
  path: string;
  text: string;
  metadata: {
    size: number;
    lastModified: Date;
    type: string;
  };
}

@Injectable()
export class DocumentParserService {
  /**
   * Извлечение текста из изображений - просто текст, без разбивки
   */
  async getTextFromDirectory(directoryPath: string): Promise<{
    directory: string;
    totalFiles: number;
    results: ParsedImage[];
  }> {
    const files = await fs.readdir(directoryPath);

    const supportedExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.bmp'];

    const imageFiles = files.filter((file) =>
      supportedExtensions.includes(path.extname(file).toLowerCase()),
    );

    const results = await Promise.all(
      imageFiles.map(async (fileName) => {
        const filePath = path.join(directoryPath, fileName);
        const stats = await fs.stat(filePath).catch(() => null);

        try {
          const buffer = await fs.readFile(filePath);

          const {
            data: { text },
          } = await Tesseract.recognize(buffer, 'eng+rus');

          return {
            fileName,
            path: filePath,
            text: text?.trim() || '',
            metadata: {
              size: stats?.size || 0,
              lastModified: stats?.mtime || new Date(),
              type: path.extname(fileName).toLowerCase(),
            },
          };
        } catch (error) {
          return {
            fileName,
            path: filePath,
            text: '',
            metadata: {
              size: stats?.size || 0,
              lastModified: stats?.mtime || new Date(),
              type: path.extname(fileName).toLowerCase(),
            },
            error: 'OCR_FAILED',
          };
        }
      }),
    );

    return {
      directory: directoryPath,
      totalFiles: imageFiles.length,
      results,
    };
  }

  /**
   * Получить текст из одного изображения
   */
  async getTextFromImage(filePath: string): Promise<ParsedImage> {
    const fileName = path.basename(filePath);
    const stats = await fs.stat(filePath);
    const buffer = await fs.readFile(filePath);

    const {
      data: { text },
    } = await Tesseract.recognize(buffer, 'eng+rus');

    return {
      fileName,
      path: filePath,
      text: text?.trim() || '',
      metadata: {
        size: stats.size,
        lastModified: stats.mtime,
        type: path.extname(filePath).toLowerCase(),
      },
    };
  }
}
