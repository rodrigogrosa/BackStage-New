import { TaskBroker, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
import { CreatedTemplateFilter } from './filters';
import { CreatedTemplateGlobal } from './globals';
export * from '../tasks/alpha';
export * from './filters';
export * from './globals';
export * from './types';
export * from './checkpoints';
/**
 * Extension point for replacing the scaffolder task broker.
 *
 * @alpha
 * @deprecated this extension point is planned to be removed, please reach out to us in an issue if you're using this extension point and your use cases.
 */
export interface ScaffolderTaskBrokerExtensionPoint {
    setTaskBroker(taskBroker: TaskBroker): void;
}
/**
 * Extension point for replacing the scaffolder task broker.
 *
 * @alpha
 * @deprecated this extension point is planned to be removed, please reach out to us in an issue if you're using this extension point and your use cases.
 */
export declare const scaffolderTaskBrokerExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ScaffolderTaskBrokerExtensionPoint>;
/**
 * Extension point for adding template filters and globals.
 *
 * @alpha
 */
export interface ScaffolderTemplatingExtensionPoint {
    addTemplateFilters(filters: Record<string, TemplateFilter> | CreatedTemplateFilter<any, any>[]): void;
    addTemplateGlobals(globals: Record<string, TemplateGlobal> | CreatedTemplateGlobal[]): void;
}
/**
 * Extension point for adding template filters and globals.
 *
 * @alpha
 */
export declare const scaffolderTemplatingExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ScaffolderTemplatingExtensionPoint>;
/**
 * Autocomplete handler for the scaffolder.
 * @alpha
 */
export type AutocompleteHandler = ({ resource, token, context, }: {
    resource: string;
    token: string;
    context: Record<string, string>;
}) => Promise<{
    results: {
        title?: string;
        id: string;
    }[];
}>;
/**
 * Extension point for adding autocomplete handler providers
 * @alpha
 */
export interface ScaffolderAutocompleteExtensionPoint {
    addAutocompleteProvider({ id, handler, }: {
        id: string;
        handler: AutocompleteHandler;
    }): void;
}
/**
 * Extension point for adding autocomplete handlers.
 *
 * @alpha
 */
export declare const scaffolderAutocompleteExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ScaffolderAutocompleteExtensionPoint>;
/**
 * This provider has to be implemented to make it possible to serialize/deserialize scaffolder workspace.
 *
 * @alpha
 */
export interface WorkspaceProvider {
    serializeWorkspace({ path, taskId, }: {
        path: string;
        taskId: string;
    }): Promise<void>;
    cleanWorkspace(options: {
        taskId: string;
    }): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
}
/**
 * Extension point for adding workspace providers.
 *
 * @alpha
 */
export interface ScaffolderWorkspaceProviderExtensionPoint {
    addProviders(providers: Record<string, WorkspaceProvider>): void;
}
/**
 * Extension point for adding workspace providers.
 *
 * @alpha
 */
export declare const scaffolderWorkspaceProviderExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ScaffolderWorkspaceProviderExtensionPoint>;
