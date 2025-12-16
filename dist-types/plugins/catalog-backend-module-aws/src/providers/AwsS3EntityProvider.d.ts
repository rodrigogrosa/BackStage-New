import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
/**
 * Provider which discovers catalog files (any name) within an S3 bucket.
 *
 * Use `AwsS3EntityProvider.fromConfig(...)` to create instances.
 *
 * @public
 */
export declare class AwsS3EntityProvider implements EntityProvider {
    private readonly logger;
    private s3?;
    private readonly scheduleFn;
    private connection?;
    private endpoint?;
    static fromConfig(configRoot: Config, options: {
        logger: LoggerService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
    }): AwsS3EntityProvider[];
    private readonly config;
    private readonly integration;
    private readonly awsCredentialsManager;
    private constructor();
    private createScheduleFn;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.connect} */
    connect(connection: EntityProviderConnection): Promise<void>;
    refresh(logger: LoggerService): Promise<void>;
    private listAllObjectKeys;
    private createLocationSpec;
    private createObjectUrl;
}
