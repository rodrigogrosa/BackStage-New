import { CloudflareAccessResult } from './types';
/**
 * Available sign-in resolvers for the Cloudflare Access auth provider.
 *
 * @public
 */
export declare namespace cloudflareAccessSignInResolvers {
    /**
     * Looks up the user by matching their email to the entity email.
     */
    const emailMatchingUserEntityProfileEmail: import("@backstage/plugin-auth-node").SignInResolverFactory<CloudflareAccessResult, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
