import { ConfigInfo, DevToolsInfo, ExternalDependency } from '@backstage/plugin-devtools-common';
import { ScheduledTasks, TriggerScheduledTask } from '@backstage/plugin-devtools-common/alpha';
export declare const devToolsApiRef: import("@backstage/frontend-plugin-api").ApiRef<DevToolsApi>;
export interface DevToolsApi {
    getConfig(): Promise<ConfigInfo | undefined>;
    getExternalDependencies(): Promise<ExternalDependency[] | undefined>;
    getInfo(): Promise<DevToolsInfo | undefined>;
    getScheduledTasksByPlugin(plugin: string): Promise<ScheduledTasks>;
    triggerScheduledTask(plugin: string, taskId: string): Promise<TriggerScheduledTask>;
}
