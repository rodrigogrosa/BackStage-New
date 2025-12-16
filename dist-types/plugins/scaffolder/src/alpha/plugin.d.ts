/** @alpha */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
    selectedTemplate: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/templates/:namespace/:templateName">>;
    ongoingTask: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/tasks/:taskId">>;
    actions: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    listTasks: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    edit: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    templatingExtensions: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
}, {
    registerComponent: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
    viewTechDoc: import("@backstage/core-plugin-api").ExternalRouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }, true>;
}, {
    "api:scaffolder": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: undefined;
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "api:scaffolder/form-decorators": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {
            formDecorators: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/plugin-scaffolder-react/alpha").ScaffolderFormDecorator, "scaffolder.form-decorator-loader", {}>, {
                singleton: false;
                optional: false;
            }>;
        };
        kind: "api";
        name: "form-decorators";
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "api:scaffolder/form-fields": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {
            formFields: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => Promise<import("@backstage/plugin-scaffolder-react/alpha").FormField>, "scaffolder.form-field-loader", {}>, {
                singleton: false;
                optional: false;
            }>;
        };
        kind: "api";
        name: "form-fields";
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "entity-icon-link:scaffolder/launch-template": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "entity-icon-link";
        name: "launch-template";
        config: {
            label: string | undefined;
            title: string | undefined;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
        };
        configInput: {
            filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            title?: string | undefined;
            label?: string | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<() => import("@backstage/core-components").IconLinkVerticalProps, "entity-icon-link-props", {}>;
        inputs: {};
        params: {
            useProps: () => Omit<import("@backstage/core-components").IconLinkVerticalProps, "color">;
            filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        };
    }>;
    "nav-item:scaffolder": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "page:scaffolder": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/entity-name-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/entity-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/entity-tags-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/multi-entity-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/my-groups-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/owned-entity-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/owner-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/repo-branch-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "scaffolder-form-field:scaffolder/repo-url-picker": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
}>;
export default _default;
