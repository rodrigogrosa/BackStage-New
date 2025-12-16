import { LoggerService } from '@backstage/backend-plugin-api';
import { Knex } from 'knex';
import { Duration } from 'luxon';
/**
 * Makes sure to auto-expire and clean up things that time out or for other
 * reasons should not be left lingering.
 */
export declare class PluginTaskSchedulerJanitor {
    private readonly knex;
    private readonly waitBetweenRuns;
    private readonly logger;
    constructor(options: {
        knex: Knex;
        waitBetweenRuns: Duration;
        logger: LoggerService;
    });
    start(abortSignal?: AbortSignal): Promise<void>;
    private runOnce;
}
