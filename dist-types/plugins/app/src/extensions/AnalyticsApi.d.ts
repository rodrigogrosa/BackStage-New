export declare const analyticsApi: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
    inputs: {
        implementations: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/frontend-plugin-api").AnalyticsImplementationFactory<{}>, "core.analytics.factory", {}>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "api";
    name: "analytics";
    params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
}>;
