import { LoggerService, SchedulerServiceTaskRunner, SchedulerServiceTaskFunction } from '@backstage/backend-plugin-api';
/**
 * ScheduleTaskParameters
 * @public
 */
export type ScheduleTaskParameters = {
    id: string;
    task: SchedulerServiceTaskFunction;
    scheduledRunner: SchedulerServiceTaskRunner;
};
/**
 * Scheduler responsible for all search tasks.
 * @public
 */
export declare class Scheduler {
    private logger;
    private schedule;
    private abortControllers;
    private isRunning;
    constructor(options: {
        logger: LoggerService;
    });
    /**
     * Adds each task and interval to the schedule.
     * When running the tasks, the scheduler waits at least for the time specified
     * in the interval once the task was completed, before running it again.
     */
    addToSchedule(options: ScheduleTaskParameters): void;
    /**
     * Starts the scheduling process for each task
     */
    start(): void;
    /**
     * Stop all scheduled tasks.
     */
    stop(): void;
}
