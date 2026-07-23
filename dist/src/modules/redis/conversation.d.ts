export interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: string;
    tokens?: number;
}
export declare class ConversationMemory {
    private static readonly MAX_MESSAGES;
    private static readonly TTL_SECONDS;
    static addMessage(userId: string, sessionId: string, role: Message['role'], content: string): Promise<void>;
    static getLastMessages(userId: string, sessionId: string, limit?: number): Promise<Message[]>;
    static getAllMessages(userId: string, sessionId: string): Promise<Message[]>;
    static getConversationLength(userId: string, sessionId: string): Promise<number>;
    static clearConversation(userId: string, sessionId: string): Promise<void>;
}
