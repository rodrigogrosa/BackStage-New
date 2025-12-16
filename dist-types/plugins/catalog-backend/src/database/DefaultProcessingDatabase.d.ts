import { Knex } from 'knex';
import { ProcessingIntervalFunction } from '../processing/refresh';
import { DbRelationsRow } from './tables';
import { GetProcessableEntitiesResult, ListParentsOptions, ListParentsResult, ProcessingDatabase, Transaction, UpdateEntityCacheOptions, UpdateProcessedEntityOptions } from './types';
import { EventsService } from '@backstage/plugin-events-node';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class DefaultProcessingDatabase implements ProcessingDatabase {
    private readonly options;
    constructor(options: {
        database: Knex;
        logger: LoggerService;
        refreshInterval: ProcessingIntervalFunction;
        events: EventsService;
    });
    updateProcessedEntity(txOpaque: Transaction, options: UpdateProcessedEntityOptions): Promise<{
        previous: {
            relations: DbRelationsRow[];
        };
    }>;
    updateProcessedEntityErrors(txOpaque: Transaction, options: UpdateProcessedEntityOptions): Promise<void>;
    updateEntityCache(txOpaque: Transaction, options: UpdateEntityCacheOptions): Promise<void>;
    getProcessableEntities(maybeTx: Transaction | Knex, request: {
        processBatchSize: number;
    }): Promise<GetProcessableEntitiesResult>;
    listParents(txOpaque: Transaction, options: ListParentsOptions): Promise<ListParentsResult>;
    transaction<T>(fn: (tx: Transaction) => Promise<T>): Promise<T>;
    private deduplicateRelations;
    /**
     * Add a set of deferred entities for processing.
     * The entities will be added at the front of the processing queue.
     */
    private addUnprocessedEntities;
}
