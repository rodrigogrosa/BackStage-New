import { AuthService, RootConfigService } from '@backstage/backend-plugin-api';
import { TokenIssuer } from '../identity/types';
import { UserInfoDatabase } from '../database/UserInfoDatabase';
import { OidcDatabase } from '../database/OidcDatabase';
export declare class OidcService {
    private readonly auth;
    private readonly tokenIssuer;
    private readonly baseUrl;
    private readonly userInfo;
    private readonly oidc;
    private readonly config;
    private constructor();
    static create(options: {
        auth: AuthService;
        tokenIssuer: TokenIssuer;
        baseUrl: string;
        userInfo: UserInfoDatabase;
        oidc: OidcDatabase;
        config: RootConfigService;
    }): OidcService;
    getConfiguration(): {
        issuer: string;
        token_endpoint: string;
        userinfo_endpoint: string;
        jwks_uri: string;
        response_types_supported: string[];
        subject_types_supported: string[];
        id_token_signing_alg_values_supported: string[];
        scopes_supported: string[];
        token_endpoint_auth_methods_supported: string[];
        claims_supported: string[];
        grant_types_supported: string[];
        authorization_endpoint: string;
        registration_endpoint: string;
        code_challenge_methods_supported: string[];
    };
    listPublicKeys(): Promise<{
        keys: import("../identity/types").AnyJWK[];
    }>;
    getUserInfo({ token }: {
        token: string;
    }): Promise<{
        claims: import("@backstage/types").JsonObject;
    } | undefined>;
    registerClient(opts: {
        responseTypes?: string[];
        grantTypes?: string[];
        clientName: string;
        redirectUris?: string[];
        scope?: string;
    }): Promise<import("../database/OidcDatabase").Client>;
    createAuthorizationSession(opts: {
        clientId: string;
        redirectUri: string;
        responseType: string;
        scope?: string;
        state?: string;
        nonce?: string;
        codeChallenge?: string;
        codeChallengeMethod?: string;
    }): Promise<{
        id: `${string}-${string}-${string}-${string}-${string}`;
        clientName: string;
        scope: string | undefined;
        redirectUri: string;
    }>;
    approveAuthorizationSession(opts: {
        sessionId: string;
        userEntityRef: string;
    }): Promise<{
        redirectUrl: string;
    }>;
    getAuthorizationSession(opts: {
        sessionId: string;
    }): Promise<{
        id: string;
        clientId: string;
        clientName: string;
        redirectUri: string;
        scope: string | undefined;
        state: string | undefined;
        responseType: string;
        codeChallenge: string | undefined;
        codeChallengeMethod: string | undefined;
        nonce: string | undefined;
        expiresAt: Date;
        status: "pending";
    }>;
    rejectAuthorizationSession(opts: {
        sessionId: string;
        userEntityRef: string;
    }): Promise<void>;
    exchangeCodeForToken(params: {
        code: string;
        redirectUri: string;
        codeVerifier?: string;
        grantType: string;
        expiresIn: number;
    }): Promise<{
        accessToken: string;
        tokenType: string;
        expiresIn: number;
        idToken: string;
        scope: string;
    }>;
    private verifyPkce;
}
