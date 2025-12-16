import { ScmIntegrationRegistry } from '../registry';
import { GitlabCredentials, GitlabCredentialsProvider } from './types';
/**
 * Handles the creation and caching of credentials for GitLab integrations.
 *
 * @public
 */
export declare class DefaultGitlabCredentialsProvider implements GitlabCredentialsProvider {
    private readonly providers;
    static fromIntegrations(integrations: ScmIntegrationRegistry): DefaultGitlabCredentialsProvider;
    private constructor();
    getCredentials(opts: {
        url: string;
    }): Promise<GitlabCredentials>;
}
