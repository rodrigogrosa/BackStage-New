import { Knex } from 'knex';
import { StitchingStrategy } from '../../../stitching/types';
/**
 * Finds and deletes all orphaned entities, i.e. entities that do not have any
 * incoming references to them, and also eagerly deletes all of their children
 * that would otherwise become orphaned.
 */
export declare function deleteOrphanedEntities(options: {
    knex: Knex.Transaction | Knex;
    strategy: StitchingStrategy;
}): Promise<number>;
