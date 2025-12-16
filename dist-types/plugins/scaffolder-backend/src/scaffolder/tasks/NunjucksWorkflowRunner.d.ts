import { ScmIntegrations } from '@backstage/integration';
import { TaskRecovery, TaskStep } from '@backstage/plugin-scaffolder-common';
import { JsonObject, JsonValue } from '@backstage/types';
import { TemplateActionRegistry } from '../actions/TemplateActionRegistry';
import { TaskTrackType, WorkflowResponse, WorkflowRunner } from './types';
import type { AuditorService, LoggerService, PermissionsService } from '@backstage/backend-plugin-api';
import { UserEntity } from '@backstage/catalog-model';
import { PolicyDecision } from '@backstage/plugin-permission-common';
import { TaskContext, TaskSecrets, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
import { Config } from '@backstage/config';
type NunjucksWorkflowRunnerOptions = {
    workingDirectory: string;
    actionRegistry: TemplateActionRegistry;
    integrations: ScmIntegrations;
    logger: LoggerService;
    auditor?: AuditorService;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
    permissions?: PermissionsService;
    config?: Config;
};
type TemplateContext = {
    parameters: JsonObject;
    environment: JsonObject;
    EXPERIMENTAL_recovery?: TaskRecovery;
    steps: {
        [stepName: string]: {
            output: {
                [outputName: string]: JsonValue;
            };
        };
    };
    secrets?: Record<string, string>;
    user?: {
        entity?: UserEntity;
        ref?: string;
    };
    each?: JsonValue;
    context: {
        task: {
            id: string;
        };
    };
};
export declare class NunjucksWorkflowRunner implements WorkflowRunner {
    private readonly defaultTemplateFilters;
    private readonly options;
    private environment;
    constructor(options: NunjucksWorkflowRunnerOptions);
    private readonly tracker;
    getEnvironmentConfig(): Promise<{
        parameters: JsonObject;
        secrets?: TaskSecrets;
    }>;
    private isSingleTemplateString;
    private render;
    executeStep(task: TaskContext, step: TaskStep, context: TemplateContext, renderTemplate: (template: string, values: unknown) => string, taskTrack: TaskTrackType, workspacePath: string, decision: PolicyDecision): Promise<void>;
    execute(task: TaskContext): Promise<WorkflowResponse>;
}
export {};
