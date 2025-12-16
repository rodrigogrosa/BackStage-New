import { Knex } from 'knex';
import { ProviderDatabase, RefreshByKeyOptions, ReplaceUnprocessedEntitiesOptions, Transaction } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class DefaultProviderDatabase implements ProviderDatabase {
    private readonly options;
    constructor(options: {
        database: Knex;
        logger: LoggerService;
    });
    transaction<T>(fn: (tx: Transaction) => Promise<T>): Promise<T>;
    replaceUnprocessedEntities(txOpaque: Knex | Transaction, options: ReplaceUnprocessedEntitiesOptions): Promise<void>;
    listReferenceSourceKeys(txOpaque: Transaction): Promise<string[]>;
    refreshByRefreshKeys(txOpaque: Transaction, options: RefreshByKeyOptions): Promise<void>;
    private createDelta;
}
