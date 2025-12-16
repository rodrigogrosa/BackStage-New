import { HumanDuration } from '@backstage/types';
import { Duration } from 'luxon';
/**
 * Waits for a certain period of time.
 *
 * @remarks
 *
 * This task is useful to give some waiting time for manual intervention.
 * Has to be used in a combination with other actions.
 *
 * @public
 */
export declare function createWaitAction(options?: {
    maxWaitTime?: Duration | HumanDuration;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    minutes?: number | undefined;
    seconds?: number | undefined;
    milliseconds?: number | undefined;
}, {
    [x: string]: any;
}, "v2">;
