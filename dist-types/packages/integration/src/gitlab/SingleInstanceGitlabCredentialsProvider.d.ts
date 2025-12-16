import { GitLabIntegrationConfig } from './config';
import { GitlabCredentials, GitlabCredentialsProvider } from './types';
export declare class SingleInstanceGitlabCredentialsProvider implements GitlabCredentialsProvider {
    private readonly token?;
    static create: (config: GitLabIntegrationConfig) => GitlabCredentialsProvider;
    private constructor();
    getCredentials(_opts: {
        url: string;
    }): Promise<GitlabCredentials>;
}
