import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
/**
 * Available sign-in resolvers for the Bitbucket Server auth provider.
 *
 * @public
 */
export declare namespace bitbucketServerSignInResolvers {
    /**
     * Looks up the user by matching their email to the entity email.
     */
    const emailMatchingUserEntityProfileEmail: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
