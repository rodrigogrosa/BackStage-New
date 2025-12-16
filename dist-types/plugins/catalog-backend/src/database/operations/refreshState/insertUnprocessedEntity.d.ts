import { Entity } from '@backstage/catalog-model';
import { Knex } from 'knex';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Attempts to insert a new refresh state row for the given entity, returning
 * true if successful and false if there was a conflict.
 */
export declare function insertUnprocessedEntity(options: {
    tx: Knex | Knex.Transaction;
    entity: Entity;
    hash: string;
    locationKey?: string;
    logger: LoggerService;
}): Promise<boolean>;
