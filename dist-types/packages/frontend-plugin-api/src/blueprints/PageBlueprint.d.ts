import { RouteRef } from '../routing';
/**
 * Createx extensions that are routable React page components.
 *
 * @public
 */
export declare const PageBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "page";
    params: {
        /**
         * @deprecated Use the `path` param instead.
         */
        defaultPath?: [Error: `Use the 'path' param instead`];
        path: string;
        loader: () => Promise<JSX.Element>;
        routeRef?: RouteRef;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<string, "core.routing.path", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<import("react").JSX.Element, "core.reactElement", {}> | import("@backstage/frontend-plugin-api").ExtensionDataRef<RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {
        optional: true;
    }>;
    inputs: {};
    config: {
        path: string | undefined;
    };
    configInput: {
        path?: string | undefined;
    };
    dataRefs: never;
}>;
