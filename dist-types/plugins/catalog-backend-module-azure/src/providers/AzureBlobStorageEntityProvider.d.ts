import { Config } from '@backstage/config';
import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
/**
 * Provider which discovers catalog files within an Azure Storage accounts.
 *
 * Use `AzureBlobStorageEntityProvider.fromConfig(...)` to create instances.
 *
 * @public
 */
export declare class AzureBlobStorageEntityProvider implements EntityProvider {
    private readonly logger;
    private connection?;
    private blobServiceClient?;
    private readonly scheduleFn;
    static fromConfig(configRoot: Config, options: {
        logger: LoggerService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
    }): AzureBlobStorageEntityProvider[];
    private readonly config;
    private readonly integration;
    private readonly credentialsProvider;
    private constructor();
    private createScheduleFn;
    getProviderName(): string;
    connect(connection: EntityProviderConnection): Promise<void>;
    refresh(logger: LoggerService): Promise<void>;
    private listAllBlobKeys;
    private createLocationSpec;
    private createObjectUrl;
}
