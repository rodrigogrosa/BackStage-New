import { Knex } from 'knex';
import { StitchingStrategy } from '../../../stitching/types';
/**
 * Marks a number of entities for stitching some time in the near
 * future.
 *
 * @remarks
 */
export declare function markForStitching(options: {
    knex: Knex | Knex.Transaction;
    strategy: StitchingStrategy;
    entityRefs?: Iterable<string>;
    entityIds?: Iterable<string>;
}): Promise<void>;
