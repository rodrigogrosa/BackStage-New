import { AwsAlbResult } from './types';
/**
 * Available sign-in resolvers for the AWS ALB auth provider.
 *
 * @public
 */
export declare namespace awsAlbSignInResolvers {
    const emailMatchingUserEntityProfileEmail: import("@backstage/plugin-auth-node").SignInResolverFactory<AwsAlbResult, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
