/** @alpha */
export declare const searchApi: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    kind: "api";
    name: undefined;
    config: {};
    configInput: {};
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
    inputs: {};
    params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
}>;
/** @alpha */
export declare const searchPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        noTrack: boolean;
        path: string | undefined;
    };
    configInput: {
        noTrack?: boolean | undefined;
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        items: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
            component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
            icon?: import("react").JSX.Element;
        }, "search.search-result-list-item.item", {}>, {
            singleton: false;
            optional: false;
        }>;
        resultTypes: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            value: string;
            name: string;
            icon: import("react").JSX.Element;
        }, "search.filters.result-types.type", {}>, {
            singleton: false;
            optional: false;
        }>;
        searchFilters: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            component: import("@backstage/plugin-search-react/alpha").SearchFilterExtensionComponent;
        }, "search.filters.filter", {}>, {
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
/** @alpha */
export declare const searchNavItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
/** @alpha */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}, {
    "api:search": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: undefined;
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "nav-item:search": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "page:search": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        config: {
            noTrack: boolean;
            path: string | undefined;
        };
        configInput: {
            noTrack?: boolean | undefined;
            path?: string | undefined;
        };
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }>;
        inputs: {
            items: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
                predicate?: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionPredicate;
                component: import("@backstage/plugin-search-react/alpha").SearchResultItemExtensionComponent;
                icon?: import("react").JSX.Element;
            }, "search.search-result-list-item.item", {}>, {
                singleton: false;
                optional: false;
            }>;
            resultTypes: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
                value: string;
                name: string;
                icon: import("react").JSX.Element;
            }, "search.filters.result-types.type", {}>, {
                singleton: false;
                optional: false;
            }>;
            searchFilters: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
                component: import("@backstage/plugin-search-react/alpha").SearchFilterExtensionComponent;
            }, "search.filters.filter", {}>, {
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
}>;
export default _default;
/** @alpha */
export { searchTranslationRef } from './translation';
