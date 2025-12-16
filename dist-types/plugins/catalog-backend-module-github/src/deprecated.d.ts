import { Config } from '@backstage/config';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { GithubOrgEntityProvider, GithubOrgEntityProviderOptions } from './providers/GithubOrgEntityProvider';
import { LoggerService, SchedulerService, SchedulerServiceTaskRunner } from '@backstage/backend-plugin-api';
/**
 * @public
 * @deprecated Use {@link GithubOrgEntityProvider} instead.
 */
export declare class GitHubOrgEntityProvider extends GithubOrgEntityProvider {
    static fromConfig(config: Config, options: GitHubOrgEntityProviderOptions): GitHubOrgEntityProvider;
}
/**
 * @public
 * @deprecated Use {@link GithubOrgEntityProviderOptions} instead.
 */
export type GitHubOrgEntityProviderOptions = GithubOrgEntityProviderOptions;
/**
 * @public
 * @deprecated Use {@link GithubEntityProvider} instead.
 */
export declare class GitHubEntityProvider implements EntityProvider {
    private readonly delegate;
    static fromConfig(config: Config, options: {
        logger: LoggerService;
        schedule?: SchedulerServiceTaskRunner;
        scheduler?: SchedulerService;
    }): GitHubEntityProvider[];
    private constructor();
    connect(connection: EntityProviderConnection): Promise<void>;
    getProviderName(): string;
    refresh(logger: LoggerService): Promise<void>;
}
