import { Config } from '@backstage/config';
import { CatalogProcessor, CatalogProcessorEmit, LocationSpec } from '@backstage/plugin-catalog-node';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Extracts repositories out of an GitLab instance.
 * @public
 */
export declare class GitLabDiscoveryProcessor implements CatalogProcessor {
    private readonly integrations;
    private readonly logger;
    private readonly cache;
    private readonly skipReposWithoutExactFileMatch;
    private readonly skipForkedRepos;
    private readonly includeArchivedRepos;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        skipReposWithoutExactFileMatch?: boolean;
        skipForkedRepos?: boolean;
        includeArchivedRepos?: boolean;
    }): GitLabDiscoveryProcessor;
    private constructor();
    getProcessorName(): string;
    readLocation(location: LocationSpec, _optional: boolean, emit: CatalogProcessorEmit): Promise<boolean>;
    private getCacheKey;
}
export declare function parseUrl(urlString: string): {
    group?: string;
    host: string;
    branch: string;
    catalogPath: string;
};
