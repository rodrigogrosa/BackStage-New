import { Knex } from 'knex';
import { CatalogDatabase, ListAncestorsOptions, ListAncestorsResult, RefreshOptions, Transaction } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class DefaultCatalogDatabase implements CatalogDatabase {
    private readonly options;
    constructor(options: {
        database: Knex;
        logger: LoggerService;
    });
    transaction<T>(fn: (tx: Transaction) => Promise<T>): Promise<T>;
    listAncestors(txOpaque: Transaction, options: ListAncestorsOptions): Promise<ListAncestorsResult>;
    refresh(txOpaque: Transaction, options: RefreshOptions): Promise<void>;
}
