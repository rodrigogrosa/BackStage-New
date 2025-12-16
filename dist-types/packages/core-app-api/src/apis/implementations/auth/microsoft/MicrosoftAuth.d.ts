import { microsoftAuthApiRef, AuthRequestOptions } from '@backstage/core-plugin-api';
import { OAuth2CreateOptions } from '../oauth2';
/**
 * Implements the OAuth flow to Microsoft products.
 *
 * @public
 */
export default class MicrosoftAuth {
    private oauth2;
    private configApi;
    private environment;
    private provider;
    private oauthRequestApi;
    private discoveryApi;
    private scopeTransform;
    private static MicrosoftGraphID;
    static create(options: OAuth2CreateOptions): typeof microsoftAuthApiRef.T;
    private constructor();
    private microsoftGraph;
    private static resourceForScopes;
    private static resourceForScope;
    getAccessToken(scope?: string | string[], options?: AuthRequestOptions): Promise<string>;
    getIdToken(options?: AuthRequestOptions): Promise<string>;
    getProfile(options?: AuthRequestOptions): Promise<import("@backstage/frontend-plugin-api").ProfileInfo | undefined>;
    getBackstageIdentity(options?: AuthRequestOptions): Promise<import("@backstage/frontend-plugin-api").BackstageIdentityResponse | undefined>;
    signIn(): Promise<void>;
    signOut(): Promise<void>;
    sessionState$(): import("@backstage/types").Observable<import("@backstage/frontend-plugin-api").SessionState>;
}
