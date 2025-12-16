import { Entity } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import { GithubCredentialsProvider, GithubIntegrationConfig } from '@backstage/integration';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { EventsService } from '@backstage/plugin-events-node';
import { TeamTransformer, UserTransformer, GithubPageSizes } from '../lib';
import { LoggerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
/**
 * Options for {@link GithubMultiOrgEntityProvider}.
 *
 * @public
 */
export interface GithubMultiOrgEntityProviderOptions {
    /**
     * A unique, stable identifier for this provider.
     *
     * @example "production"
     */
    id: string;
    /**
     * The target that this provider should consume.
     *
     * @example "https://mycompany.github.com"
     */
    githubUrl: string;
    /**
     * The list of the GitHub orgs to consume. By default, it will consume all accessible
     * orgs on the given GitHub instance (support for GitHub App integration only).
     */
    orgs?: string[];
    /**
     * Passing the optional EventsService enables event-based delta updates.
     */
    events?: EventsService;
    /**
     * The refresh schedule to use.
     *
     * @defaultValue "manual"
     * @remarks
     *
     * If you pass in 'manual', you are responsible for calling the `read` method
     * manually at some interval.
     *
     * But more commonly you will pass in the result of
     * {@link @backstage/backend-plugin-api#SchedulerService.createScheduledTaskRunner}
     * to enable automatic scheduling of tasks.
     */
    schedule?: 'manual' | SchedulerServiceTaskRunner;
    /**
     * The logger to use.
     */
    logger: LoggerService;
    /**
     * Optionally supply a custom credentials provider, replacing the default one.
     */
    githubCredentialsProvider?: GithubCredentialsProvider;
    /**
     * Use the default namespace for groups. By default, groups will be namespaced according to their GitHub org.
     *
     * @remarks
     *
     * If set to true, groups with the same name across different orgs will be considered the same group.
     */
    alwaysUseDefaultNamespace?: boolean;
    /**
     * Optionally include a user transformer for transforming from GitHub users to User Entities
     */
    userTransformer?: UserTransformer;
    /**
     * Optionally include a team transformer for transforming from GitHub teams to Group Entities.
     * By default, groups will be namespaced according to their GitHub org.
     */
    teamTransformer?: TeamTransformer;
    /**
     * Optionally configure page sizes for GitHub GraphQL API queries.
     * Reduce these values if hitting RESOURCE_LIMITS_EXCEEDED errors.
     */
    pageSizes?: Partial<GithubPageSizes>;
    /**
     * Optionally exclude suspended users when querying organization users.
     * @defaultValue false
     * @remarks
     * Only for GitHub Enterprise instances. Will error if used against GitHub.com API.
     */
    excludeSuspendedUsers?: boolean;
}
/**
 * Ingests org data (users and groups) from GitHub.
 *
 * @public
 */
export declare class GithubMultiOrgEntityProvider implements EntityProvider {
    private readonly options;
    private connection?;
    private scheduleFn?;
    static fromConfig(config: Config, options: GithubMultiOrgEntityProviderOptions): GithubMultiOrgEntityProvider;
    constructor(options: {
        events?: EventsService;
        id: string;
        gitHubConfig: GithubIntegrationConfig;
        githubCredentialsProvider: GithubCredentialsProvider;
        githubUrl: string;
        logger: LoggerService;
        orgs?: string[];
        userTransformer?: UserTransformer;
        teamTransformer?: TeamTransformer;
        alwaysUseDefaultNamespace?: boolean;
        pageSizes?: Partial<GithubPageSizes>;
        excludeSuspendedUsers?: boolean;
    });
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
    private getPageSizes;
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.connect} */
    connect(connection: EntityProviderConnection): Promise<void>;
    /**
     * Runs one single complete ingestion. This is only necessary if you use
     * manual scheduling.
     */
    read(options?: {
        logger?: LoggerService;
    }): Promise<void>;
    private onEvent;
    private onInstallationChange;
    private onMemberChangeInOrganization;
    private onTeamChangeInOrganization;
    private onTeamEditedInOrganization;
    private onMembershipChangedInTeam;
    private schedule;
    private defaultMultiOrgTeamTransformer;
    private getAllOrgs;
    private createAddEntitiesOperation;
    private createRemoveEntitiesOperation;
}
export declare function withLocations(baseUrl: string, entity: Entity): Entity;
