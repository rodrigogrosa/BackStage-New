/** @alpha */
export declare const techDocsSearchResultListItemExtension: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        title: string | undefined;
        lineClamp: number;
        asLink: boolean;
        asListItem: boolean;
        noTrack: boolean;
    };
    configInput: {
        title?: string | undefined;
        lineClamp?: number | undefined;
        asListItem?: boolean | undefined;
        asLink?: boolean | undefined;
        noTrack?: boolean | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
        component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
        icon?: import("react").JSX.Element;
    }, "search.search-result-list-item.item", {}>;
    inputs: {};
    kind: "search-result-list-item";
    name: undefined;
    params: import("@backstage/plugin-search-react/alpha").SearchResultListItemBlueprintParams;
}>;
/** @alpha */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
    docRoot: import("@backstage/core-plugin-api").RouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }>;
    entityContent: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}, {
    "api:techdocs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: undefined;
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "api:techdocs/storage": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: "storage";
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "empty-state:techdocs/entity-content": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
            optional: true;
        }>;
        inputs: {
            [x: string]: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ExtensionDataRef, {
                singleton: boolean;
                optional: boolean;
            }>;
        };
        params: never;
        kind: "empty-state";
        name: "entity-content";
    }>;
    "entity-content:techdocs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            path: string | undefined;
            title: string | undefined;
            filter: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            group: string | false | undefined;
        };
        configInput: {
            filter?: import("@backstage/plugin-catalog-react/alpha").EntityPredicate | undefined;
            path?: string | undefined;
            title?: string | undefined;
            group?: string | false | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-content-title", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "catalog.entity-content-group", {
            optional: true;
        }>;
        inputs: {
            addons: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/plugin-techdocs-react").TechDocsAddonOptions, "techdocs.addon", {}>, {
                singleton: false;
                optional: false;
            }>;
            emptyState: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
                optional: true;
            }>, {
                singleton: true;
                optional: true;
            }>;
        };
        kind: "entity-content";
        name: undefined;
        params: {
            defaultPath?: [Error: `Use the 'path' param instead`];
            path: string;
            defaultTitle?: [Error: `Use the 'title' param instead`];
            title: string;
            defaultGroup?: [Error: `Use the 'group' param instead`];
            group?: keyof typeof import("@backstage/plugin-catalog-react/alpha").defaultEntityContentGroups | (string & {});
            loader: () => Promise<JSX.Element>;
            routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
            filter?: string | import("@backstage/plugin-catalog-react/alpha").EntityPredicate | ((entity: import("@backstage/catalog-model").Entity) => boolean);
        };
    }>;
    "entity-icon-link:techdocs/read-docs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "entity-icon-link";
        name: "read-docs";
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
    "nav-item:techdocs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "page:techdocs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "page";
        name: undefined;
        config: {
            path: string | undefined;
        };
        configInput: {
            path?: string | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }>;
        inputs: {};
        params: {
            defaultPath?: [Error: `Use the 'path' param instead`];
            path: string;
            loader: () => Promise<JSX.Element>;
            routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
        };
    }>;
    "page:techdocs/reader": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
            addons: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/plugin-techdocs-react").TechDocsAddonOptions, "techdocs.addon", {}>, {
                singleton: false;
                optional: false;
            }>;
        };
        kind: "page";
        name: "reader";
        params: {
            defaultPath?: [Error: `Use the 'path' param instead`];
            path: string;
            loader: () => Promise<JSX.Element>;
            routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
        };
    }>;
    "search-result-list-item:techdocs": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            title: string | undefined;
            lineClamp: number;
            asLink: boolean;
            asListItem: boolean;
            noTrack: boolean;
        };
        configInput: {
            title?: string | undefined;
            lineClamp?: number | undefined;
            asListItem?: boolean | undefined;
            asLink?: boolean | undefined;
            noTrack?: boolean | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
            predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
            component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
            icon?: import("react").JSX.Element;
        }, "search.search-result-list-item.item", {}>;
        inputs: {};
        kind: "search-result-list-item";
        name: undefined;
        params: import("@backstage/plugin-search-react/alpha").SearchResultListItemBlueprintParams;
    }>;
}>;
export default _default;
