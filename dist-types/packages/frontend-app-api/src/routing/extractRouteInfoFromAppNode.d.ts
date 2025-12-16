import { BackstageRouteObject } from './types';
import { AppNode } from '@backstage/frontend-plugin-api';
import { RouteAliasResolver } from './RouteAliasResolver';
export declare const MATCH_ALL_ROUTE: BackstageRouteObject;
export declare function joinPaths(...paths: string[]): string;
export declare function extractRouteInfoFromAppNode(node: AppNode, routeAliasResolver: RouteAliasResolver): RouteInfo;
