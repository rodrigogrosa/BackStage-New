import { TokenSet, UserinfoResponse, Strategy as OidcStrategy } from 'openid-client';
import { PassportOAuthAuthenticatorHelper } from '@backstage/plugin-auth-node';
/**
 * authentication result for the OIDC which includes the token set and user
 * profile response
 * @public
 */
export type OidcAuthResult = {
    tokenset: TokenSet;
    userinfo: UserinfoResponse;
};
/** @public */
export declare const oidcAuthenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<{
    initializedPrompt: string | undefined;
    promise: Promise<{
        helper: PassportOAuthAuthenticatorHelper;
        client: import("openid-client").BaseClient;
        strategy: OidcStrategy<OidcAuthResult, import("openid-client").BaseClient>;
    }>;
}, OidcAuthResult>;
