import { Action } from '../models/Action.model';
import { Autocomplete200Response } from '../models/Autocomplete200Response.model';
import { AutocompleteRequest } from '../models/AutocompleteRequest.model';
import { CancelTask200Response } from '../models/CancelTask200Response.model';
import { DryRun200Response } from '../models/DryRun200Response.model';
import { DryRunRequest } from '../models/DryRunRequest.model';
import { ListTasksResponse } from '../models/ListTasksResponse.model';
import { ListTemplatingExtensionsResponse } from '../models/ListTemplatingExtensionsResponse.model';
import { RetryRequest } from '../models/RetryRequest.model';
import { Scaffold201Response } from '../models/Scaffold201Response.model';
import { ScaffolderScaffoldOptions } from '../models/ScaffolderScaffoldOptions.model';
import { SerializedTask } from '../models/SerializedTask.model';
import { SerializedTaskEvent } from '../models/SerializedTaskEvent.model';
import { TemplateParameterSchema } from '../models/TemplateParameterSchema.model';
/**
 * Wraps the Response type to convey a type on the json call.
 *
 * @public
 */
export type TypedResponse<T> = Omit<Response, 'json'> & {
    json: () => Promise<T>;
};
/**
 * Options you can pass into a request for additional information.
 *
 * @public
 */
export interface RequestOptions {
    token?: string;
}
/**
 * @public
 */
export type Autocomplete = {
    path: {
        provider: string;
        resource: string;
    };
    body: AutocompleteRequest;
};
/**
 * @public
 */
export type CancelTask = {
    path: {
        taskId: string;
    };
};
/**
 * @public
 */
export type DryRun = {
    body: DryRunRequest;
};
/**
 * @public
 */
export type GetTask = {
    path: {
        taskId: string;
    };
};
/**
 * @public
 */
export type GetTemplateParameterSchema = {
    path: {
        namespace: string;
        kind: string;
        name: string;
    };
};
/**
 * @public
 */
export type ListActions = {};
/**
 * @public
 */
export type ListTasks = {
    query: {
        createdBy?: Array<string>;
        limit?: number;
        offset?: number;
        order?: Array<string>;
        status?: Array<string>;
    };
};
/**
 * @public
 */
export type ListTemplatingExtensions = {};
/**
 * @public
 */
export type Retry = {
    path: {
        taskId: string;
    };
    body: RetryRequest;
};
/**
 * @public
 */
export type Scaffold = {
    body: ScaffolderScaffoldOptions;
};
/**
 * @public
 */
export type StreamLogsPolling = {
    path: {
        taskId: string;
    };
    query: {
        after?: number;
    };
};
/**
 * @public
 */
export declare class DefaultApiClient {
    private readonly discoveryApi;
    private readonly fetchApi;
    constructor(options: {
        discoveryApi: {
            getBaseUrl(pluginId: string): Promise<string>;
        };
        fetchApi?: {
            fetch: typeof fetch;
        };
    });
    /**
     * Perform an autocomplete for the given provider and resource.
     * @param provider -
     * @param resource -
     * @param autocompleteRequest -
     */
    autocomplete(request: Autocomplete, options?: RequestOptions): Promise<TypedResponse<Autocomplete200Response>>;
    /**
     * Sends a signal to a task broker to cancel the running task by taskId.
     * @param taskId -
     */
    cancelTask(request: CancelTask, options?: RequestOptions): Promise<TypedResponse<CancelTask200Response>>;
    /**
     * Perform a dry-run of a template
     * @param dryRunRequest -
     */
    dryRun(request: DryRun, options?: RequestOptions): Promise<TypedResponse<DryRun200Response>>;
    /**
     * Get a task by ID.
     * @param taskId -
     */
    getTask(request: GetTask, options?: RequestOptions): Promise<TypedResponse<SerializedTask>>;
    /**
     * Get template parameter schema.
     * @param namespace -
     * @param kind -
     * @param name -
     */
    getTemplateParameterSchema(request: GetTemplateParameterSchema, options?: RequestOptions): Promise<TypedResponse<TemplateParameterSchema>>;
    /**
     * Returns a list of all installed actions.
     */
    listActions(request: ListActions, options?: RequestOptions): Promise<TypedResponse<Array<Action>>>;
    /**
     * Returns a list of tasks, filtering by ownership and/or status if given.
     * @param createdBy - Created by
     * @param limit - Number of records to return in the response.
     * @param offset - Number of records to skip in the query page.
     * @param order - Order
     * @param status - Status
     */
    listTasks(request: ListTasks, options?: RequestOptions): Promise<TypedResponse<ListTasksResponse>>;
    /**
     * Returns a structure describing the available templating extensions.
     */
    listTemplatingExtensions(request: ListTemplatingExtensions, options?: RequestOptions): Promise<TypedResponse<ListTemplatingExtensionsResponse>>;
    /**
     * Starts the task again from the point where it failed.
     * @param taskId -
     * @param retryRequest -
     */
    retry(request: Retry, options?: RequestOptions): Promise<TypedResponse<Scaffold201Response>>;
    /**
     * Executes the scaffolding of a component, given a template and its parameter values.
     * @param scaffolderScaffoldOptions -
     */
    scaffold(request: Scaffold, options?: RequestOptions): Promise<TypedResponse<Scaffold201Response>>;
    /**
     * Get events for a task by ID.
     * @param taskId -
     * @param after - Offset event ID to stream events after.
     */
    streamLogsPolling(request: StreamLogsPolling, options?: RequestOptions): Promise<TypedResponse<Array<SerializedTaskEvent>>>;
}
