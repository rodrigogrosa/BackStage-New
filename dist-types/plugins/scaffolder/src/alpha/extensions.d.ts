export declare const scaffolderPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        path: string | undefined;
    };
    configInput: {
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        formFields: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "page";
    name: undefined;
    params: {
        defaultPath?: [Error: `Use the 'path' param instead`];
        path: string;
        loader: () => Promise<JSX.Element>;
        routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
    };
}>;
export declare const scaffolderNavItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "nav-item";
    name: undefined;
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        title: string;
        icon: import("@backstage/frontend-plugin-api").IconComponent;
        routeRef: import("@backstage/frontend-plugin-api").RouteRef<undefined>;
    }, "core.nav-item.target", {}>;
    inputs: {};
    params: {
        title: string;
        icon: import("@backstage/frontend-plugin-api").IconComponent;
        routeRef: import("@backstage/frontend-plugin-api").RouteRef<undefined>;
    };
}>;
export declare const repoUrlPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "repo-url-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const entityNamePickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "entity-name-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const entityPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "entity-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const ownerPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "owner-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const entityTagsPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "entity-tags-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const multiEntityPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "multi-entity-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const myGroupsPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "my-groups-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const ownedEntityPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "owned-entity-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const repoBranchPickerFormField: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "scaffolder-form-field";
    name: "repo-branch-picker";
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    params: {
        field: () => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>;
    };
}>;
export declare const scaffolderApi: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "api";
    name: undefined;
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
    inputs: {};
    params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
}>;
