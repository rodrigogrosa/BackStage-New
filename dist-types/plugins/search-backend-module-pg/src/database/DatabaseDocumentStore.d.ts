import { DatabaseService } from '@backstage/backend-plugin-api';
import { IndexableDocument } from '@backstage/plugin-search-common';
import { Knex } from 'knex';
import { DatabaseStore, DocumentResultRow, PgSearchQuery } from './types';
/** @public */
export declare class DatabaseDocumentStore implements DatabaseStore {
    static create(database: DatabaseService): Promise<DatabaseDocumentStore>;
    static supported(knex: Knex): Promise<boolean>;
    private readonly db;
    constructor(db: Knex);
    transaction<T>(fn: (tx: Knex.Transaction) => Promise<T>): Promise<T>;
    getTransaction(): Promise<Knex.Transaction>;
    prepareInsert(tx: Knex.Transaction): Promise<void>;
    completeInsert(tx: Knex.Transaction, type: string, truncate?: boolean): Promise<void>;
    insertDocuments(tx: Knex.Transaction, type: string, documents: IndexableDocument[]): Promise<void>;
    query(tx: Knex.Transaction, searchQuery: PgSearchQuery): Promise<DocumentResultRow[]>;
}
