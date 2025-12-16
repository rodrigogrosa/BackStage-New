import { ScmIntegrationRegistry } from '@backstage/integration';
import { Config } from '@backstage/config';
/**
 * Creates a Bitbucket Cloud Pull Request action.
 * @public
 */
export declare function createPublishBitbucketCloudPullRequestAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    title: string;
    sourceBranch: string;
    description?: string | undefined;
    targetBranch?: string | undefined;
    token?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
}, {
    pullRequestUrl: string;
}, "v2">;
