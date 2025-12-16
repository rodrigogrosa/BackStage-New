import { AuditorService, AuthService, BackstageCredentials, LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { TaskSpec } from '@backstage/plugin-scaffolder-common';
import { SerializedTask, SerializedTaskEvent, TaskBroker, TaskBrokerDispatchOptions, TaskCompletionState, TaskContext, TaskFilters, TaskSecrets, TaskStatus } from '@backstage/plugin-scaffolder-node';
import { WorkspaceProvider, UpdateTaskCheckpointOptions } from '@backstage/plugin-scaffolder-node/alpha';
import { JsonObject, Observable } from '@backstage/types';
import { TaskStore } from './types';
import { PermissionCriteria } from '@backstage/plugin-permission-common';
/**
 * TaskManager
 */
export declare class TaskManager implements TaskContext {
    private isDone;
    private heartbeatTimeoutId?;
    static create(task: CurrentClaimedTask, storage: TaskStore, abortSignal: AbortSignal, logger: LoggerService, auth?: AuthService, config?: Config, additionalWorkspaceProviders?: Record<string, WorkspaceProvider>): TaskManager;
    private readonly task;
    private readonly storage;
    private readonly signal;
    private readonly logger;
    private readonly workspaceService;
    private readonly auth?;
    private constructor();
    get taskId(): string;
    get spec(): import("@backstage/plugin-scaffolder-common").TaskSpecV1beta3;
    get cancelSignal(): AbortSignal;
    get secrets(): TaskSecrets | undefined;
    get createdBy(): string | undefined;
    getWorkspaceName(): Promise<string>;
    rehydrateWorkspace?(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
    get done(): boolean;
    emitLog(message: string, logMetadata?: JsonObject): Promise<void>;
    getTaskState?(): Promise<{
        state?: JsonObject;
    } | undefined>;
    updateCheckpoint?(options: UpdateTaskCheckpointOptions): Promise<void>;
    serializeWorkspace?(options: {
        path: string;
    }): Promise<void>;
    cleanWorkspace?(): Promise<void>;
    complete(result: TaskCompletionState, metadata?: JsonObject): Promise<void>;
    private startTimeout;
    getInitiatorCredentials(): Promise<BackstageCredentials>;
}
/**
 * Stores the state of the current claimed task passed to the TaskContext
 *
 * @public
 */
export interface CurrentClaimedTask {
    /**
     * The TaskSpec of the current claimed task.
     */
    spec: TaskSpec;
    /**
     * The uuid of the current claimed task.
     */
    taskId: string;
    /**
     * The secrets that are stored with the task.
     */
    secrets?: TaskSecrets;
    /**
     * The state of checkpoints of the task.
     */
    state?: JsonObject;
    /**
     * The creator of the task.
     */
    createdBy?: string;
    /**
     * The workspace of the task.
     */
    workspace?: Promise<Buffer>;
}
export declare class StorageTaskBroker implements TaskBroker {
    private readonly storage;
    private readonly logger;
    private readonly config?;
    private readonly auth?;
    private readonly additionalWorkspaceProviders?;
    private readonly auditor?;
    constructor(storage: TaskStore, logger: LoggerService, config?: Config, auth?: AuthService, additionalWorkspaceProviders?: Record<string, WorkspaceProvider>, auditor?: AuditorService);
    list(options?: {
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
    private deferredDispatch;
    private registerCancellable;
    recoverTasks(): Promise<void>;
    /**
     * {@inheritdoc TaskBroker.claim}
     */
    claim(): Promise<TaskContext>;
    /**
     * {@inheritdoc TaskBroker.dispatch}
     */
    dispatch(options: TaskBrokerDispatchOptions): Promise<{
        taskId: string;
    }>;
    /**
     * {@inheritdoc TaskBroker.get}
     */
    get(taskId: string): Promise<SerializedTask>;
    /**
     * {@inheritdoc TaskBroker.event$}
     */
    event$(options: {
        taskId: string;
        after?: number;
    }): Observable<{
        events: SerializedTaskEvent[];
    }>;
    /**
     * {@inheritdoc TaskBroker.vacuumTasks}
     */
    vacuumTasks(options: {
        timeoutS: number;
    }): Promise<void>;
    private waitForDispatch;
    private signalDispatch;
    cancel(taskId: string): Promise<void>;
    retry(options: {
        secrets?: TaskSecrets;
        taskId: string;
    }): Promise<void>;
}
