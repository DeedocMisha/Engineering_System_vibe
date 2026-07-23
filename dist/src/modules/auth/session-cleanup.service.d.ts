export declare class SessionCleanupService {
    private prisma;
    constructor();
    cleanupExpiredSessions(): Promise<void>;
}
