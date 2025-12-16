import { LoggerService } from '@backstage/backend-plugin-api';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
export declare class GithubOrgEntityCleanerProvider implements EntityProvider {
    private readonly options;
    logger: LoggerService;
    constructor(options: {
        id: string;
        logger: LoggerService;
    });
    getProviderName(): string;
    connect(connection: EntityProviderConnection): Promise<void>;
}
