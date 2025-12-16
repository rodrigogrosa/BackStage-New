import { ScmIntegrationRegistry } from '@backstage/integration';
import { Config } from '@backstage/config';
/**
 * Creates a new action that initializes a git repository of the content in the workspace
 * and publishes it to GitLab.
 *
 * @public
 */
export declare function createPublishGitlabAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    repoVisibility?: "public" | "internal" | "private" | undefined;
    defaultBranch?: string | undefined;
    gitCommitMessage?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
    signCommit?: boolean | undefined;
    sourcePath?: string | boolean | undefined;
    skipExisting?: boolean | undefined;
    token?: string | undefined;
    setUserAsOwner?: boolean | undefined;
    topics?: string[] | undefined;
    settings?: {
        path?: string | undefined;
        description?: string | undefined;
        visibility?: "public" | "internal" | "private" | undefined;
        topics?: string[] | undefined;
        merge_method?: "merge" | "rebase_merge" | "ff" | undefined;
        auto_devops_enabled?: boolean | undefined;
        ci_config_path?: string | undefined;
        squash_option?: "never" | "always" | "default_off" | "default_on" | undefined;
        only_allow_merge_if_all_discussions_are_resolved?: boolean | undefined;
        only_allow_merge_if_pipeline_succeeds?: boolean | undefined;
        allow_merge_on_skipped_pipeline?: boolean | undefined;
    } | undefined;
    branches?: {
        name: string;
        ref?: string | undefined;
        create?: boolean | undefined;
        protect?: boolean | undefined;
    }[] | undefined;
    projectVariables?: {
        value: string;
        key: string;
        description?: string | undefined;
        protected?: boolean | undefined;
        raw?: boolean | undefined;
        variable_type?: "file" | "env_var" | undefined;
        masked?: boolean | undefined;
        environment_scope?: string | undefined;
    }[] | undefined;
}, {
    remoteUrl: string;
    repoContentsUrl: string;
    projectId: number;
    commitHash: string;
    created: boolean;
}, "v2">;
