import { OAuthAuthenticatorResult, PassportProfile } from '@backstage/plugin-auth-node';
export declare namespace openshiftSignInResolvers {
    const displayNameMatchingUserEntityName: import("@backstage/plugin-auth-node").SignInResolverFactory<OAuthAuthenticatorResult<PassportProfile>, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
