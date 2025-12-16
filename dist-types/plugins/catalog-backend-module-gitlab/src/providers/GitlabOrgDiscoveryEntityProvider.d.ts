import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { EventsService } from '@backstage/plugin-events-node';
import { GroupTransformer as GroupEntitiesTransformer, GroupNameTransformer, UserTransformer } from '../lib/types';
/**
 * Discovers users and groups from a Gitlab instance.
 * @public
 */
export declare class GitlabOrgDiscoveryEntityProvider implements EntityProvider {
    private readonly config;
    private readonly integration;
    private readonly logger;
    private readonly events?;
    private readonly scheduleFn;
    private connection?;
    private userTransformer;
    private groupEntitiesTransformer;
    private groupNameTransformer;
    private readonly gitLabClient;
    private readonly groupPatterns;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        events?: EventsService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
        userTransformer?: UserTransformer;
        groupEntitiesTransformer?: GroupEntitiesTransformer;
        groupNameTransformer?: GroupNameTransformer;
    }): GitlabOrgDiscoveryEntityProvider[];
    private constructor();
    getProviderName(): string;
    connect(connection: EntityProviderConnection): Promise<void>;
    private createScheduleFn;
    private refresh;
    private onGroupChange;
    private onGroupEdit;
    private onUserChange;
    private onMembershipChange;
    private shouldProcessGroup;
    private shouldProcessUser;
    private withLocations;
    private getRelations;
}
