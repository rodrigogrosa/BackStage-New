import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
/**
 * Available sign-in resolvers for the GitLab auth provider.
 *
 * @public
 */
export declare namespace gitlabSignInResolvers {
    /**
     * Looks up the user by matching their GitLab username to the entity name.
     */
    const usernameMatchingUserEntityName: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
