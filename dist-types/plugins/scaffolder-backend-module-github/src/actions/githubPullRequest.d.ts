import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
import { Octokit } from 'octokit';
import { createPullRequest } from 'octokit-plugin-create-pull-request';
import { Config } from '@backstage/config';
export type Encoding = 'utf-8' | 'base64';
export declare const defaultClientFactory: CreateGithubPullRequestActionOptions['clientFactory'];
/**
 * The options passed to {@link createPublishGithubPullRequestAction} method
 * @public
 */
export interface CreateGithubPullRequestActionOptions {
    /**
     * An instance of {@link @backstage/integration#ScmIntegrationRegistry} that will be used in the action.
     */
    integrations: ScmIntegrationRegistry;
    /**
     * An instance of {@link @backstage/integration#GithubCredentialsProvider} that will be used to get credentials for the action.
     */
    githubCredentialsProvider?: GithubCredentialsProvider;
    /**
     * A method to return the Octokit client with the Pull Request Plugin.
     */
    clientFactory?: (input: {
        integrations: ScmIntegrationRegistry;
        githubCredentialsProvider?: GithubCredentialsProvider;
        host: string;
        owner: string;
        repo: string;
        token?: string;
    }) => Promise<Octokit & {
        createPullRequest(options: createPullRequest.Options): Promise<{
            data: {
                html_url: string;
                number: number;
                base: {
                    ref: string;
                };
            };
        } | null>;
    }>;
    /**
     * An instance of {@link @backstage/config#Config} that will be used in the action.
     */
    config?: Config;
}
/**
 * Creates a Github Pull Request action.
 * @public
 */
export declare const createPublishGithubPullRequestAction: (options: CreateGithubPullRequestActionOptions) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    branchName: string;
    title: string;
    description: string;
    filesToDelete?: string[] | undefined;
    targetBranchName?: string | undefined;
    draft?: boolean | undefined;
    sourcePath?: string | undefined;
    targetPath?: string | undefined;
    token?: string | undefined;
    reviewers?: string[] | undefined;
    assignees?: string[] | undefined;
    teamReviewers?: string[] | undefined;
    commitMessage?: string | undefined;
    update?: boolean | undefined;
    forceFork?: boolean | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
    forceEmptyGitAuthor?: boolean | undefined;
    createWhenEmpty?: boolean | undefined;
}, {
    targetBranchName: string;
    remoteUrl: string;
    pullRequestNumber: number;
}, "v2">;
