import { Config } from '@backstage/config';
import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that creates a Gerrit review
 * @public
 */
export declare function createPublishGerritReviewAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    branch?: string | undefined;
    sourcePath?: string | undefined;
    gitCommitMessage?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
    signCommit?: boolean | undefined;
}, {
    reviewUrl?: string | undefined;
    repoContentsUrl?: string | undefined;
}, "v2">;
