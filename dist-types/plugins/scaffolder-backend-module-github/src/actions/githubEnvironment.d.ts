import { ScmIntegrationRegistry } from '@backstage/integration';
import { CatalogService } from '@backstage/plugin-catalog-node';
/**
 * Creates an `github:environment:create` Scaffolder action that creates a Github Environment.
 *
 * @public
 */
export declare function createGithubEnvironmentAction(options: {
    integrations: ScmIntegrationRegistry;
    catalog: CatalogService;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    name: string;
    deploymentBranchPolicy?: {
        protected_branches: boolean;
        custom_branch_policies: boolean;
    } | undefined;
    customBranchPolicyNames?: string[] | undefined;
    customTagPolicyNames?: string[] | undefined;
    environmentVariables?: Record<string, string> | undefined;
    secrets?: Record<string, string> | undefined;
    token?: string | undefined;
    waitTimer?: number | undefined;
    preventSelfReview?: boolean | undefined;
    reviewers?: string[] | undefined;
}, {
    [x: string]: any;
}, "v2">;
