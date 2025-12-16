/**
 * @alpha
 */
export declare const titleExtensionDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "title", {}>;
/**
 * @alpha
 */
declare const _default: import("@backstage/frontend-plugin-api").OverridableFrontendPlugin<{
    root: import("@backstage/frontend-plugin-api").RouteRef<undefined>;
}, {}, {
    "api:home/visits": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "api";
        name: "visits";
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("@backstage/frontend-plugin-api").AnyApiFactory, "core.api.factory", {}>;
        inputs: {};
        params: <TApi, TImpl extends TApi, TDeps extends { [name in string]: unknown; }>(params: import("@backstage/frontend-plugin-api").ApiFactory<TApi, TImpl, TDeps>) => import("@backstage/frontend-plugin-api").ExtensionBlueprintParams<import("@backstage/frontend-plugin-api").AnyApiFactory>;
    }>;
    "app-root-element:home/visit-listener": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
        kind: "app-root-element";
        name: "visit-listener";
        config: {};
        configInput: {};
        output: import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}>;
        inputs: {};
        params: {
            element: JSX.Element;
        };
    }>;
    "page:home": import("@backstage/frontend-plugin-api").OverridableExtensionDefinition<{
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
            props: import("@backstage/frontend-plugin-api").ExtensionInput<import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<import("react").JSX.Element, "core.reactElement", {
                optional: true;
            }> | import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "title", {
                optional: true;
            }>, {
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
export { homeTranslationRef } from './translation';
