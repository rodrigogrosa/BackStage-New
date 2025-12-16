import { AuditorService, AuthService, DatabaseService, HttpAuthService, LifecycleService, LoggerService, PermissionsService, SchedulerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EventsService } from '@backstage/plugin-events-node';
import { TaskBroker, TemplateAction, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
import { AutocompleteHandler, CreatedTemplateFilter, CreatedTemplateGlobal, WorkspaceProvider } from '@backstage/plugin-scaffolder-node/alpha';
import express from 'express';
import { ScaffolderPermissionRuleInput } from './permissions';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { ActionsService } from '@backstage/backend-plugin-api/alpha';
/**
 * RouterOptions
 */
export interface RouterOptions {
    logger: LoggerService;
    config: Config;
    lifecycle?: LifecycleService;
    database: DatabaseService;
    catalog: CatalogService;
    scheduler?: SchedulerService;
    actions?: TemplateAction<any, any, any>[];
    /**
     * Sets the number of concurrent tasks that can be run at any given time on the TaskWorker
     * @defaultValue 10
     */
    concurrentTasksLimit?: number;
    taskBroker?: TaskBroker;
    additionalTemplateFilters?: Record<string, TemplateFilter> | CreatedTemplateFilter<any, any>[];
    additionalTemplateGlobals?: Record<string, TemplateGlobal> | CreatedTemplateGlobal[];
    additionalWorkspaceProviders?: Record<string, WorkspaceProvider>;
    permissions?: PermissionsService;
    permissionRules?: Array<ScaffolderPermissionRuleInput>;
    auth: AuthService;
    httpAuth: HttpAuthService;
    events?: EventsService;
    auditor?: AuditorService;
    autocompleteHandlers?: Record<string, AutocompleteHandler>;
    actionsRegistry: ActionsService;
}
/**
 * A method to create a router for the scaffolder backend plugin.
 */
export declare function createRouter(options: RouterOptions): Promise<express.Router>;
