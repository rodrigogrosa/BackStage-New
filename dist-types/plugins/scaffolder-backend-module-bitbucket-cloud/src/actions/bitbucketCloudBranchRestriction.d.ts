import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that adds a branch restriction to a Bitbucket Cloud repository.
 * @public
 */
export declare function createBitbucketCloudBranchRestrictionAction(options: {
    integrations: ScmIntegrationRegistry;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    kind: "push" | "delete" | "force" | "restrict_merges" | "require_tasks_to_be_completed" | "require_approvals_to_merge" | "require_default_reviewer_approvals_to_merge" | "require_no_changes_requested" | "require_passing_builds_to_merge" | "require_commits_behind" | "reset_pullrequest_approvals_on_change" | "smart_reset_pullrequest_approvals" | "reset_pullrequest_changes_requested_on_change" | "require_all_dependencies_merged" | "enforce_merge_checks" | "allow_auto_merge_when_builds_pass";
    branchMatchKind?: "glob" | "branching_model" | undefined;
    branchType?: "development" | "production" | "release" | "feature" | "bugfix" | "hotfix" | undefined;
    pattern?: string | undefined;
    value?: number | null | undefined;
    users?: {
        uuid: string;
    }[] | undefined;
    groups?: {
        slug: string;
    }[] | undefined;
    token?: string | undefined;
}, {
    json?: string | undefined;
    statusCode?: number | undefined;
}, "v2">;
