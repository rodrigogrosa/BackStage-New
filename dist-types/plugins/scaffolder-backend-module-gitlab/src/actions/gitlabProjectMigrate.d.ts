import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Create a new action that imports a gitlab project into another gitlab project (potentially from another gitlab instance).
 *
 * @public
 */
export declare const createGitlabProjectMigrateAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    destinationAccessToken: string;
    destinationUrl: string;
    sourceAccessToken: string;
    sourceFullPath: string;
    sourceUrl: string;
}, {
    importedRepoUrl: string;
    migrationId: number;
}, "v2">;
