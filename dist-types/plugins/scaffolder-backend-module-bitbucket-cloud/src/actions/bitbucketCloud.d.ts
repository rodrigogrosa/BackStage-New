import { ScmIntegrationRegistry } from '@backstage/integration';
import { Config } from '@backstage/config';
/**
 * Creates a new action that initializes a git repository of the content in the workspace
 * and publishes it to Bitbucket Cloud.
 * @public
 */
export declare function createPublishBitbucketCloudAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    description?: string | undefined;
    defaultBranch?: string | undefined;
    repoVisibility?: "public" | "private" | undefined;
    gitCommitMessage?: string | undefined;
    sourcePath?: string | undefined;
    token?: string | undefined;
    signCommit?: boolean | undefined;
}, {
    remoteUrl?: string | undefined;
    repoContentsUrl?: string | undefined;
    commitHash?: string | undefined;
}, "v2">;
