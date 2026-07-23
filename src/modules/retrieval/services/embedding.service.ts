import { Injectable } from '@nestjs/common';

@Injectable()
export class EmbeddingService {
  private readonly ollamaUrl: string;
  private readonly model: string;

  constructor() {
    this.ollamaUrl = process.env.OLLAMA_URL || 'http://ollama:11434';
    this.model = process.env.EMBEDDING_MODEL || 'all-minilm';
    console.log(`🔧 EmbeddingService: ${this.ollamaUrl} (model: ${this.model})`);
  }

  async generate(text: string): Promise<number[]> {
    try {
      const response = await fetch(`${this.ollamaUrl}/api/embeddings`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.model,
          prompt: text.substring(0, 200),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ollama API error (${response.status}): ${errorText}`);
      }

      const data = await response.json();

      if (!data.embedding || !Array.isArray(data.embedding)) {
        throw new Error('Invalid embedding response from Ollama');
      }

      return data.embedding;
    } catch (error) {
      console.error(`❌ Embedding generation failed:`, error.message);
      throw error;
    }
  }
}
