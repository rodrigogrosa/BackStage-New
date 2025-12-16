import fetch from 'node-fetch';
import { GitLabIntegrationConfig } from '@backstage/integration';
import { LoggerService } from '@backstage/backend-plugin-api';
import { GitLabGroup, GitLabProject, GitLabUser, PagedResponse } from './types';
export type CommonListOptions = {
    [key: string]: string | number | boolean | undefined;
    per_page?: number | undefined;
    page?: number | undefined;
    active?: boolean;
};
interface ListProjectOptions extends CommonListOptions {
    archived?: boolean;
    group?: string;
    membership?: boolean;
    topics?: string;
    simple?: boolean;
}
interface UserListOptions extends CommonListOptions {
    without_project_bots?: boolean | undefined;
    exclude_internal?: boolean | undefined;
}
export declare class GitLabClient {
    private readonly config;
    private readonly logger;
    constructor(options: {
        config: GitLabIntegrationConfig;
        logger: LoggerService;
    });
    /**
     * Indicates whether the client is for a SaaS or self managed GitLab instance.
     */
    isSelfManaged(): boolean;
    listProjects(options?: ListProjectOptions): Promise<PagedResponse<any>>;
    getProjectById(projectId: number, options?: CommonListOptions): Promise<GitLabProject>;
    getGroupById(groupId: number, options?: CommonListOptions): Promise<GitLabGroup>;
    getUserById(userId: number, options?: CommonListOptions): Promise<GitLabUser>;
    listGroupMembers(groupPath: string, options?: CommonListOptions): Promise<PagedResponse<GitLabUser>>;
    listUsers(options?: UserListOptions): Promise<PagedResponse<GitLabUser>>;
    listSaaSUsers(groupPath: string, options?: CommonListOptions, includeUsersWithoutSeat?: boolean): Promise<PagedResponse<GitLabUser>>;
    listGroups(options?: CommonListOptions): Promise<PagedResponse<GitLabGroup>>;
    getGroupByPath(groupPath: string, options?: CommonListOptions): Promise<GitLabGroup>;
    listDescendantGroups(groupPath: string): Promise<PagedResponse<GitLabGroup>>;
    getGroupMembers(groupPath: string, relations: string[]): Promise<PagedResponse<GitLabUser>>;
    /**
     * General existence check.
     * @see {@link https://docs.gitlab.com/api/repository_files/#get-file-from-repository | GitLab Repository Files API}
     *
     * @param projectIdentifier - The identifier of the project, either the numeric ID or the namespaced path.
     * @param branch - The branch used to search
     * @param filePath - The path to the file
     */
    hasFile(projectIdentifier: string | number, branch: string, filePath: string): Promise<boolean>;
    /**
     * Performs a request against a given paginated GitLab endpoint.
     *
     * This method may be used to perform authenticated REST calls against any
     * paginated GitLab endpoint which uses X-NEXT-PAGE headers. The return value
     * can be be used with the {@link paginated} async-generator function to yield
     * each item from the paged request.
     *
     * @see {@link paginated}
     * @param endpoint - The request endpoint, e.g. /projects.
     * @param options - Request queryString options which may also include page variables.
     */
    pagedRequest<T = any>(endpoint: string, options?: CommonListOptions): Promise<PagedResponse<T>>;
    nonPagedRequest<T = any>(endpoint: string, options?: CommonListOptions): Promise<T>;
    /**
     * Performs a fetch request with retry logic for rate limiting (429 errors)
     * @param url - The URL to fetch
     * @param options - Fetch options
     * @param retries - Maximum number of retries
     * @param initialBackoff - Initial backoff time in ms
     */
    fetchWithRetry(url: string, options: fetch.RequestInit, retries?: number, initialBackoff?: number): Promise<fetch.Response>;
}
/**
 * Advances through each page and provides each item from a paginated request.
 *
 * The async generator function yields each item from repeated calls to the
 * provided request function. The generator walks through each available page by
 * setting the page key in the options passed into the request function and
 * making repeated calls until there are no more pages.
 *
 * @see {@link pagedRequest}
 * @param request - Function which returns a PagedResponse to walk through.
 * @param options - Initial ListOptions for the request function.
 */
export declare function paginated<T = any>(request: (options: CommonListOptions) => Promise<PagedResponse<T>>, options: CommonListOptions): AsyncGenerator<Awaited<T>, void, unknown>;
export {};
