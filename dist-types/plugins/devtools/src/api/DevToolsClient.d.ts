import { DiscoveryApi, FetchApi } from '@backstage/core-plugin-api';
import { ConfigInfo, DevToolsInfo, ExternalDependency } from '@backstage/plugin-devtools-common';
import { ScheduledTasks, TriggerScheduledTask } from '@backstage/plugin-devtools-common/alpha';
import { DevToolsApi } from './DevToolsApi';
export declare class DevToolsClient implements DevToolsApi {
    private readonly discoveryApi;
    private readonly fetchApi;
    constructor(options: {
        discoveryApi: DiscoveryApi;
        fetchApi: FetchApi;
    });
    getConfig(): Promise<ConfigInfo | undefined>;
    getScheduledTasksByPlugin(plugin: string): Promise<ScheduledTasks>;
    triggerScheduledTask(plugin: string, taskId: string): Promise<TriggerScheduledTask>;
    getExternalDependencies(): Promise<ExternalDependency[] | undefined>;
    getInfo(): Promise<DevToolsInfo | undefined>;
    private get;
}
