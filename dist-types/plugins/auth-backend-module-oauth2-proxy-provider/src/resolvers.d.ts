import { OAuth2ProxyResult } from './types';
/**
 * @public
 */
export declare namespace oauth2ProxySignInResolvers {
    const forwardedUserMatchingUserEntityName: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuth2ProxyResult, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
