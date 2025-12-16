/**
 * A Backstage catalog backend module that helps integrate towards Bitbucket Server
 *
 * @packageDocumentation
 */
export { default } from './module';
export { BitbucketServerClient } from './lib';
export type { BitbucketServerProject, BitbucketServerRepository, BitbucketServerPagedResponse, BitbucketServerListOptions, BitbucketServerDefaultBranch, } from './lib';
export { BitbucketServerEntityProvider } from './providers';
export type { BitbucketServerLocationParser } from './providers';
