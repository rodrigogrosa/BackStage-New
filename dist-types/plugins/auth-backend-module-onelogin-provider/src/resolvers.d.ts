import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
/**
 * Available sign-in resolvers for the OneLogin auth provider.
 *
 * @public
 */
export declare namespace oneLoginSignInResolvers {
    /**
     * Looks up the user by matching their OneLogin username to the entity name.
     */
    const usernameMatchingUserEntityName: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
