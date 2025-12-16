import { GithubIntegrationConfig, ScmIntegrationRegistry } from '@backstage/integration';
import { ScmAuthApi } from '@backstage/integration-react';
import { ConfigApi } from '@backstage/core-plugin-api';
export interface GitHubOptions {
    owner: string;
    repo: string;
    title: string;
    body: string;
    fileContent: string;
    repositoryUrl: string;
    githubIntegrationConfig: GithubIntegrationConfig;
}
export declare const getGithubIntegrationConfig: (scmIntegrationsApi: ScmIntegrationRegistry, location: string) => {
    repo: string;
    owner: string;
    githubIntegrationConfig: GithubIntegrationConfig;
} | undefined;
export declare function submitGitHubPrToRepo(options: GitHubOptions, scmAuthApi: ScmAuthApi, configApi: ConfigApi): Promise<{
    link: string;
    location: string;
}>;
