export declare const AppLanguageApi: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        defaultLanguage: string | undefined;
        availableLanguages: string[] | undefined;
    };
    configInput: {
        defaultLanguage?: string | undefined;
        availableLanguages?: string[] | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
    inputs: {};
    kind: "api";
    name: "app-language";
    params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
}>;
