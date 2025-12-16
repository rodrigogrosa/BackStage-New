import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates an `gitlab:group:ensureExists` Scaffolder action.
 *
 * @public
 */
export declare const createGitlabGroupEnsureExistsAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    path: (string | {
        name: string;
        slug: string;
    })[];
    token?: string | undefined;
}, {
    groupId?: number | undefined;
}, "v2">;
