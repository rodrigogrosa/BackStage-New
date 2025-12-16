import { PassportOAuthAuthenticatorHelper, PassportProfile } from '@backstage/plugin-auth-node';
import { Strategy as OAuth2Strategy } from 'passport-oauth2';
/** @public */
export interface VMwareCloudAuthenticatorContext {
    organizationId?: string;
    providerStrategy: OAuth2Strategy;
    helper: PassportOAuthAuthenticatorHelper;
}
/** @public */
export type VMwarePassportProfile = PassportProfile & {
    organizationId?: string;
};
/**
 * VMware Cloud Authenticator to be used by `createOAuthProviderFactory`
 *
 * @public
 */
export declare const vmwareCloudAuthenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<VMwareCloudAuthenticatorContext, VMwarePassportProfile>;
