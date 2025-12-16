import { AuthRequestOptions, BackstageIdentityApi, BackstageIdentityResponse, BackstageUserIdentity, OAuthApi, OpenIdConnectApi, ProfileInfo, ProfileInfoApi, SessionApi, SessionState } from '@backstage/core-plugin-api';
import { Observable } from '@backstage/types';
import { OAuth2CreateOptions, OAuth2CreateOptionsWithAuthConnector } from './types';
export type OAuth2Response = {
    providerInfo: {
        accessToken: string;
        idToken: string;
        scope: string;
        expiresInSeconds?: number;
    };
    profile: ProfileInfo;
    backstageIdentity: {
        token: string;
        expiresInSeconds?: number;
        identity: BackstageUserIdentity;
    };
};
/**
 * Implements a generic OAuth2 flow for auth.
 *
 * @public
 */
export default class OAuth2 implements OAuthApi, OpenIdConnectApi, ProfileInfoApi, BackstageIdentityApi, SessionApi {
    private static createAuthConnector;
    static create(options: OAuth2CreateOptions | OAuth2CreateOptionsWithAuthConnector): OAuth2;
    private readonly sessionManager;
    private readonly scopeTransform;
    private constructor();
    signIn(): Promise<void>;
    signOut(): Promise<void>;
    sessionState$(): Observable<SessionState>;
    getAccessToken(scope?: string | string[], options?: AuthRequestOptions): Promise<string>;
    getIdToken(options?: AuthRequestOptions): Promise<string>;
    getBackstageIdentity(options?: AuthRequestOptions): Promise<BackstageIdentityResponse | undefined>;
    getProfile(options?: AuthRequestOptions): Promise<ProfileInfo | undefined>;
    /**
     * @public
     */
    static normalizeScopes(scopes?: string | string[], options?: {
        scopeTransform: (scopes: string[]) => string[];
    }): Set<string>;
}
