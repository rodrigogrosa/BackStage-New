import { Knex } from 'knex';
import { DateTime } from 'luxon';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare function progressTracker(knex: Knex, logger: LoggerService): {
    stitchStart: (item: {
        entityRef: string;
        stitchRequestedAt?: DateTime;
    }) => {
        markComplete: (result: string) => void;
        markFailed: (error: Error) => void;
    };
};
