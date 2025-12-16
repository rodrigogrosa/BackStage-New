import { PassportOAuthAuthenticatorHelper, PassportProfile } from '@backstage/plugin-auth-node';
/** @public */
export declare const bitbucketServerAuthenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<{
    helper: PassportOAuthAuthenticatorHelper;
    host: string;
}, PassportProfile>;
