export declare const registerComponentRouteRef: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
export declare const viewTechDocRouteRef: import("@backstage/core-plugin-api").ExternalRouteRef<{
    name: string;
    kind: string;
    namespace: string;
}, true>;
/**
 * @public
 */
export declare const rootRouteRef: import("@backstage/core-plugin-api").RouteRef<undefined>;
/**
 * @deprecated This is the old template route, can be deleted before next major release
 * @public
 */
export declare const legacySelectedTemplateRouteRef: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/templates/:templateName">>;
export declare const selectedTemplateRouteRef: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/templates/:namespace/:templateName">>;
export declare const scaffolderTaskRouteRef: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/tasks/:taskId">>;
export declare const scaffolderListTaskRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const actionsRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const editRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const editorRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const customFieldsRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const templateFormRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
export declare const templatingExtensionsRouteRef: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
