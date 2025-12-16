import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
import { OctokitOptions } from '@octokit/core/dist-types/types';
/**
 * Helper for generating octokit configuration options.
 * If no token is provided, it will attempt to get a token from the credentials provider.
 * @public
 */
export declare function getOctokitOptions(options: {
    integrations: ScmIntegrationRegistry;
    credentialsProvider?: GithubCredentialsProvider;
    token?: string;
    host: string;
    owner?: string;
    repo?: string;
}): Promise<OctokitOptions>;
/**
 * Helper for generating octokit configuration options for given repoUrl.
 * If no token is provided, it will attempt to get a token from the credentials provider.
 * @public
 * @deprecated Use options `host`, `owner` and `repo` instead of `repoUrl`.
 */
export declare function getOctokitOptions(options: {
    integrations: ScmIntegrationRegistry;
    credentialsProvider?: GithubCredentialsProvider;
    token?: string;
    repoUrl: string;
}): Promise<OctokitOptions>;
