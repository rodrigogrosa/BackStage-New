/**
 * A Backstage catalog backend module that helps integrate towards GitLab
 *
 * @packageDocumentation
 */
export { catalogModuleGitlabDiscoveryEntityProvider as default } from './module/catalogModuleGitlabDiscoveryEntityProvider';
export { GitLabDiscoveryProcessor } from './GitLabDiscoveryProcessor';
export { GitlabDiscoveryEntityProvider, GitlabOrgDiscoveryEntityProvider, } from './providers';
export type { GitLabUser, GitLabGroup, GitlabProviderConfig, GitLabGroupSamlIdentity, GroupNameTransformer, GroupNameTransformerOptions, GroupTransformer, GroupTransformerOptions, UserTransformer, UserTransformerOptions, } from './lib';
