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
export declare class DocumentParserService {
    getTextFromDirectory(directoryPath: string): Promise<{
        directory: string;
        totalFiles: number;
        results: ParsedImage[];
    }>;
    getTextFromImage(filePath: string): Promise<ParsedImage>;
}
