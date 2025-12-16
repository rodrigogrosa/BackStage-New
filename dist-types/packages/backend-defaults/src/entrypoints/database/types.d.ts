import { LifecycleService, LoggerService } from '@backstage/backend-plugin-api';
import { Knex } from 'knex';
export interface Connector {
    getClient(pluginId: string, deps: {
        logger: LoggerService;
        lifecycle: LifecycleService;
    }): Promise<Knex>;
}
