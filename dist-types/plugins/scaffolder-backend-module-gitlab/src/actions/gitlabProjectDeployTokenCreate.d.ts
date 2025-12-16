import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:projectDeployToken:create` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const createGitlabProjectDeployTokenAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    projectId: string | number;
    name: string;
    scopes: string[];
    token?: string | undefined;
    username?: string | undefined;
}, {
    deploy_token: string;
    user: string;
}, "v2">;
