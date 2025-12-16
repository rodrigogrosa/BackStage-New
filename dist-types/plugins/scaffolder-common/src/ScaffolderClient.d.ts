import { ScmIntegrationRegistry } from '@backstage/integration';
import { Observable } from '@backstage/types';
import { type TemplateParameterSchema } from './TemplateEntityV1beta3';
import { ListActionsResponse, ListTemplatingExtensionsResponse, LogEvent, ScaffolderApi, ScaffolderDryRunOptions, ScaffolderDryRunResponse, ScaffolderGetIntegrationsListOptions, ScaffolderGetIntegrationsListResponse, ScaffolderRequestOptions, ScaffolderScaffoldOptions, ScaffolderScaffoldResponse, ScaffolderStreamLogsOptions, ScaffolderTask } from './api';
import { TaskStatus } from './schema/openapi';
/**
 * An API to interact with the scaffolder backend.
 *
 * @public
 */
export declare class ScaffolderClient implements ScaffolderApi {
    private readonly apiClient;
    private readonly discoveryApi;
    private readonly scmIntegrationsApi;
    private readonly fetchApi;
    private readonly identityApi?;
    private readonly useLongPollingLogs;
    constructor(options: {
        discoveryApi: {
            getBaseUrl(pluginId: string): Promise<string>;
        };
        fetchApi: {
            fetch: typeof fetch;
        };
        identityApi?: {
            getBackstageIdentity(): Promise<{
                type: 'user';
                userEntityRef: string;
                ownershipEntityRefs: string[];
            }>;
        };
        scmIntegrationsApi: ScmIntegrationRegistry;
        useLongPollingLogs?: boolean;
    });
    /**
     * {@inheritdoc ScaffolderApi.listTasks}
     */
    listTasks(request: {
        filterByOwnership: 'owned' | 'all';
        limit?: number;
        offset?: number;
    }, options?: ScaffolderRequestOptions): Promise<{
        tasks: ScaffolderTask[];
        totalTasks?: number;
    }>;
    getIntegrationsList(options: ScaffolderGetIntegrationsListOptions): Promise<ScaffolderGetIntegrationsListResponse>;
    /**
     * {@inheritdoc ScaffolderApi.getTemplateParameterSchema}
     */
    getTemplateParameterSchema(templateRef: string, options?: ScaffolderRequestOptions): Promise<TemplateParameterSchema>;
    /**
     * {@inheritdoc ScaffolderApi.scaffold}
     */
    scaffold(request: ScaffolderScaffoldOptions, options?: ScaffolderRequestOptions): Promise<ScaffolderScaffoldResponse>;
    /**
     * {@inheritdoc ScaffolderApi.getTask}
     */
    getTask(taskId: string, options?: ScaffolderRequestOptions): Promise<ScaffolderTask>;
    /**
     * {@inheritdoc ScaffolderApi.streamLogs}
     */
    streamLogs(request: ScaffolderStreamLogsOptions, options?: ScaffolderRequestOptions): Observable<LogEvent>;
    /**
     * {@inheritdoc ScaffolderApi.dryRun}
     */
    dryRun(request: ScaffolderDryRunOptions, options?: ScaffolderRequestOptions): Promise<ScaffolderDryRunResponse>;
    private streamLogsEventStream;
    private streamLogsPolling;
    /**
     * {@inheritdoc ScaffolderApi.listActions}
     */
    listActions(options?: ScaffolderRequestOptions): Promise<ListActionsResponse>;
    /**
     * {@inheritdoc ScaffolderApi.listTemplatingExtensions}
     */
    listTemplatingExtensions(options?: ScaffolderRequestOptions): Promise<ListTemplatingExtensionsResponse>;
    /**
     * {@inheritdoc ScaffolderApi.cancelTask}
     */
    cancelTask(taskId: string, options?: ScaffolderRequestOptions): Promise<{
        status?: TaskStatus;
    }>;
    /**
     * {@inheritdoc ScaffolderApi.retry}
     */
    retry?(taskId: string, options?: ScaffolderRequestOptions): Promise<{
        id: string;
    }>;
    /**
     * {@inheritdoc ScaffolderApi.retry}
     */
    autocomplete({ token, resource, provider, context, }: {
        token: string;
        provider: string;
        resource: string;
        context: Record<string, string>;
    }): Promise<{
        results: {
            title?: string;
            id: string;
        }[];
    }>;
    private requestRequired;
}
