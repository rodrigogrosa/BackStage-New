import { LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { InfinispanCacheStoreOptions } from '../../types';
export declare class InfinispanOptionsMapper {
    /**
     * Parses Infinispan options from the provided configuration path.
     *
     * @param storeConfigPath - The configuration path for the Infinispan store.
     * @param config - The root configuration service to retrieve the Infinispan configuration.
     * @param logger - An optional logger service for logging errors and warnings.
     * @returns Parsed Infinispan cache store options.
     */
    static parseInfinispanOptions(storeConfigPath: string, config: RootConfigService, logger?: LoggerService): InfinispanCacheStoreOptions;
}
