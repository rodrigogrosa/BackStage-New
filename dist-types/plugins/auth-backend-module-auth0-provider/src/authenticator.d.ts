import { PassportOAuthAuthenticatorHelper, PassportProfile } from '@backstage/plugin-auth-node';
/** @public */
export declare const auth0Authenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<{
    helper: PassportOAuthAuthenticatorHelper;
    audience: string | undefined;
    connection: string | undefined;
    connectionScope: string | undefined;
}, PassportProfile>;
