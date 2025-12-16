import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
/**
 * Available sign-in resolvers for the Microsoft auth provider.
 *
 * @public
 */
export declare namespace microsoftSignInResolvers {
    /**
     * Looks up the user by matching their Microsoft email to the email entity annotation.
     */
    const emailMatchingUserEntityAnnotation: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
    /**
     * Looks up the user by matching their Microsoft user id to the user id entity annotation.
     */
    const userIdMatchingUserEntityAnnotation: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
