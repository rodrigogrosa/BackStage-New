export declare const parseEntityRef: import("@backstage/plugin-scaffolder-node/alpha").CreatedTemplateFilter<[import("zod").ZodUnion<[import("zod").ZodString, import("zod").ZodObject<{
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
}>>;
