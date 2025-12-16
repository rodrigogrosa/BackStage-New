/**
 * The github-org backend module for the catalog plugin.
 *
 * @packageDocumentation
 */
export { catalogModuleGithubOrgEntityProvider as default, type GithubOrgEntityProviderTransformsExtensionPoint, githubOrgEntityProviderTransformsExtensionPoint, } from './module';
/**
 *
 * TODO(djamaile): GithubMultiOrgEntityProvider should be migrated over to this module.
 * Afterwards, mark it as deprecated in catalog-backend-module-github and export them there from this module.
 */
export { GithubMultiOrgEntityProvider, type TeamTransformer, type UserTransformer, } from '@backstage/plugin-catalog-backend-module-github';
