export * from './translation';
/** @alpha */
export declare const settingsNavItem: import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
/**
 * @alpha
 */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}, {
    "nav-item:user-settings": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
    "page:user-settings": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
            providerSettings: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>, {
                singleton: true;
                optional: true;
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
