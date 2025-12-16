import { JsonObject } from '@backstage/types';
import { CatalogProcessor, CatalogProcessorCache } from '@backstage/plugin-catalog-node';
export declare class ProcessorCacheManager {
    private caches;
    private readonly existingState;
    constructor(existingState: JsonObject);
    forProcessor(processor: CatalogProcessor, key?: string): CatalogProcessorCache;
    collect(): JsonObject;
}
