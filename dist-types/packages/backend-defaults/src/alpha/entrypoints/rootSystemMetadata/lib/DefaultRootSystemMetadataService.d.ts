import { LoggerService, RootConfigService, RootInstanceMetadataService } from '@backstage/backend-plugin-api';
import { RootSystemMetadataService, RootSystemMetadataServicePluginInfo } from '@backstage/backend-plugin-api/alpha';
/**
 * @alpha
 */
export declare class DefaultRootSystemMetadataService implements RootSystemMetadataService {
    #private;
    constructor(options: {
        logger: LoggerService;
        config: RootConfigService;
        instanceMetadata: RootInstanceMetadataService;
    });
    static create(pluginEnv: {
        logger: LoggerService;
        config: RootConfigService;
        instanceMetadata: RootInstanceMetadataService;
    }): DefaultRootSystemMetadataService;
    getInstalledPlugins(): Promise<RootSystemMetadataServicePluginInfo[]>;
}
