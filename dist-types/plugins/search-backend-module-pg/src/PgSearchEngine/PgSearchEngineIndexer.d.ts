import { BatchSearchEngineIndexer } from '@backstage/plugin-search-backend-node';
import { IndexableDocument } from '@backstage/plugin-search-common';
import { DatabaseStore } from '../database';
import { LoggerService } from '@backstage/backend-plugin-api';
/** @public */
export type PgSearchEngineIndexerOptions = {
    batchSize: number;
    type: string;
    databaseStore: DatabaseStore;
    logger?: LoggerService;
};
/** @public */
export declare class PgSearchEngineIndexer extends BatchSearchEngineIndexer {
    private logger?;
    private store;
    private type;
    private tx;
    private numRecords;
    constructor(options: PgSearchEngineIndexerOptions);
    initialize(): Promise<void>;
    index(documents: IndexableDocument[]): Promise<void>;
    finalize(): Promise<void>;
}
