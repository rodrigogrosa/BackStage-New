/**
 * A Backstage catalog backend module that helps integrate towards Github
 *
 * @packageDocumentation
 */
export { default } from './module';
export { GithubLocationAnalyzer } from './analyzers/GithubLocationAnalyzer';
export type { GithubLocationAnalyzerOptions } from './analyzers/GithubLocationAnalyzer';
export { GithubDiscoveryProcessor } from './processors/GithubDiscoveryProcessor';
export { GithubMultiOrgReaderProcessor } from './processors/GithubMultiOrgReaderProcessor';
export { GithubOrgReaderProcessor } from './processors/GithubOrgReaderProcessor';
export { GithubEntityProvider } from './providers/GithubEntityProvider';
export { GithubMultiOrgEntityProvider } from './providers/GithubMultiOrgEntityProvider';
export type { GithubMultiOrgEntityProviderOptions } from './providers/GithubMultiOrgEntityProvider';
export { GithubOrgEntityProvider } from './providers/GithubOrgEntityProvider';
export type { GithubOrgEntityProviderOptions } from './providers/GithubOrgEntityProvider';
export { type GithubMultiOrgConfig, type GithubTeam, type GithubUser, type UserTransformer, defaultUserTransformer, type TeamTransformer, defaultOrganizationTeamTransformer, type TransformerContext, type GithubPageSizes, } from './lib';
export * from './deprecated';
