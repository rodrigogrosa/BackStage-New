import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:projectVariable:create` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const createGitlabProjectVariableAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    projectId: string | number;
    key: string;
    value: string;
    variableType: string;
    token?: string | undefined;
    variableProtected?: boolean | undefined;
    masked?: boolean | undefined;
    raw?: boolean | undefined;
    environmentScope?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
