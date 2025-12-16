import { RouteRef, ExternalRouteRef, SubRouteRef, AnyRouteRefParams, RouteFunc, RouteResolutionApi } from '@backstage/frontend-plugin-api';
import { BackstageRouteObject } from './types';
import { RouteAliasResolver } from './RouteAliasResolver';
export declare function joinPaths(...paths: string[]): string;
export declare class RouteResolver implements RouteResolutionApi {
    private readonly routePaths;
    private readonly routeParents;
    private readonly routeObjects;
    private readonly routeBindings;
    private readonly appBasePath;
    private readonly routeAliasResolver;
    private readonly routeRefsById;
    constructor(routePaths: Map<RouteRef, string>, routeParents: Map<RouteRef, RouteRef | undefined>, routeObjects: BackstageRouteObject[], routeBindings: Map<ExternalRouteRef, RouteRef | SubRouteRef>, appBasePath: string, // base path without a trailing slash
    routeAliasResolver: RouteAliasResolver, routeRefsById: Map<string, RouteRef | SubRouteRef>);
    resolve<TParams extends AnyRouteRefParams>(anyRouteRef: RouteRef<TParams> | SubRouteRef<TParams> | ExternalRouteRef<TParams>, options?: {
        sourcePath?: string;
    }): RouteFunc<TParams> | undefined;
    private trimPath;
}
