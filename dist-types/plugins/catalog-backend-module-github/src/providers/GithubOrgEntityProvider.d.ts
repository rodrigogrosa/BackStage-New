import { LoggerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { GithubCredentialsProvider, GithubIntegrationConfig } from '@backstage/integration';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { EventsService } from '@backstage/plugin-events-node';
import { TeamTransformer, UserTransformer } from '../lib/defaultTransformers';
/**
 * Options for {@link GithubOrgEntityProvider}.
 *
 * @public
 */
export interface GithubOrgEntityProviderOptions {
    /**
     * A unique, stable identifier for this provider.
     *
     * @example "production"
     */
    id: string;
    /**
     * The target that this provider should consume.
     *
     * @example "https://github.com/backstage"
     */
    orgUrl: string;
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
     * Optionally include a user transformer for transforming from GitHub users to User Entities
     */
    userTransformer?: UserTransformer;
    /**
     * Optionally include a team transformer for transforming from GitHub teams to Group Entities
     */
    teamTransformer?: TeamTransformer;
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
export declare class GithubOrgEntityProvider implements EntityProvider {
    private options;
    private readonly credentialsProvider;
    private connection?;
    private scheduleFn?;
    static fromConfig(config: Config, options: GithubOrgEntityProviderOptions): GithubOrgEntityProvider;
    constructor(options: {
        events?: EventsService;
        id: string;
        orgUrl: string;
        gitHubConfig: GithubIntegrationConfig;
        logger: LoggerService;
        githubCredentialsProvider?: GithubCredentialsProvider;
        userTransformer?: UserTransformer;
        teamTransformer?: TeamTransformer;
        excludeSuspendedUsers?: boolean;
    });
    /** {@inheritdoc @backstage/plugin-catalog-node#EntityProvider.getProviderName} */
    getProviderName(): string;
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
    private onTeamEditedInOrganization;
    private onMembershipChangedInOrganization;
    private onTeamChangeInOrganization;
    private onMemberChangeInOrganization;
    private schedule;
}
