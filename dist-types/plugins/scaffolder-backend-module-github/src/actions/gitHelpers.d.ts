import { Octokit } from 'octokit';
import { LoggerService } from '@backstage/backend-plugin-api';
type BranchProtectionOptions = {
    client: Octokit;
    owner: string;
    repoName: string;
    logger: LoggerService;
    requireCodeOwnerReviews: boolean;
    requiredStatusCheckContexts?: string[];
    bypassPullRequestAllowances?: {
        users?: string[];
        teams?: string[];
        apps?: string[];
    };
    requiredApprovingReviewCount?: number;
    restrictions?: {
        users: string[];
        teams: string[];
        apps?: string[];
    };
    requireBranchesToBeUpToDate?: boolean;
    requiredConversationResolution?: boolean;
    requireLastPushApproval: boolean;
    defaultBranch?: string;
    enforceAdmins?: boolean;
    dismissStaleReviews?: boolean;
    requiredCommitSigning?: boolean;
    requiredLinearHistory?: boolean;
    blockCreations?: boolean;
};
export declare const enableBranchProtectionOnDefaultRepoBranch: ({ repoName, client, owner, logger, requireCodeOwnerReviews, bypassPullRequestAllowances, requiredApprovingReviewCount, restrictions, requiredStatusCheckContexts, requireBranchesToBeUpToDate, requiredConversationResolution, requireLastPushApproval, defaultBranch, enforceAdmins, dismissStaleReviews, requiredCommitSigning, requiredLinearHistory, blockCreations, }: BranchProtectionOptions) => Promise<void>;
export declare function entityRefToName(name: string): string;
export {};
