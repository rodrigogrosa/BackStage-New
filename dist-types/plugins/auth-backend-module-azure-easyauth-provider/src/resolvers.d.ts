import { AzureEasyAuthResult } from './types';
/** @public */
export declare namespace azureEasyAuthSignInResolvers {
    const idMatchingUserEntityAnnotation: import("@backstage/plugin-auth-node").SignInResolverFactory<AzureEasyAuthResult, {
        dangerouslyAllowSignInWithoutUserInCatalog?: boolean | undefined;
    } | undefined>;
}
