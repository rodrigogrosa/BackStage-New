import { RouteRef } from '@backstage/core-plugin-api';
import { BackstageRouteObject } from './types';
export declare const MATCH_ALL_ROUTE: BackstageRouteObject;
interface RoutingV2CollectorContext {
    routeRef?: RouteRef;
    gatherPath?: string;
    gatherRouteRef?: RouteRef;
    obj?: BackstageRouteObject;
    isElementAncestor?: boolean;
}
export declare const routingV2Collector: import("../extensions/traversal").Collector<{
    paths: Map<RouteRef, string>;
    parents: Map<RouteRef, RouteRef | undefined>;
    objects: BackstageRouteObject[];
}, RoutingV2CollectorContext | undefined>;
export declare const featureFlagCollector: import("../extensions/traversal").Collector<Set<string>, void>;
export {};
