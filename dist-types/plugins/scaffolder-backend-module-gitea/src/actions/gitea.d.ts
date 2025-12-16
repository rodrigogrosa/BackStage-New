import { Config } from '@backstage/config';
import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that initializes a git repository using the content of the workspace.
 * and publishes it to a Gitea instance.
 * @public
 */
export declare function createPublishGiteaAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    description: string;
    defaultBranch?: string | undefined;
    repoVisibility?: "public" | "private" | undefined;
    gitCommitMessage?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
    sourcePath?: string | undefined;
    signCommit?: boolean | undefined;
}, {
    remoteUrl?: string | undefined;
    repoContentsUrl?: string | undefined;
    commitHash?: string | undefined;
}, "v2">;
