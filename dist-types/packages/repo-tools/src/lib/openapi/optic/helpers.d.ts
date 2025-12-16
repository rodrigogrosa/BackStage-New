import { compareSpecs, groupDiffsByEndpoint, Severity } from '@useoptic/openapi-utilities';
/**
 * The below code is copied from https://github.com/opticdev/optic/blob/main/projects/optic/src/commands/ci/comment/common.ts#L82 for use
 *  with a security flow for forked repositories.
 */
type Comparison = {
    groupedDiffs: ReturnType<typeof groupDiffsByEndpoint>;
    results: Awaited<ReturnType<typeof compareSpecs>>['results'];
};
export type CiRunDetails = {
    completed: {
        warnings: string[];
        apiName: string;
        opticWebUrl?: string | null;
        comparison: Comparison;
        specUrl?: string | null;
        capture?: any;
    }[];
    warning?: {
        apiName: string;
        warning: string;
    }[];
    failed: {
        apiName: string;
        error: string;
    }[];
    noop: {
        apiName: string;
    }[];
    severity: Severity;
};
export declare const generateCompareSummaryMarkdown: (commit: {
    sha: string;
}, results: CiRunDetails, options: {
    verbose: boolean;
}) => string;
export {};
