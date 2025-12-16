import { TeamTransformer, UserTransformer } from '@backstage/plugin-catalog-backend-module-github';
/**
 * Interface for {@link githubOrgEntityProviderTransformsExtensionPoint}.
 *
 * @public
 */
export interface GithubOrgEntityProviderTransformsExtensionPoint {
    /**
     * Set a custom transformer for transforming from GitHub users to catalog
     * entities.
     */
    setUserTransformer(transformer: UserTransformer): void;
    /**
     * Set a custom transformer for transforming from GitHub teams to catalog
     * entities.
     */
    setTeamTransformer(transformer: TeamTransformer): void;
}
/**
 * Extension point for runtime configuration of catalogModuleGithubOrgEntityProvider.
 *
 * @public
 */
export declare const githubOrgEntityProviderTransformsExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<GithubOrgEntityProviderTransformsExtensionPoint>;
/**
 * Registers the `GithubMultiOrgEntityProvider` with the catalog processing extension point.
 *
 * @public
 */
export declare const catalogModuleGithubOrgEntityProvider: import("@backstage/backend-plugin-api").BackendFeature;
