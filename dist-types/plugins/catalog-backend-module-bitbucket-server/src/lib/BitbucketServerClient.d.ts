import { BitbucketServerIntegrationConfig } from '@backstage/integration';
import { BitbucketServerDefaultBranch, BitbucketServerRepository } from './index';
import { BitbucketServerProject } from './types';
/**
 * A client for interacting with a Bitbucket Server instance
 *
 * @public
 */
export declare class BitbucketServerClient {
    private readonly config;
    static fromConfig(options: {
        config: BitbucketServerIntegrationConfig;
    }): BitbucketServerClient;
    constructor(options: {
        config: BitbucketServerIntegrationConfig;
    });
    listProjects(options: {
        listOptions?: BitbucketServerListOptions;
    }): Promise<BitbucketServerPagedResponse<BitbucketServerProject>>;
    listRepositories(options: {
        projectKey: string;
        listOptions?: BitbucketServerListOptions;
    }): Promise<BitbucketServerPagedResponse<BitbucketServerRepository>>;
    getFile(options: {
        projectKey: string;
        repo: string;
        path: string;
    }): Promise<Response>;
    getRepository(options: {
        projectKey: string;
        repo: string;
    }): Promise<BitbucketServerRepository>;
    getDefaultBranch(options: {
        projectKey: string;
        repo: string;
    }): Promise<BitbucketServerDefaultBranch>;
    resolvePath(options: {
        projectKey: string;
        repo: string;
        path: string;
    }): {
        path: string;
    };
    private pagedRequest;
    private getTypeMapped;
    private get;
    private request;
}
/**
 * @public
 */
export type BitbucketServerListOptions = {
    [key: string]: number | undefined;
    limit?: number | undefined;
    start?: number | undefined;
};
/**
 * @public
 */
export type BitbucketServerPagedResponse<T> = {
    size: number;
    limit: number;
    start: number;
    isLastPage: boolean;
    values: T[];
    nextPageStart: number;
};
export declare function paginated(request: (options: BitbucketServerListOptions) => Promise<BitbucketServerPagedResponse<any>>, options?: BitbucketServerListOptions): AsyncGenerator<any, void, unknown>;
