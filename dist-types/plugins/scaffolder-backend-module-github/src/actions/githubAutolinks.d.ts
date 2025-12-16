import { GithubCredentialsProvider, ScmIntegrations } from '@backstage/integration';
/**
 * Create an autolink reference for a repository
 * @public
 */
export declare function createGithubAutolinksAction(options: {
    integrations: ScmIntegrations;
    githubCredentialsProvider?: GithubCredentialsProvider;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    keyPrefix: string;
    urlTemplate: string;
    isAlphanumeric?: boolean | undefined;
    token?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
