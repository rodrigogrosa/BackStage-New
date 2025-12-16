import { DatabaseService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { HumanDuration } from '@backstage/types';
import { PluginKeySource } from './types';
export declare function createPluginKeySource(options: {
    config: RootConfigService;
    database: DatabaseService;
    logger: LoggerService;
    keyDuration: HumanDuration;
    algorithm?: string;
}): Promise<PluginKeySource>;
