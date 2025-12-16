import { UserTransformer, GroupTransformer } from '@backstage/plugin-catalog-backend-module-gitlab';
/**
 * Interface for {@link gitlabOrgEntityProviderTransformsExtensionPoint}.
 *
 * @public
 */
export interface GitlabOrgEntityProviderTransformsExtensionPoint {
    /**
     * Set a custom transformer for transforming from GitLab users to catalog
     * entities.
     */
    setUserTransformer(transformer: UserTransformer): void;
    /**
     * Set a custom transformer for transforming from GitLab groups to catalog
     * entities.
     */
    setGroupTransformer(transformer: GroupTransformer): void;
}
/**
 * Extension point for runtime configuration of GitlabOrgDiscoveryEntityProvider.
 *
 * @public
 */
export declare const gitlabOrgEntityProviderTransformsExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<GitlabOrgEntityProviderTransformsExtensionPoint>;
/**
 * Registers the GitlabOrgDiscoveryEntityProvider with the catalog processing extension point.
 *
 * @public
 */
export declare const catalogModuleGitlabOrgDiscoveryEntityProvider: import("@backstage/backend-plugin-api").BackendFeature;
