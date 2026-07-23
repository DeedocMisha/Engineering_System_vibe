export declare class EmbeddingService {
    private readonly ollamaUrl;
    private readonly model;
    constructor();
    generate(text: string): Promise<number[]>;
}
