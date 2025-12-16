import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:projectAccessToken:create` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const createGitlabProjectAccessTokenAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    projectId: string | number;
    repoUrl: string;
    token?: string | undefined;
    name?: string | undefined;
    accessLevel?: number | undefined;
    scopes?: string[] | undefined;
    expiresAt?: string | undefined;
}, {
    access_token: string;
}, "v2">;
