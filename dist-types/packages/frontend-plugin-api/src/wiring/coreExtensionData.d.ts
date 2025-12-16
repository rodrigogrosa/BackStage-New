import { JSX } from 'react';
import { RouteRef } from '../routing/RouteRef';
/** @public */
export declare const coreExtensionData: {
    title: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "core.title", {}>;
    reactElement: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<JSX.Element, "core.reactElement", {}>;
    routePath: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<string, "core.routing.path", {}>;
    routeRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<RouteRef<import("@backstage/frontend-plugin-api").AnyRouteRefParams>, "core.routing.ref", {}>;
};
