import { CatalogUnprocessedEntitiesApiResponse as CommonCatalogUnprocessedEntitiesApiResponse, CatalogUnprocessedEntitiesApi as CommonCatalogUnprocessedEntitiesApi, CatalogUnprocessedEntitiesClient as CommonCatalogUnprocessedEntitiesClient } from '@backstage/plugin-catalog-unprocessed-entities-common';
/**
 * {@link @backstage/core-plugin-api#ApiRef} for the {@link CatalogUnprocessedEntitiesApi}
 *
 * @public
 */
export declare const catalogUnprocessedEntitiesApiRef: import("@backstage/frontend-plugin-api").ApiRef<CatalogUnprocessedEntitiesApi>;
/**
 * Response expected by the {@link CatalogUnprocessedEntitiesApi}
 *
 * @public
 * @deprecated Use the type imported from `@backstage/plugin-catalog-unprocessed-entities-common` instead.
 */
export type CatalogUnprocessedEntitiesApiResponse = CommonCatalogUnprocessedEntitiesApiResponse;
/**
 * Interface for the CatalogUnprocessedEntitiesApi.
 *
 * @public
 * @deprecated Use the type imported from `@backstage/plugin-catalog-unprocessed-entities-common` instead.
 */
export interface CatalogUnprocessedEntitiesApi extends CommonCatalogUnprocessedEntitiesApi {
}
/**
 * Default API implementation for the Catalog Unprocessed Entities plugin
 *
 * @public
 * @deprecated Use the client imported from `@backstage/plugin-catalog-unprocessed-entities-common` instead.
 */
export declare class CatalogUnprocessedEntitiesClient extends CommonCatalogUnprocessedEntitiesClient {
}
