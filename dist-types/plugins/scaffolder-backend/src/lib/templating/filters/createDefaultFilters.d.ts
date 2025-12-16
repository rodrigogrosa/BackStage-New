import { ScmIntegrations } from '@backstage/integration';
export declare const createDefaultFilters: (options: {
    integrations: ScmIntegrations;
}) => (import("@backstage/plugin-scaffolder-node/alpha").CreatedTemplateFilter<[import("zod").ZodString], import("zod").ZodObject<{
    repo: import("zod").ZodString;
    host: import("zod").ZodString;
} & {
    owner: import("zod").ZodOptional<import("zod").ZodString>;
    organization: import("zod").ZodOptional<import("zod").ZodString>;
    workspace: import("zod").ZodOptional<import("zod").ZodString>;
    project: import("zod").ZodOptional<import("zod").ZodString>;
}, "strip", import("zod").ZodTypeAny, {
    host: string;
    repo: string;
    workspace?: string | undefined;
    organization?: string | undefined;
    owner?: string | undefined;
    project?: string | undefined;
}, {
    host: string;
    repo: string;
    workspace?: string | undefined;
    organization?: string | undefined;
    owner?: string | undefined;
    project?: string | undefined;
}>> | import("@backstage/plugin-scaffolder-node/alpha").CreatedTemplateFilter<[import("zod").ZodUnion<[import("zod").ZodString, import("zod").ZodObject<{
    kind: import("zod").ZodOptional<import("zod").ZodString>;
    namespace: import("zod").ZodOptional<import("zod").ZodString>;
    name: import("zod").ZodString;
}, "strip", import("zod").ZodTypeAny, {
    name: string;
    kind?: string | undefined;
    namespace?: string | undefined;
}, {
    name: string;
    kind?: string | undefined;
    namespace?: string | undefined;
}>]>, import("zod").ZodOptional<import("zod").ZodObject<{
    defaultKind: import("zod").ZodOptional<import("zod").ZodString>;
    defaultNamespace: import("zod").ZodOptional<import("zod").ZodString>;
}, "strip", import("zod").ZodTypeAny, {
    defaultKind?: string | undefined;
    defaultNamespace?: string | undefined;
}, {
    defaultKind?: string | undefined;
    defaultNamespace?: string | undefined;
}>>], import("zod").ZodObject<{
    kind: import("zod").ZodString;
    namespace: import("zod").ZodString;
    name: import("zod").ZodString;
}, "strip", import("zod").ZodTypeAny, {
    name: string;
    kind: string;
    namespace: string;
}, {
    name: string;
    kind: string;
    namespace: string;
}>> | import("@backstage/plugin-scaffolder-node/alpha").CreatedTemplateFilter<[import("zod").ZodAny, import("zod").ZodString], import("zod").ZodAny> | import("@backstage/plugin-scaffolder-node/alpha").CreatedTemplateFilter<[import("zod").ZodString], import("zod").ZodString>)[];
