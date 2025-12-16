import { Config } from '@backstage/config';
import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that initializes a git repository of the content in the workspace
 * and publishes it to GitHub.
 *
 * @public
 */
export declare function createPublishGithubAction(options: {
    integrations: ScmIntegrationRegistry;
    config: Config;
    githubCredentialsProvider?: GithubCredentialsProvider;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    description?: string | undefined;
    homepage?: string | undefined;
    access?: string | undefined;
    bypassPullRequestAllowances?: {
        apps?: string[] | undefined;
        users?: string[] | undefined;
        teams?: string[] | undefined;
    } | undefined;
    requiredApprovingReviewCount?: number | undefined;
    restrictions?: {
        users: string[];
        teams: string[];
        apps?: string[] | undefined;
    } | undefined;
    requireCodeOwnerReviews?: boolean | undefined;
    dismissStaleReviews?: boolean | undefined;
    requiredStatusCheckContexts?: string[] | undefined;
    requireBranchesToBeUpToDate?: boolean | undefined;
    requiredConversationResolution?: boolean | undefined;
    requireLastPushApproval?: boolean | undefined;
    repoVisibility?: "public" | "internal" | "private" | undefined;
    defaultBranch?: string | undefined;
    protectDefaultBranch?: boolean | undefined;
    protectEnforceAdmins?: boolean | undefined;
    deleteBranchOnMerge?: boolean | undefined;
    gitCommitMessage?: string | undefined;
    gitAuthorName?: string | undefined;
    gitAuthorEmail?: string | undefined;
    allowMergeCommit?: boolean | undefined;
    allowSquashMerge?: boolean | undefined;
    squashMergeCommitTitle?: "PR_TITLE" | "COMMIT_OR_PR_TITLE" | undefined;
    squashMergeCommitMessage?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK" | undefined;
    allowRebaseMerge?: boolean | undefined;
    allowAutoMerge?: boolean | undefined;
    allowUpdateBranch?: boolean | undefined;
    sourcePath?: string | undefined;
    collaborators?: ({
        user: string;
        access: string;
    } | {
        team: string;
        access: string;
    })[] | undefined;
    hasProjects?: boolean | undefined;
    hasWiki?: boolean | undefined;
    hasIssues?: boolean | undefined;
    token?: string | undefined;
    topics?: string[] | undefined;
    repoVariables?: Record<string, string> | undefined;
    secrets?: Record<string, string> | undefined;
    oidcCustomization?: {
        useDefault: boolean;
        includeClaimKeys?: string[] | undefined;
    } | undefined;
    requiredCommitSigning?: boolean | undefined;
    requiredLinearHistory?: boolean | undefined;
    customProperties?: Record<string, string | string[]> | undefined;
    subscribe?: boolean | undefined;
}, {
    remoteUrl: string;
    repoContentsUrl: string;
    commitHash: string;
}, "v2">;
