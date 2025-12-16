import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { EventParams, EventsService, EventSubscriber } from '@backstage/plugin-events-node';
import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
/**
 * Discovers catalog files located in [GitHub](https://github.com).
 * The provider will search your GitHub account and register catalog files matching the configured path
 * as Location entity and via following processing steps add all contained catalog entities.
 * This can be useful as an alternative to static locations or manually adding things to the catalog.
 *
 * @public
 */
export declare class GithubEntityProvider implements EntityProvider, EventSubscriber {
    private readonly config;
    private readonly events?;
    private readonly logger;
    private readonly integration;
    private readonly scheduleFn;
    private connection?;
    private readonly githubCredentialsProvider;
    static fromConfig(config: Config, options: {
        events?: EventsService;
        logger: LoggerService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
    }): GithubEntityProvider[];
    private constructor();
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.connect} */
    connect(connection: EntityProviderConnection): Promise<void>;
    private createScheduleFn;
    refresh(logger: LoggerService): Promise<void>;
    private getOrganizations;
    private createGraphqlClient;
    private findCatalogFiles;
    private matchesFilters;
    private createLocationUrl;
    private static toLocationSpec;
    /** {@inheritdoc @backstage/plugin-events-node#EventSubscriber.onEvent} */
    onEvent(params: EventParams): Promise<void>;
    /** {@inheritdoc @backstage/plugin-events-node#EventSubscriber.supportsEventTopics} */
    supportsEventTopics(): string[];
    private onPush;
    private onRepoChange;
    /**
     * A repository was archived.
     *
     * Removes all entities associated with the repository.
     *
     * @param event - The repository archived event.
     */
    private onRepoArchived;
    /**
     * A repository was deleted.
     *
     * Removes all entities associated with the repository.
     *
     * @param event - The repository deleted event.
     */
    private onRepoDeleted;
    /**
     * The topics, default branch, description, or homepage of a repository was changed.
     *
     * We are interested in potential topic changes as these can be used as part of the filters.
     *
     * Removes all entities associated with the repository if the repository no longer matches the filters.
     *
     * @param event - The repository edited event.
     */
    private onRepoEdited;
    /**
     * The name of a repository was changed.
     *
     * Removes all entities associated with the repository's old name.
     * Creates new entities for the repository's new name if it still matches the filters.
     *
     * @param event - The repository renamed event.
     */
    private onRepoRenamed;
    /**
     * Ownership of the repository was transferred to a user or organization account.
     * This event is only sent to the account where the ownership is transferred.
     * To receive the `repository.transferred` event, the new owner account must have the GitHub App installed,
     * and the App must be subscribed to "Repository" events.
     *
     * Creates new entities for the repository if it matches the filters.
     *
     * @param event - The repository transferred event.
     */
    private onRepoTransferred;
    /**
     * A previously archived repository was unarchived.
     *
     * Creates new entities for the repository if it matches the filters.
     *
     * @param event - The repository unarchived event.
     */
    private onRepoUnarchived;
    private removeEntitiesForRepo;
    private addEntitiesForRepo;
    private createRepoFromEvent;
    private createRepoFromGithubResponse;
    private collectDeferredEntitiesFromCommit;
    private collectFilesFromCommit;
    private toDeferredEntities;
    private toDeferredEntitiesFromRepos;
}
export declare function parseUrl(urlString: string): {
    org: string;
    repoSearchPath: RegExp;
    catalogPath: string;
    branch: string;
    host: string;
};
export declare function escapeRegExp(str: string): RegExp;
