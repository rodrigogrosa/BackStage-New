import { Config } from '@backstage/config';
import { ConfigInfo, DevToolsInfo, ExternalDependency } from '@backstage/plugin-devtools-common';
import { LoggerService } from '@backstage/backend-plugin-api';
/** @public */
export declare class DevToolsBackendApi {
    private readonly logger;
    private readonly config;
    constructor(logger: LoggerService, config: Config);
    listExternalDependencyDetails(): Promise<ExternalDependency[]>;
    private fetchExternalDependency;
    private pingExternalDependency;
    listConfig(): Promise<ConfigInfo>;
    listInfo(): Promise<DevToolsInfo>;
}
export declare function isValidUrl(url: string): boolean;
