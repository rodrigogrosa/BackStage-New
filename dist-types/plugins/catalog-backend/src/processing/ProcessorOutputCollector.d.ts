import { Entity } from '@backstage/catalog-model';
import { CatalogProcessor, CatalogProcessorResult, DeferredEntity, EntityRelationSpec } from '@backstage/plugin-catalog-node';
import { RefreshKeyData } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Helper class for aggregating all of the emitted data from processors.
 */
export declare class ProcessorOutputCollector {
    private readonly errors;
    private readonly relations;
    private readonly deferredEntities;
    private readonly refreshKeys;
    private done;
    private readonly logger;
    private readonly parentEntity;
    constructor(logger: LoggerService, parentEntity: Entity);
    generic(): (i: CatalogProcessorResult) => void;
    forProcessor(processor: CatalogProcessor): (i: CatalogProcessorResult) => void;
    results(): {
        errors: Error[];
        relations: EntityRelationSpec[];
        refreshKeys: RefreshKeyData[];
        deferredEntities: DeferredEntity[];
    };
    private receive;
}
