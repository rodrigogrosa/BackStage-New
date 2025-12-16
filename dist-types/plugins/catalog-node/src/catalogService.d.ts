import { BackstageCredentials } from '@backstage/backend-plugin-api';
import { AddLocationRequest, AddLocationResponse, GetEntitiesByRefsRequest, GetEntitiesByRefsResponse, GetEntitiesRequest, GetEntitiesResponse, GetEntityAncestorsRequest, GetEntityAncestorsResponse, GetEntityFacetsRequest, GetEntityFacetsResponse, GetLocationsResponse, Location, QueryEntitiesRequest, QueryEntitiesResponse, StreamEntitiesRequest, ValidateEntityResponse } from '@backstage/catalog-client';
import { CompoundEntityRef, Entity } from '@backstage/catalog-model';
import { AnalyzeLocationRequest, AnalyzeLocationResponse } from '@backstage/plugin-catalog-common';
/**
 * @public
 */
export interface CatalogServiceRequestOptions {
    credentials: BackstageCredentials;
}
/**
 * A version of the {@link @backstage/catalog-client#CatalogApi | CatalogApi} that
 * requires backend credentials to be passed instead of a token.
 *
 * @public
 */
export interface CatalogService {
    getEntities(request: GetEntitiesRequest | undefined, options: CatalogServiceRequestOptions): Promise<GetEntitiesResponse>;
    getEntitiesByRefs(request: GetEntitiesByRefsRequest, options: CatalogServiceRequestOptions): Promise<GetEntitiesByRefsResponse>;
    queryEntities(request: QueryEntitiesRequest | undefined, options: CatalogServiceRequestOptions): Promise<QueryEntitiesResponse>;
    getEntityAncestors(request: GetEntityAncestorsRequest, options: CatalogServiceRequestOptions): Promise<GetEntityAncestorsResponse>;
    getEntityByRef(entityRef: string | CompoundEntityRef, options: CatalogServiceRequestOptions): Promise<Entity | undefined>;
    removeEntityByUid(uid: string, options: CatalogServiceRequestOptions): Promise<void>;
    refreshEntity(entityRef: string, options: CatalogServiceRequestOptions): Promise<void>;
    getEntityFacets(request: GetEntityFacetsRequest, options: CatalogServiceRequestOptions): Promise<GetEntityFacetsResponse>;
    getLocations(request: {} | undefined, options: CatalogServiceRequestOptions): Promise<GetLocationsResponse>;
    getLocationById(id: string, options: CatalogServiceRequestOptions): Promise<Location | undefined>;
    getLocationByRef(locationRef: string, options: CatalogServiceRequestOptions): Promise<Location | undefined>;
    addLocation(location: AddLocationRequest, options: CatalogServiceRequestOptions): Promise<AddLocationResponse>;
    removeLocationById(id: string, options: CatalogServiceRequestOptions): Promise<void>;
    getLocationByEntity(entityRef: string | CompoundEntityRef, options: CatalogServiceRequestOptions): Promise<Location | undefined>;
    validateEntity(entity: Entity, locationRef: string, options: CatalogServiceRequestOptions): Promise<ValidateEntityResponse>;
    analyzeLocation(location: AnalyzeLocationRequest, options: CatalogServiceRequestOptions): Promise<AnalyzeLocationResponse>;
    streamEntities(request: StreamEntitiesRequest | undefined, options: CatalogServiceRequestOptions): AsyncIterable<Entity[]>;
}
/**
 * The catalogService provides the catalog API.
 *
 * @public
 */
export declare const catalogServiceRef: import("@backstage/backend-plugin-api").ServiceRef<CatalogService, "plugin", "singleton">;
