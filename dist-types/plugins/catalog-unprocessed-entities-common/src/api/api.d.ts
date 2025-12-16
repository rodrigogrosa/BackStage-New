import { CatalogUnprocessedEntitiesApiResponse } from '../types';
/**
 * Options you can pass into a catalog request for additional information.
 *
 * @public
 */
export interface UnprocessedEntitiesRequestOptions {
    token?: string;
}
/**
 * Interface for the CatalogUnprocessedEntitiesApi.
 *
 * @public
 */
export interface CatalogUnprocessedEntitiesApi {
    /**
     * Returns a list of entities with state 'pending'
     *
     * @param options - Additional options
     */
    pending(options?: UnprocessedEntitiesRequestOptions): Promise<CatalogUnprocessedEntitiesApiResponse>;
    /**
     * Returns a list of entities with state 'failed'
     *
     * @param options - Additional options
     */
    failed(options?: UnprocessedEntitiesRequestOptions): Promise<CatalogUnprocessedEntitiesApiResponse>;
    /**
     * Deletes an entity from the refresh_state table
     *
     * @param entityId - The ID of the entity to delete
     * @param options - Additional options
     */
    delete(entityId: string, options?: UnprocessedEntitiesRequestOptions): Promise<void>;
}
/**
 * Default API implementation for the Catalog Unprocessed Entities plugin
 *
 * @public
 */
export declare class CatalogUnprocessedEntitiesClient implements CatalogUnprocessedEntitiesApi {
    private readonly discovery;
    private readonly fetchApi;
    constructor(discovery: {
        getBaseUrl(pluginId: string): Promise<string>;
    }, fetchApi?: {
        fetch: typeof fetch;
    });
    private fetch;
    pending(options?: UnprocessedEntitiesRequestOptions): Promise<CatalogUnprocessedEntitiesApiResponse>;
    failed(options?: UnprocessedEntitiesRequestOptions): Promise<CatalogUnprocessedEntitiesApiResponse>;
    delete(entityId: string, options?: UnprocessedEntitiesRequestOptions): Promise<void>;
}
