export declare class RateLimiter {
    static check(userId: string, action: string, maxRequests?: number, windowSeconds?: number): Promise<boolean>;
    static getRemaining(userId: string, action: string, maxRequests?: number): Promise<number>;
    static reset(userId: string, action: string): Promise<void>;
}
