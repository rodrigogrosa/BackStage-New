import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { AuthService, DiscoveryService, LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
export declare class InternalOpenApiDocumentationProvider implements EntityProvider {
    private connection?;
    private readonly scheduleFn;
    readonly config: Config;
    readonly discovery: DiscoveryService;
    readonly logger: LoggerService;
    readonly auth: AuthService;
    constructor(config: Config, discovery: DiscoveryService, logger: LoggerService, auth: AuthService, taskRunner: SchedulerServiceTaskRunner);
    static fromConfig(config: Config, options: {
        discovery: DiscoveryService;
        logger: LoggerService;
        schedule: SchedulerService;
        auth: AuthService;
    }): InternalOpenApiDocumentationProvider;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.connect} */
    connect(connection: EntityProviderConnection): Promise<void>;
    private createScheduleFn;
    refresh(logger: LoggerService): Promise<void>;
}
