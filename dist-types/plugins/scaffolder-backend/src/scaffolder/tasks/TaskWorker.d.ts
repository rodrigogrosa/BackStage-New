import { AuditorService, LoggerService } from '@backstage/backend-plugin-api';
import { ScmIntegrations } from '@backstage/integration';
import { PermissionEvaluator } from '@backstage/plugin-permission-common';
import { TaskBroker, TaskContext, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
import { TemplateActionRegistry } from '../actions/TemplateActionRegistry';
import { WorkflowRunner } from './types';
import { Config } from '@backstage/config';
/**
 * TaskWorkerOptions
 */
export type TaskWorkerOptions = {
    taskBroker: TaskBroker;
    runners: {
        workflowRunner: WorkflowRunner;
    };
    concurrentTasksLimit: number;
    permissions?: PermissionEvaluator;
    logger?: LoggerService;
    auditor?: AuditorService;
    config?: Config;
    gracefulShutdown?: boolean;
};
/**
 * CreateWorkerOptions
 */
export type CreateWorkerOptions = {
    taskBroker: TaskBroker;
    actionRegistry: TemplateActionRegistry;
    integrations: ScmIntegrations;
    workingDirectory: string;
    logger: LoggerService;
    auditor?: AuditorService;
    config?: Config;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    /**
     * The number of tasks that can be executed at the same time by the worker
     * @defaultValue 10
     * @example
     * ```
     * {
     *   concurrentTasksLimit: 1,
     *   // OR
     *   concurrentTasksLimit: Infinity
     * }
     * ```
     */
    concurrentTasksLimit?: number;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
    permissions?: PermissionEvaluator;
    gracefulShutdown?: boolean;
};
/**
 * TaskWorker
 */
export declare class TaskWorker {
    private taskQueue;
    private logger;
    private auditor;
    private parameterAuditTransform;
    private stopWorkers;
    private readonly options;
    private constructor();
    static create(options: CreateWorkerOptions): Promise<TaskWorker>;
    recoverTasks(): Promise<void>;
    start(): void;
    stop(): Promise<void>;
    protected onReadyToClaimTask(): Promise<void>;
    runOneTask(task: TaskContext): Promise<void>;
}
