import { RouteRef as LegacyRouteRef, SubRouteRef as LegacySubRouteRef, ExternalRouteRef as LegacyExternalRouteRef, AnyRouteRefParams } from '@backstage/core-plugin-api';
import { RouteRef, SubRouteRef, ExternalRouteRef } from '@backstage/frontend-plugin-api';
/**
 * Converts a legacy route ref type to the new system.
 *
 * @public
 */
export type ToNewRouteRef<T extends LegacyRouteRef | LegacySubRouteRef | LegacyExternalRouteRef> = T extends LegacyRouteRef<infer IParams> ? RouteRef<IParams> : T extends LegacySubRouteRef<infer IParams> ? SubRouteRef<IParams> : T extends LegacyExternalRouteRef<infer IParams> ? ExternalRouteRef<IParams> : never;
/**
 * Converts a collection of legacy route refs to the new system.
 * This is particularly useful when defining plugin `routes` and `externalRoutes`.
 *
 * @public
 */
export declare function convertLegacyRouteRefs<TRefs extends {
    [name in string]: LegacyRouteRef | LegacySubRouteRef | LegacyExternalRouteRef;
}>(refs: TRefs): {
    [KName in keyof TRefs]: ToNewRouteRef<TRefs[KName]>;
};
/**
 * A temporary helper to convert a legacy route ref to the new system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: LegacyRouteRef<TParams>): RouteRef<TParams>;
/**
 * A temporary helper to convert a legacy sub route ref to the new system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createSubRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: LegacySubRouteRef<TParams>): SubRouteRef<TParams>;
/**
 * A temporary helper to convert a legacy external route ref to the new system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createExternalRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: LegacyExternalRouteRef<TParams>): ExternalRouteRef<TParams>;
/**
 * A temporary helper to convert a new route ref to the legacy system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: RouteRef<TParams>): LegacyRouteRef<TParams>;
/**
 * A temporary helper to convert a new sub route ref to the legacy system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createSubRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: SubRouteRef<TParams>): LegacySubRouteRef<TParams>;
/**
 * A temporary helper to convert a new external route ref to the legacy system.
 *
 * @public
 * @remarks
 *
 * In the future the legacy createExternalRouteRef will instead create refs compatible with both systems.
 */
export declare function convertLegacyRouteRef<TParams extends AnyRouteRefParams>(ref: ExternalRouteRef<TParams>): LegacyExternalRouteRef<TParams, true>;
