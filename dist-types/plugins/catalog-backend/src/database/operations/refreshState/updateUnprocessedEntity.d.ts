import { Entity } from '@backstage/catalog-model';
import { Knex } from 'knex';
/**
 * Attempts to update an existing refresh state row, returning true if it was
 * updated and false if there was no entity with a matching ref and location key.
 *
 * Updating the entity will also cause it to be scheduled for immediate processing.
 */
export declare function updateUnprocessedEntity(options: {
    tx: Knex | Knex.Transaction;
    entity: Entity;
    hash: string;
    locationKey?: string;
}): Promise<boolean>;
