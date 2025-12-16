import { PassportOAuthAuthenticatorHelper, PassportProfile } from '@backstage/plugin-auth-node';
/** @public */
export interface OpenShiftAuthenticatorContext {
    openshiftApiServerUrl: string;
    helper: PassportOAuthAuthenticatorHelper;
}
/** @public */
export declare const openshiftAuthenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<OpenShiftAuthenticatorContext, PassportProfile>;
