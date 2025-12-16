import { LoggerService } from '@backstage/backend-plugin-api';
import { SchedulerServiceTaskFunction } from '@backstage/backend-plugin-api';
import { TaskSettingsV2, TaskApiTasksResponse } from './types';
/**
 * Implements tasks that run locally without cross-host collaboration.
 *
 * @private
 */
export declare class LocalTaskWorker {
    #private;
    private abortWait;
    private readonly taskId;
    private readonly fn;
    private readonly logger;
    constructor(taskId: string, fn: SchedulerServiceTaskFunction, logger: LoggerService);
    start(settings: TaskSettingsV2, options: {
        signal: AbortSignal;
    }): void;
    trigger(): void;
    taskState(): TaskApiTasksResponse['taskState'];
    workerState(): TaskApiTasksResponse['workerState'];
    /**
     * Does the once-at-startup initial wait, if configured.
     */
    private performInitialWait;
    /**
     * Makes a single attempt at running the task to completion.
     */
    private runOnce;
    /**
     * Sleeps until it's time to run the task again.
     */
    private waitUntilNext;
    private sleep;
}
