import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates an `github:branch-protection:create` Scaffolder action that configured Branch Protection in a Github Repository.
 *
 * @public
 */
export declare function createGithubBranchProtectionAction(options: {
    integrations: ScmIntegrationRegistry;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    branch?: string | undefined;
    enforceAdmins?: boolean | undefined;
    requiredApprovingReviewCount?: number | undefined;
    requireCodeOwnerReviews?: boolean | undefined;
    dismissStaleReviews?: boolean | undefined;
    bypassPullRequestAllowances?: {
        apps?: string[] | undefined;
        users?: string[] | undefined;
        teams?: string[] | undefined;
    } | undefined;
    restrictions?: {
        users: string[];
        teams: string[];
        apps?: string[] | undefined;
    } | undefined;
    requiredStatusCheckContexts?: string[] | undefined;
    requireBranchesToBeUpToDate?: boolean | undefined;
    requiredConversationResolution?: boolean | undefined;
    requireLastPushApproval?: boolean | undefined;
    requiredCommitSigning?: boolean | undefined;
    requiredLinearHistory?: boolean | undefined;
    blockCreations?: boolean | undefined;
    token?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
