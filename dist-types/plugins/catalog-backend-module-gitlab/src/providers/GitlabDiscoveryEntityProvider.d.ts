import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { EventsService } from '@backstage/plugin-events-node';
/**
 * Discovers catalog files located in your GitLab instance.
 * The provider will search your GitLab instance's projects and register catalog files matching the configured path
 * as Location entity and via following processing steps add all contained catalog entities.
 * This can be useful as an alternative to static locations or manually adding things to the catalog.
 *
 * @public
 */
export declare class GitlabDiscoveryEntityProvider implements EntityProvider {
    private readonly config;
    private readonly integration;
    private readonly logger;
    private readonly scheduleFn;
    private connection?;
    private readonly events?;
    private readonly gitLabClient;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        events?: EventsService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
    }): GitlabDiscoveryEntityProvider[];
    /**
     * Constructs a GitlabDiscoveryEntityProvider instance.
     *
     * @param options - Configuration options including config, integration, logger, and taskRunner.
     */
    private constructor();
    getProviderName(): string;
    connect(connection: EntityProviderConnection): Promise<void>;
    /**
     * Creates a scheduled task runner for refreshing the entity provider.
     *
     * @param taskRunner - The task runner instance.
     * @returns The scheduled function.
     */
    private createScheduleFn;
    /**
     * Performs a full scan on the GitLab instance searching for locations to be ingested
     *
     * @param logger - The logger instance for logging.
     */
    refresh(logger: LoggerService): Promise<void>;
    /**
     * Determine the location on GitLab to be ingested base on configured groups and filters.
     *
     * @returns A list of location to be ingested
     */
    private getEntities;
    /**
     * Deduplicate a list of projects based on their id.
     *
     * @param projects - a list of projects to be deduplicated
     * @returns a list of projects with unique id
     */
    private deduplicateProjects;
    /**
     * Retrieve a list of projects that match configuration.
     *
     * @param group - a full path of a GitLab group, can be empty
     * @returns An array of project to be processed and the number of project scanned
     */
    private getProjectsToProcess;
    private createLocationSpec;
    /**
     * Handles the "gitlab.push" event.
     *
     * @param event - The push event payload.
     */
    private onRepoPush;
    /**
     * Gets files matching the specified commit action and catalog file name.
     *
     * @param event - The push event payload.
     * @param action - The action type ('added', 'removed', or 'modified').
     * @param catalogFile - The catalog file name.
     * @returns An array of file paths.
     */
    private getFilesMatchingConfig;
    /**
     * Creates Backstage location specs for committed files.
     *
     * @param project - The GitLab project information.
     * @param addedFiles - The array of added file paths.
     * @returns An array of location specs.
     */
    private createLocationSpecCommitedFiles;
    /**
     * Converts a target URL to a LocationSpec object.
     *
     * @param target - The target URL to be converted.
     * @returns The LocationSpec object representing the URL.
     */
    private toLocationSpec;
    private toDeferredEntities;
    private shouldProcessProject;
}
