import { Knex } from 'knex';
import { StitchingStrategy } from '../../../stitching/types';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Performs the act of stitching - to take all of the various outputs from the
 * ingestion process, and stitching them together into the final entity JSON
 * shape.
 */
export declare function performStitching(options: {
    knex: Knex | Knex.Transaction;
    logger: LoggerService;
    strategy: StitchingStrategy;
    entityRef: string;
    stitchTicket?: string;
}): Promise<'changed' | 'unchanged' | 'abandoned'>;
