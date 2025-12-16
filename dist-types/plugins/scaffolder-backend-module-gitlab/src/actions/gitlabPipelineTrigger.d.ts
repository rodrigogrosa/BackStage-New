import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:pipeline:trigger` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const createTriggerGitlabPipelineAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    projectId: number;
    tokenDescription: string;
    branch: string;
    token?: string | undefined;
    variables?: Record<string, string> | undefined;
}, {
    pipelineUrl: string;
}, "v2">;
