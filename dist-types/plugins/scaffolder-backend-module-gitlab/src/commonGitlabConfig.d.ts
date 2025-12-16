import { z } from 'zod';
declare const commonGitlabConfig: z.ZodObject<{
    repoUrl: z.ZodString;
    token: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    repoUrl: string;
    token?: string | undefined;
}, {
    repoUrl: string;
    token?: string | undefined;
}>;
export default commonGitlabConfig;
export declare const commonGitlabConfigExample: {
    repoUrl: string;
    token: string;
};
/**
 * Gitlab issue types as specified by gitlab api
 *
 * @public
 */
export declare const IssueType: {
    readonly ISSUE: "issue";
    readonly INCIDENT: "incident";
    readonly TEST: "test_case";
    readonly TASK: "task";
};
/**
 * @public
 */
export type IssueType = (typeof IssueType)[keyof typeof IssueType];
/**
 * @public
 */
export declare namespace IssueType {
    type ISSUE = typeof IssueType.ISSUE;
    type INCIDENT = typeof IssueType.INCIDENT;
    type TEST = typeof IssueType.TEST;
    type TASK = typeof IssueType.TASK;
}
/**
 * Gitlab issue state events for modifications
 *
 * @public
 */
export declare const IssueStateEvent: {
    readonly CLOSE: "close";
    readonly REOPEN: "reopen";
};
/**
 * @public
 */
export type IssueStateEvent = (typeof IssueStateEvent)[keyof typeof IssueStateEvent];
/**
 * @public
 */
export declare namespace IssueStateEvent {
    type CLOSE = typeof IssueStateEvent.CLOSE;
    type REOPEN = typeof IssueStateEvent.REOPEN;
}
