import { ScmIntegrationRegistry } from '@backstage/integration';
import { Config } from '@backstage/config';
/**
 * Creates a BitbucketServer Pull Request action.
 * @public
 */
export declare function createPublishBitbucketServerPullRequestAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    title: string;
    sourceBranch: string;
    description?: string | undefined;
    targetBranch?: string | undefined;
    reviewers?: string[] | undefined;
    token?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
}, {
    pullRequestUrl?: string | undefined;
}, "v2">;
