import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that enables GitHub Pages for a repository.
 *
 * @public
 */
export declare function createGithubPagesEnableAction(options: {
    integrations: ScmIntegrationRegistry;
    githubCredentialsProvider?: GithubCredentialsProvider;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    buildType?: "legacy" | "workflow" | undefined;
    sourceBranch?: string | undefined;
    sourcePath?: "/" | "/docs" | undefined;
    token?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
