import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Create a new action that commits into a gitlab repository.
 *
 * @public
 */
export declare const createGitlabRepoPushAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    branchName: string;
    commitMessage: string;
    sourcePath?: string | undefined;
    targetPath?: string | undefined;
    token?: string | undefined;
    commitAction?: "create" | "update" | "delete" | "auto" | undefined;
}, {
    projectid: string;
    projectPath: string;
    commitHash: string;
}, "v2">;
