import { JsonObject } from '@backstage/types';
import { DatabaseService } from '@backstage/backend-plugin-api';
import { Knex } from 'knex';
import { TaskStore, TaskStoreCreateTaskOptions, TaskStoreCreateTaskResult, TaskStoreEmitOptions, TaskStoreListEventsOptions, TaskStoreRecoverTaskOptions, TaskStoreShutDownTaskOptions } from './types';
import { SerializedTask, SerializedTaskEvent, TaskEventType, TaskSecrets, TaskStatus } from '@backstage/plugin-scaffolder-node';
import { TaskRecovery } from '@backstage/plugin-scaffolder-common';
import { EventsService } from '@backstage/plugin-events-node';
import { PermissionCriteria } from '@backstage/plugin-permission-common';
import { TaskFilters } from '@backstage/plugin-scaffolder-node';
export type RawDbTaskRow = {
    id: string;
    spec: string;
    status: TaskStatus;
    state?: string;
    last_heartbeat_at?: string;
    created_at: string;
    created_by: string | null;
    secrets?: string | null;
    workspace?: Buffer;
};
export type RawDbTaskEventRow = {
    id: number;
    task_id: string;
    body: string;
    event_type: TaskEventType;
    created_at: string;
};
/**
 * DatabaseTaskStore
 */
export type DatabaseTaskStoreOptions = {
    database: DatabaseService | Knex;
    events?: EventsService;
};
/**
 * DatabaseTaskStore
 */
export declare class DatabaseTaskStore implements TaskStore {
    private readonly db;
    private readonly events?;
    static create(options: DatabaseTaskStoreOptions): Promise<DatabaseTaskStore>;
    private isRecoverableTask;
    private parseSpec;
    private parseTaskSecrets;
    private static getClient;
    private static runMigrations;
    private constructor();
    private getState;
    private isTaskFilter;
    private parseFilter;
    list(options: {
        createdBy?: string;
        status?: TaskStatus;
        filters?: {
            createdBy?: string | string[];
            status?: TaskStatus | TaskStatus[];
        };
        pagination?: {
            limit?: number;
            offset?: number;
        };
        order?: {
            order: 'asc' | 'desc';
            field: string;
        }[];
        permissionFilters?: PermissionCriteria<TaskFilters>;
    }): Promise<{
        tasks: SerializedTask[];
        totalTasks?: number;
    }>;
    getTask(taskId: string): Promise<SerializedTask>;
    private parseTaskRow;
    createTask(options: TaskStoreCreateTaskOptions): Promise<TaskStoreCreateTaskResult>;
    claimTask(): Promise<SerializedTask | undefined>;
    heartbeatTask(taskId: string): Promise<void>;
    listStaleTasks(options: {
        timeoutS: number;
    }): Promise<{
        tasks: {
            taskId: string;
            recovery?: TaskRecovery;
        }[];
    }>;
    completeTask(options: {
        taskId: string;
        status: TaskStatus;
        eventBody: JsonObject;
    }): Promise<void>;
    emitLogEvent(options: TaskStoreEmitOptions<{
        message: string;
    } & JsonObject>): Promise<void>;
    getTaskState({ taskId }: {
        taskId: string;
    }): Promise<{
        state: JsonObject;
    } | undefined>;
    saveTaskState(options: {
        taskId: string;
        state?: JsonObject;
    }): Promise<void>;
    listEvents(options: TaskStoreListEventsOptions): Promise<{
        events: SerializedTaskEvent[];
    }>;
    shutdownTask(options: TaskStoreShutDownTaskOptions): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
    cleanWorkspace({ taskId }: {
        taskId: string;
    }): Promise<void>;
    serializeWorkspace(options: {
        path: string;
        taskId: string;
    }): Promise<void>;
    cancelTask(options: TaskStoreEmitOptions<{
        message: string;
    } & JsonObject>): Promise<void>;
    retryTask(options: {
        secrets?: TaskSecrets;
        taskId: string;
    }): Promise<void>;
    recoverTasks(options: TaskStoreRecoverTaskOptions): Promise<{
        ids: string[];
    }>;
}
