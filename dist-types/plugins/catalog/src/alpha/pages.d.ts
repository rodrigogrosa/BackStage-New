export declare const catalogPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        pagination: boolean | {
            mode: "cursor" | "offset";
            offset?: number | undefined;
            limit?: number | undefined;
        };
        path: string | undefined;
    };
    configInput: {
        pagination?: boolean | {
            mode: "cursor" | "offset";
            offset?: number | undefined;
            limit?: number | undefined;
        } | undefined;
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        filters: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>, {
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
export declare const catalogEntityPage: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        groups: Record<string, {
            title: string;
        }>[] | undefined;
        path: string | undefined;
    };
    configInput: {
        groups?: Record<string, {
            title: string;
        }>[] | undefined;
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        headers: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
        contents: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-title", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-group", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
        contextMenuItems: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "page";
    name: "entity";
    params: {
        defaultPath?: [Error: `Use the 'path' param instead`];
        path: string;
        loader: () => Promise<JSX.Element>;
        routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
    };
}>;
declare const _default: (import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        pagination: boolean | {
            mode: "cursor" | "offset";
            offset?: number | undefined;
            limit?: number | undefined;
        };
        path: string | undefined;
    };
    configInput: {
        pagination?: boolean | {
            mode: "cursor" | "offset";
            offset?: number | undefined;
            limit?: number | undefined;
        } | undefined;
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        filters: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>, {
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
}> | import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
    config: {
        groups: Record<string, {
            title: string;
        }>[] | undefined;
        path: string | undefined;
    };
    configInput: {
        groups?: Record<string, {
            title: string;
        }>[] | undefined;
        path?: string | undefined;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {
        headers: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
        contents: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("@backstage/frontend-plugin-api").RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-title", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-filter-expression", {
            optional: true;
        }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "catalog.entity-content-group", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
        contextMenuItems: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<(entity: import("@backstage/catalog-model").Entity) => boolean, "catalog.entity-filter-function", {
            optional: true;
        }>, {
            singleton: false;
            optional: false;
        }>;
    };
    kind: "page";
    name: "entity";
    params: {
        defaultPath?: [Error: `Use the 'path' param instead`];
        path: string;
        loader: () => Promise<JSX.Element>;
        routeRef?: import("@backstage/frontend-plugin-api").RouteRef;
    };
}>)[];
export default _default;
