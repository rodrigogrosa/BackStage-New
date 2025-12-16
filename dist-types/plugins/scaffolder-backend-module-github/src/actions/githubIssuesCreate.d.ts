import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates an issue on GitHub
 * @public
 */
export declare function createGithubIssuesCreateAction(options: {
    integrations: ScmIntegrationRegistry;
    githubCredentialsProvider?: GithubCredentialsProvider;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    title: string;
    body?: string | undefined;
    assignees?: string[] | undefined;
    milestone?: string | number | undefined;
    labels?: string[] | undefined;
    token?: string | undefined;
}, {
    issueUrl: string;
    issueNumber: number;
}, "v2">;
