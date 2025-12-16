import { EntityProvider } from '@backstage/plugin-catalog-node';
import { LoggerService } from '@backstage/backend-plugin-api';
import { ProviderDatabase } from '../database/types';
export declare function getOrphanedEntityProviderNames({ db, providers, logger, }: {
    db: ProviderDatabase;
    providers: EntityProvider[];
    logger: LoggerService;
}): Promise<string[]>;
export declare function evictEntitiesFromOrphanedProviders(options: {
    db: ProviderDatabase;
    providers: EntityProvider[];
    logger: LoggerService;
}): Promise<void>;
