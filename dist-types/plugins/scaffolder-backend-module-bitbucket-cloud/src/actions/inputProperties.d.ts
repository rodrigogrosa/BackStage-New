import { z as zod } from 'zod';
declare const repoUrl: (z: typeof zod) => zod.ZodString;
declare const workspace: (z: typeof zod) => zod.ZodString;
declare const repo_slug: (z: typeof zod) => zod.ZodString;
declare const token: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
declare const pipelinesRunBody: (z: typeof zod) => zod.ZodOptional<zod.ZodObject<{
    target: zod.ZodOptional<zod.ZodObject<{
        ref_type: zod.ZodOptional<zod.ZodString>;
        type: zod.ZodOptional<zod.ZodString>;
        ref_name: zod.ZodOptional<zod.ZodString>;
        source: zod.ZodOptional<zod.ZodString>;
        destination: zod.ZodOptional<zod.ZodString>;
        destination_commit: zod.ZodOptional<zod.ZodObject<{
            hash: zod.ZodString;
        }, "strip", zod.ZodTypeAny, {
            hash: string;
        }, {
            hash: string;
        }>>;
        commit: zod.ZodOptional<zod.ZodObject<{
            type: zod.ZodString;
            hash: zod.ZodString;
        }, "strip", zod.ZodTypeAny, {
            type: string;
            hash: string;
        }, {
            type: string;
            hash: string;
        }>>;
        selector: zod.ZodOptional<zod.ZodObject<{
            type: zod.ZodString;
            pattern: zod.ZodString;
        }, "strip", zod.ZodTypeAny, {
            type: string;
            pattern: string;
        }, {
            type: string;
            pattern: string;
        }>>;
        pull_request: zod.ZodOptional<zod.ZodObject<{
            id: zod.ZodString;
        }, "strip", zod.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>>;
    }, "strip", zod.ZodTypeAny, {
        type?: string | undefined;
        source?: string | undefined;
        commit?: {
            type: string;
            hash: string;
        } | undefined;
        selector?: {
            type: string;
            pattern: string;
        } | undefined;
        ref_name?: string | undefined;
        destination?: string | undefined;
        pull_request?: {
            id: string;
        } | undefined;
        ref_type?: string | undefined;
        destination_commit?: {
            hash: string;
        } | undefined;
    }, {
        type?: string | undefined;
        source?: string | undefined;
        commit?: {
            type: string;
            hash: string;
        } | undefined;
        selector?: {
            type: string;
            pattern: string;
        } | undefined;
        ref_name?: string | undefined;
        destination?: string | undefined;
        pull_request?: {
            id: string;
        } | undefined;
        ref_type?: string | undefined;
        destination_commit?: {
            hash: string;
        } | undefined;
    }>>;
    variables: zod.ZodOptional<zod.ZodArray<zod.ZodObject<{
        key: zod.ZodString;
        value: zod.ZodString;
        secured: zod.ZodBoolean;
    }, "strip", zod.ZodTypeAny, {
        value: string;
        key: string;
        secured: boolean;
    }, {
        value: string;
        key: string;
        secured: boolean;
    }>, "many">>;
}, "strip", zod.ZodTypeAny, {
    target?: {
        type?: string | undefined;
        source?: string | undefined;
        commit?: {
            type: string;
            hash: string;
        } | undefined;
        selector?: {
            type: string;
            pattern: string;
        } | undefined;
        ref_name?: string | undefined;
        destination?: string | undefined;
        pull_request?: {
            id: string;
        } | undefined;
        ref_type?: string | undefined;
        destination_commit?: {
            hash: string;
        } | undefined;
    } | undefined;
    variables?: {
        value: string;
        key: string;
        secured: boolean;
    }[] | undefined;
}, {
    target?: {
        type?: string | undefined;
        source?: string | undefined;
        commit?: {
            type: string;
            hash: string;
        } | undefined;
        selector?: {
            type: string;
            pattern: string;
        } | undefined;
        ref_name?: string | undefined;
        destination?: string | undefined;
        pull_request?: {
            id: string;
        } | undefined;
        ref_type?: string | undefined;
        destination_commit?: {
            hash: string;
        } | undefined;
    } | undefined;
    variables?: {
        value: string;
        key: string;
        secured: boolean;
    }[] | undefined;
}>>;
declare const restriction: {
    kind: (z: typeof zod) => zod.ZodEnum<["push", "force", "delete", "restrict_merges", "require_tasks_to_be_completed", "require_approvals_to_merge", "require_default_reviewer_approvals_to_merge", "require_no_changes_requested", "require_passing_builds_to_merge", "require_commits_behind", "reset_pullrequest_approvals_on_change", "smart_reset_pullrequest_approvals", "reset_pullrequest_changes_requested_on_change", "require_all_dependencies_merged", "enforce_merge_checks", "allow_auto_merge_when_builds_pass"]>;
    branchMatchKind: (z: typeof zod) => zod.ZodOptional<zod.ZodEnum<["glob", "branching_model"]>>;
    branchType: (z: typeof zod) => zod.ZodOptional<zod.ZodEnum<["feature", "bugfix", "release", "hotfix", "development", "production"]>>;
    pattern: (z: typeof zod) => zod.ZodOptional<zod.ZodString>;
    value: (z: typeof zod) => zod.ZodOptional<zod.ZodUnion<[zod.ZodNumber, zod.ZodNull]>>;
    users: (z: typeof zod) => zod.ZodOptional<zod.ZodArray<zod.ZodObject<{
        uuid: zod.ZodString;
    }, "strip", zod.ZodTypeAny, {
        uuid: string;
    }, {
        uuid: string;
    }>, "many">>;
    groups: (z: typeof zod) => zod.ZodOptional<zod.ZodArray<zod.ZodObject<{
        slug: zod.ZodString;
    }, "strip", zod.ZodTypeAny, {
        slug: string;
    }, {
        slug: string;
    }>, "many">>;
};
export { workspace, repo_slug, pipelinesRunBody, token };
export { repoUrl, restriction };
