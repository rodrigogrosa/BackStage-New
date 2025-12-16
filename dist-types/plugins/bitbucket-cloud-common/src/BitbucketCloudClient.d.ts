import { BitbucketCloudIntegrationConfig } from '@backstage/integration';
import { Models } from './models';
import { WithPagination } from './pagination';
import { FilterAndSortOptions, PartialResponseOptions } from './types';
/** @public */
export declare class BitbucketCloudClient {
    private readonly config;
    static fromConfig(config: BitbucketCloudIntegrationConfig): BitbucketCloudClient;
    private constructor();
    searchCode(workspace: string, query: string, options?: FilterAndSortOptions & PartialResponseOptions, pagelen?: number): WithPagination<Models.SearchResultPage, Models.SearchCodeSearchResult>;
    listRepositoriesByWorkspace(workspace: string, options?: FilterAndSortOptions & PartialResponseOptions): WithPagination<Models.PaginatedRepositories, Models.Repository>;
    listProjectsByWorkspace(workspace: string, options?: FilterAndSortOptions & PartialResponseOptions): WithPagination<Models.PaginatedProjects, Models.Project>;
    listWorkspaces(options?: FilterAndSortOptions & PartialResponseOptions): WithPagination<Models.PaginatedWorkspaces, Models.Workspace>;
    listBranchesByRepository(repository: string, workspace: string, options?: FilterAndSortOptions & PartialResponseOptions): WithPagination<Models.PaginatedBranches, Models.Branch>;
    private createUrl;
    private getTypeMapped;
    private get;
    private request;
    private getAuthHeaders;
}
