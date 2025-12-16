import { HumanDuration } from '@backstage/types';
import { Knex } from 'knex';
import { DateTime } from 'luxon';
/**
 * Finds entities that are marked for deferred stitching.
 *
 * @remarks
 *
 * This assumes that the stitching strategy is set to deferred.
 *
 * They are expected to already have the next_stitch_ticket set (by
 * markForStitching) so that their tickets can be returned with each item.
 *
 * All returned items have their next_stitch_at updated to be moved forward by
 * the given timeout duration. This has the effect that they will be picked up
 * for stitching again in the future, if it hasn't completed by that point for
 * some reason (restarts, crashes, etc).
 */
export declare function getDeferredStitchableEntities(options: {
    knex: Knex | Knex.Transaction;
    batchSize: number;
    stitchTimeout: HumanDuration;
}): Promise<Array<{
    entityRef: string;
    stitchTicket: string;
    stitchRequestedAt: DateTime;
}>>;
