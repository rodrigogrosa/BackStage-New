import { Entity } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection, DeferredEntity, CatalogService } from '@backstage/plugin-catalog-node';
import { BitbucketServerLocationParser } from './BitbucketServerLocationParser';
import { AuthService, LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
/**
 * Discovers catalog files located in Bitbucket Server.
 * The provider will search your Bitbucket Server instance and register catalog files matching the configured path
 * as Location entity and via following processing steps add all contained catalog entities.
 * This can be useful as an alternative to static locations or manually adding things to the catalog.
 *
 * @public
 */
export declare class BitbucketServerEntityProvider implements EntityProvider {
    private readonly integration;
    private readonly config;
    private readonly parser;
    private readonly logger;
    private readonly scheduleFn;
    private connection?;
    private readonly catalogApi?;
    private readonly events?;
    private readonly auth?;
    private eventConfigErrorThrown;
    private readonly targetAnnotation;
    private readonly defaultBranchAnnotation;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        events?: EventsService;
        parser?: BitbucketServerLocationParser;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
        catalogApi?: CatalogService;
        auth?: AuthService;
    }): BitbucketServerEntityProvider[];
    private constructor();
    private createScheduleFn;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.connect} */
    connect(connection: EntityProviderConnection): Promise<void>;
    refresh(logger: LoggerService): Promise<void>;
    private findEntities;
    private isDefaultBranchPush;
    /**
     * Checks if the provider is able to handle events
     * @returns Boolean
     */
    private canHandleEvents;
    private getLocationEntity;
    private onRepoPush;
    private getAddedEntities;
    private findExistingLocations;
}
export declare function toDeferredEntities(targets: Entity[], locationKey: string): DeferredEntity[];
