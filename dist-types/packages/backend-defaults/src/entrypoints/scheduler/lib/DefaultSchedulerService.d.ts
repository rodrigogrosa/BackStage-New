import { DatabaseService, HttpRouterService, LoggerService, PluginMetadataService, RootLifecycleService, SchedulerService } from '@backstage/backend-plugin-api';
/**
 * Default implementation of the task scheduler service.
 *
 * @public
 */
export declare class DefaultSchedulerService {
    static create(options: {
        database: DatabaseService;
        logger: LoggerService;
        rootLifecycle: RootLifecycleService;
        httpRouter: HttpRouterService;
        pluginMetadata: PluginMetadataService;
    }): SchedulerService;
}
