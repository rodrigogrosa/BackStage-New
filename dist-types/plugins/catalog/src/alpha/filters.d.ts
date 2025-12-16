declare const _default: (import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "catalog-filter";
    name: "tag";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        initialFilter: string;
    };
    configInput: {
        initialFilter?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    kind: "catalog-filter";
    name: "kind";
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "catalog-filter";
    name: "type";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        mode: "all" | "owners-only" | undefined;
    };
    configInput: {
        mode?: "all" | "owners-only" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    kind: "catalog-filter";
    name: "mode";
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "catalog-filter";
    name: "namespace";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "catalog-filter";
    name: "lifecycle";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "catalog-filter";
    name: "processing-status";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    params: {
        loader: () => Promise<JSX.Element>;
    };
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        initialFilter: "all" | "owned" | "starred";
    };
    configInput: {
        initialFilter?: "all" | "owned" | "starred" | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
    inputs: {};
    kind: "catalog-filter";
    name: "list";
    params: {
        loader: () => Promise<JSX.Element>;
    };
}>)[];
export default _default;
