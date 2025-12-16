import { Config } from '@backstage/config';
import { GithubCredentialsProvider, ScmIntegrationRegistry } from '@backstage/integration';
import { CatalogProcessor, CatalogProcessorEmit, LocationSpec } from '@backstage/plugin-catalog-node';
import { GithubMultiOrgConfig, TeamTransformer, UserTransformer } from '../lib';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Extracts teams and users out of a multiple GitHub orgs namespaced per org.
 *
 * Be aware that this processor may not be compatible with future org structures in the catalog.
 *
 * @public
 */
export declare class GithubMultiOrgReaderProcessor implements CatalogProcessor {
    private options;
    private readonly integrations;
    private readonly orgs;
    private readonly logger;
    private readonly githubCredentialsProvider;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        githubCredentialsProvider?: GithubCredentialsProvider;
        userTransformer?: UserTransformer;
        teamTransformer?: TeamTransformer;
    }): GithubMultiOrgReaderProcessor;
    constructor(options: {
        integrations: ScmIntegrationRegistry;
        logger: LoggerService;
        orgs: GithubMultiOrgConfig;
        githubCredentialsProvider?: GithubCredentialsProvider;
        userTransformer?: UserTransformer;
        teamTransformer?: TeamTransformer;
    });
    getProcessorName(): string;
    readLocation(location: LocationSpec, _optional: boolean, emit: CatalogProcessorEmit): Promise<boolean>;
    private getAllOrgs;
}
