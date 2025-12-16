import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that initializes a git repository
 *
 * @public
 */
export declare function createGithubRepoCreateAction(options: {
    integrations: ScmIntegrationRegistry;
    githubCredentialsProvider?: GithubCredentialsProvider;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    description?: string | undefined;
    homepage?: string | undefined;
    access?: string | undefined;
    requireCodeOwnerReviews?: boolean | undefined;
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
    requiredStatusCheckContexts?: string[] | undefined;
    requireBranchesToBeUpToDate?: boolean | undefined;
    requiredConversationResolution?: boolean | undefined;
    repoVisibility?: "public" | "internal" | "private" | undefined;
    deleteBranchOnMerge?: boolean | undefined;
    allowMergeCommit?: boolean | undefined;
    allowSquashMerge?: boolean | undefined;
    squashMergeCommitTitle?: "PR_TITLE" | "COMMIT_OR_PR_TITLE" | undefined;
    squashMergeCommitMessage?: "PR_BODY" | "COMMIT_MESSAGES" | "BLANK" | undefined;
    allowRebaseMerge?: boolean | undefined;
    allowAutoMerge?: boolean | undefined;
    allowUpdateBranch?: boolean | undefined;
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
    autoInit?: boolean | undefined;
}, {
    remoteUrl: string;
    repoContentsUrl: string;
}, "v2">;
