import { LoggerService, RootLifecycleService, SchedulerService, SchedulerServiceTaskDescriptor, SchedulerServiceTaskInvocationDefinition, SchedulerServiceTaskRunner, SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { Knex } from 'knex';
import express from 'express';
/**
 * Implements the actual task management.
 */
export declare class PluginTaskSchedulerImpl implements SchedulerService {
    private readonly localWorkersById;
    private readonly globalWorkersById;
    private readonly allScheduledTasks;
    private readonly shutdownInitiated;
    private readonly counter;
    private readonly duration;
    private readonly lastStarted;
    private readonly lastCompleted;
    private readonly pluginId;
    private readonly databaseFactory;
    private readonly logger;
    constructor(pluginId: string, databaseFactory: () => Promise<Knex>, logger: LoggerService, rootLifecycle: RootLifecycleService);
    triggerTask(id: string): Promise<void>;
    scheduleTask(task: SchedulerServiceTaskScheduleDefinition & SchedulerServiceTaskInvocationDefinition): Promise<void>;
    createScheduledTaskRunner(schedule: SchedulerServiceTaskScheduleDefinition): SchedulerServiceTaskRunner;
    getScheduledTasks(): Promise<SchedulerServiceTaskDescriptor[]>;
    getRouter(): express.Router;
    private instrumentedFunction;
}
export declare function parseDuration(frequency: SchedulerServiceTaskScheduleDefinition['frequency']): string;
