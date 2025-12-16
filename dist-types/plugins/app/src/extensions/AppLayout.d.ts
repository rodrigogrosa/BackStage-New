export declare const AppLayout: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {
        nav: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>, {
            singleton: true;
            optional: false;
        }>;
        content: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>, {
            singleton: true;
            optional: false;
        }>;
    };
    params: never;
    kind: undefined;
    name: "layout";
}>;
