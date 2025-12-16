import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
/**
 * Available sign-in resolvers for the Atlassian auth provider.
 *
 * @public
 */
export declare namespace atlassianSignInResolvers {
    /**
     * Looks up the user by matching their Atlassian username to the entity name.
     */
    const usernameMatchingUserEntityName: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
