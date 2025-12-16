/**
 * Contains the themes installed into the app.
 */
export declare const AppThemeApi: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
    inputs: {
        themes: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/frontend-plugin-api").AppTheme, "core.theme.theme", {}>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "api";
    name: "app-theme";
    params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
}>;
export declare const LightTheme: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "theme";
    name: "light";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AppTheme, "core.theme.theme", {}>;
    inputs: {};
    params: {
        theme: import("@backstage/frontend-plugin-api").AppTheme;
    };
}>;
export declare const DarkTheme: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "theme";
    name: "dark";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AppTheme, "core.theme.theme", {}>;
    inputs: {};
    params: {
        theme: import("@backstage/frontend-plugin-api").AppTheme;
    };
}>;
