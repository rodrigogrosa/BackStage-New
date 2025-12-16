import { AuthDatabase } from './AuthDatabase';
export type Client = {
    clientId: string;
    clientName: string;
    clientSecret: string;
    redirectUris: string[];
    responseTypes: string[];
    grantTypes: string[];
    scope?: string;
    metadata?: Record<string, unknown>;
};
export type AuthorizationSession = {
    id: string;
    clientId: string;
    userEntityRef?: string;
    redirectUri: string;
    scope?: string;
    state?: string;
    responseType: string;
    codeChallenge?: string;
    codeChallengeMethod?: string;
    nonce?: string;
    status: 'pending' | 'approved' | 'rejected' | 'expired';
    expiresAt: Date;
};
export type ConsentRequest = {
    id: string;
    sessionId: string;
    expiresAt: Date;
};
export type AuthorizationCode = {
    code: string;
    sessionId: string;
    expiresAt: Date;
    used: boolean;
};
export type AccessToken = {
    tokenId: string;
    sessionId: string;
    expiresAt: Date;
};
/**
 * This class provides database operations for OpenID Connect (OIDC) authentication flows.
 * It manages OIDC clients, authorization codes, and access tokens in the database.
 */
export declare class OidcDatabase {
    private readonly db;
    private constructor();
    static create(options: {
        database: AuthDatabase;
    }): Promise<OidcDatabase>;
    createClient(client: Client): Promise<Client>;
    getClient({ clientId }: {
        clientId: string;
    }): Promise<Client | null>;
    createAuthorizationSession(session: Omit<AuthorizationSession, 'status'>): Promise<{
        status: string;
        id: string;
        state?: string | undefined;
        scope?: string | undefined;
        expiresAt: Date;
        userEntityRef?: string | undefined;
        nonce?: string | undefined;
        clientId: string;
        redirectUri: string;
        responseType: string;
        codeChallenge?: string | undefined;
        codeChallengeMethod?: string | undefined;
    }>;
    updateAuthorizationSession(session: Partial<AuthorizationSession> & {
        id: string;
    }): Promise<AuthorizationSession>;
    getAuthorizationSession({ id }: {
        id: string;
    }): Promise<AuthorizationSession | null>;
    createAuthorizationCode(authorizationCode: Omit<AuthorizationCode, 'used'>): Promise<{
        used: boolean;
        code: string;
        expiresAt: Date;
        sessionId: string;
    }>;
    getAuthorizationCode({ code }: {
        code: string;
    }): Promise<AuthorizationCode | null>;
    updateAuthorizationCode(authorizationCode: Partial<AuthorizationCode> & {
        code: string;
    }): Promise<AuthorizationCode>;
    private rowToClient;
    private authorizationSessionToRow;
    private rowToAuthorizationSession;
    private authorizationCodeToRow;
    private rowToAuthorizationCode;
}
