import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
export declare class ConfigLocationEntityProvider implements EntityProvider {
    private readonly config;
    constructor(config: Config);
    getProviderName(): string;
    connect(connection: EntityProviderConnection): Promise<void>;
    private getEntitiesFromConfig;
}
