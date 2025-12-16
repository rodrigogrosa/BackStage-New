import { z as zod } from 'zod';
declare const repoUrl: (z: typeof zod) => zod.ZodString;
declare const description: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const homepage: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const access: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const requireCodeOwnerReviews: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const dismissStaleReviews: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const requiredStatusCheckContexts: (z: typeof zod) => zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
declare const requireBranchesToBeUpToDate: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const requiredConversationResolution: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const requireLastPushApproval: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const repoVisibility: (z: typeof zod) => zod.ZodOptional<zod.ZodEnum<["private", "public", "internal"]>>;
declare const deleteBranchOnMerge: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const gitAuthorName: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodString>>;
declare const gitAuthorEmail: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const allowMergeCommit: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const allowSquashMerge: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const allowUpdateBranch: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const squashMergeCommitTitle: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodEnum<["PR_TITLE", "COMMIT_OR_PR_TITLE"]>>>;
declare const squashMergeCommitMessage: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodEnum<["PR_BODY", "COMMIT_MESSAGES", "BLANK"]>>>;
declare const allowRebaseMerge: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const allowAutoMerge: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const collaborators: (z: typeof zod) => zod.ZodOptional<zod.ZodArray<zod.ZodUnion<[zod.ZodObject<{
    access: zod.ZodString;
    user: zod.ZodString;
}, "strip", zod.ZodTypeAny, {
    user: string;
    access: string;
}, {
    user: string;
    access: string;
}>, zod.ZodObject<{
    access: zod.ZodString;
    team: zod.ZodString;
}, "strip", zod.ZodTypeAny, {
    team: string;
    access: string;
}, {
    team: string;
    access: string;
}>]>, "many">>;
declare const hasProjects: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const hasWiki: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const hasIssues: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const token: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const topics: (z: typeof zod) => zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
declare const defaultBranch: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodString>>;
declare const protectDefaultBranch: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const protectEnforceAdmins: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const bypassPullRequestAllowances: (z: typeof zod) => zod.ZodOptional<zod.ZodObject<{
    apps: zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
    users: zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
    teams: zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
}, "strip", zod.ZodTypeAny, {
    apps?: string[] | undefined;
    users?: string[] | undefined;
    teams?: string[] | undefined;
}, {
    apps?: string[] | undefined;
    users?: string[] | undefined;
    teams?: string[] | undefined;
}>>;
declare const gitCommitMessage: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodString>>;
declare const sourcePath: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const requiredApprovingReviewCount: (z: typeof zod) => zod.ZodOptional<zod.ZodNumber>;
declare const restrictions: (z: typeof zod) => zod.ZodOptional<zod.ZodObject<{
    apps: zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
    users: zod.ZodArray<zod.ZodString, "many">;
    teams: zod.ZodArray<zod.ZodString, "many">;
}, "strip", zod.ZodTypeAny, {
    users: string[];
    teams: string[];
    apps?: string[] | undefined;
}, {
    users: string[];
    teams: string[];
    apps?: string[] | undefined;
}>>;
declare const requiredCommitSigning: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const requiredLinearHistory: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const blockCreations: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
declare const repoVariables: (z: typeof zod) => zod.ZodOptional<zod.ZodRecord<zod.ZodString, zod.ZodString>>;
declare const secrets: (z: typeof zod) => zod.ZodOptional<zod.ZodRecord<zod.ZodString, zod.ZodString>>;
declare const oidcCustomization: (z: typeof zod) => zod.ZodOptional<zod.ZodObject<{
    useDefault: zod.ZodDefault<zod.ZodBoolean>;
    includeClaimKeys: zod.ZodOptional<zod.ZodArray<zod.ZodString, "many">>;
}, "strip", zod.ZodTypeAny, {
    useDefault: boolean;
    includeClaimKeys?: string[] | undefined;
}, {
    useDefault?: boolean | undefined;
    includeClaimKeys?: string[] | undefined;
}>>;
declare const customProperties: (z: typeof zod) => zod.ZodOptional<zod.ZodRecord<zod.ZodString, zod.ZodUnion<[zod.ZodString, zod.ZodArray<zod.ZodString, "many">]>>>;
declare const subscribe: (z: typeof zod) => zod.ZodOptional<zod.ZodBoolean>;
declare const branch: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const autoInit: (z: typeof zod) => zod.ZodOptional<zod.ZodDefault<zod.ZodBoolean>>;
export { repoUrl, description, homepage, access, requireCodeOwnerReviews, dismissStaleReviews, requiredStatusCheckContexts, requireBranchesToBeUpToDate, requiredConversationResolution, requireLastPushApproval, repoVisibility, deleteBranchOnMerge, gitAuthorName, gitAuthorEmail, allowMergeCommit, allowSquashMerge, allowUpdateBranch, squashMergeCommitTitle, squashMergeCommitMessage, allowRebaseMerge, allowAutoMerge, collaborators, hasProjects, hasWiki, hasIssues, token, topics, defaultBranch, gitCommitMessage, sourcePath, repoVariables, secrets, oidcCustomization, customProperties, subscribe, requiredApprovingReviewCount, restrictions, requiredCommitSigning, requiredLinearHistory, protectDefaultBranch, protectEnforceAdmins, bypassPullRequestAllowances, branch, blockCreations, autoInit, };
