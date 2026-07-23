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
export declare class MdParserService {
    parseFile(filePath: string): Promise<ParsedDocument>;
    parseDirectory(directoryPath: string): Promise<ParsedDocument[]>;
}
