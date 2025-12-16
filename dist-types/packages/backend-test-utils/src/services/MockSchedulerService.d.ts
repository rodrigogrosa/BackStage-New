import { SchedulerService, SchedulerServiceTaskDescriptor, SchedulerServiceTaskInvocationDefinition, SchedulerServiceTaskRunner, SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
export declare class MockSchedulerService implements SchedulerService {
    #private;
    /**
     * Creates a service factory for this mock scheduler instance, which can be installed in a test backend
     */
    factory(options?: {
        skipTaskRunOnStartup?: boolean;
        includeManualTasksOnStartup?: boolean;
        includeInitialDelayedTasksOnStartup?: boolean;
    }): import("@backstage/backend-plugin-api").ServiceFactory<SchedulerService, "plugin", "singleton">;
    createScheduledTaskRunner(schedule: SchedulerServiceTaskScheduleDefinition): SchedulerServiceTaskRunner;
    getScheduledTasks(): Promise<SchedulerServiceTaskDescriptor[]>;
    scheduleTask(task: SchedulerServiceTaskScheduleDefinition & SchedulerServiceTaskInvocationDefinition): Promise<void>;
    triggerTask(id: string): Promise<void>;
    /**
     * Wait for the task with the given ID to complete.
     *
     * If the task has not yet been scheduled or started, this will wait for it to be scheduled, started, and completed
     *
     * @param id - The task ID to wait for
     * @returns A promise that resolves when the task is completed
     */
    waitForTask(id: string): Promise<void>;
}
