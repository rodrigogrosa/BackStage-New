import { Entity } from '@backstage/catalog-model';
import { GithubCredentialType } from '@backstage/integration';
import { graphql } from '@octokit/graphql';
import { TeamTransformer, TransformerContext, UserTransformer } from './defaultTransformers';
import { DeferredEntity } from '@backstage/plugin-catalog-node';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Configuration for GitHub GraphQL API page sizes.
 *
 * @public
 */
export type GithubPageSizes = {
    /**
     * Number of teams to fetch per page when querying organization teams.
     * Default: 25
     */
    teams: number;
    /**
     * Number of team members to fetch per page when querying team members.
     * Default: 50
     */
    teamMembers: number;
    /**
     * Number of organization members to fetch per page when querying org members.
     * Default: 50
     */
    organizationMembers: number;
    /**
     * Number of repositories to fetch per page when querying repositories.
     * Default: 25
     */
    repositories: number;
};
/**
 * Default page sizes for GitHub GraphQL API queries.
 * These values are reduced to prevent RESOURCE_LIMITS_EXCEEDED errors with large organizations.
 *
 * @public
 */
export declare const DEFAULT_PAGE_SIZES: GithubPageSizes;
export type QueryResponse = {
    organization?: OrganizationResponse;
    repositoryOwner?: RepositoryOwnerResponse;
    user?: UserResponse;
};
type RepositoryOwnerResponse = {
    repositories?: Connection<RepositoryResponse>;
    repository?: RepositoryResponse;
};
export type OrganizationResponse = {
    membersWithRole?: Connection<GithubUser>;
    team?: GithubTeamResponse;
    teams?: Connection<GithubTeamResponse>;
    repositories?: Connection<RepositoryResponse>;
};
export type UserResponse = {
    organizations?: Connection<GithubOrg>;
};
export type PageInfo = {
    hasNextPage: boolean;
    endCursor?: string;
};
export type GithubOrg = {
    login: string;
};
/**
 * Github User
 *
 * @public
 */
export type GithubUser = {
    login: string;
    bio?: string;
    avatarUrl?: string;
    email?: string;
    name?: string;
    organizationVerifiedDomainEmails?: string[];
    suspendedAt?: string;
};
/**
 * Github Team
 *
 * @public
 */
export type GithubTeam = {
    slug: string;
    combinedSlug: string;
    name?: string;
    description?: string;
    avatarUrl?: string;
    editTeamUrl?: string;
    parentTeam?: GithubTeam;
    members: GithubUser[];
};
export type GithubTeamResponse = Omit<GithubTeam, 'members'> & {
    members: Connection<GithubUser>;
};
export type RepositoryResponse = {
    name: string;
    url: string;
    isArchived: boolean;
    isFork: boolean;
    repositoryTopics: RepositoryTopics;
    defaultBranchRef: {
        name: string;
    } | null;
    catalogInfoFile: {
        __typename: string;
        id: string;
        text: string;
    } | null;
    visibility: string;
};
type RepositoryTopics = {
    nodes: TopicNodes[];
};
type TopicNodes = {
    topic: {
        name: string;
    };
};
export type Connection<T> = {
    pageInfo: PageInfo;
    nodes: T[];
};
/**
 * Gets all the users out of a Github organization.
 *
 * Note that the users will not have their memberships filled in.
 *
 * @param client - An octokit graphql client
 * @param org - The slug of the org to read
 * @param tokenType - The type of GitHub credential
 * @param userTransformer - Optional transformer for user entities
 * @param pageSizes - Optional page sizes configuration
 * @param excludeSuspendedUsers - Optional flag to exclude suspended users (only for GitHub Enterprise instances)
 */
export declare function getOrganizationUsers(client: typeof graphql, org: string, tokenType: GithubCredentialType, userTransformer?: UserTransformer, pageSizes?: GithubPageSizes, excludeSuspendedUsers?: boolean): Promise<{
    users: Entity[];
}>;
/**
 * Gets all the teams out of a Github organization.
 *
 * Note that the teams will not have any relations apart from parent filled in.
 *
 * @param client - An octokit graphql client
 * @param org - The slug of the org to read
 * @param teamTransformer - Optional transformer for team entities
 * @param pageSizes - Optional page sizes configuration
 */
export declare function getOrganizationTeams(client: typeof graphql, org: string, teamTransformer?: TeamTransformer, pageSizes?: GithubPageSizes): Promise<{
    teams: Entity[];
}>;
export declare function getOrganizationTeamsFromUsers(client: typeof graphql, org: string, userLogins: string[], teamTransformer?: TeamTransformer, pageSizes?: GithubPageSizes): Promise<{
    teams: Entity[];
}>;
export declare function getOrganizationTeamsForUser(client: typeof graphql, org: string, userLogin: string, teamTransformer: TeamTransformer, pageSizes?: GithubPageSizes): Promise<{
    teams: Entity[];
}>;
export declare function getOrganizationsFromUser(client: typeof graphql, user: string): Promise<{
    orgs: string[];
}>;
export declare function getOrganizationTeam(client: typeof graphql, org: string, teamSlug: string, teamTransformer?: TeamTransformer, pageSizes?: GithubPageSizes): Promise<{
    team: Entity;
}>;
export declare function getOrganizationRepositories(client: typeof graphql, org: string, catalogPath: string, pageSizes?: GithubPageSizes): Promise<{
    repositories: RepositoryResponse[];
}>;
export declare function getOrganizationRepository(client: typeof graphql, org: string, repoName: string, catalogPath: string): Promise<RepositoryResponse | null>;
/**
 * Gets all the users out of a Github organization team.
 *
 * Note that the users will not have their memberships filled in.
 *
 * @param client - An octokit graphql client
 * @param org - The slug of the org to read
 * @param teamSlug - The slug of the team to read
 * @param pageSizes - Optional page sizes configuration
 */
export declare function getTeamMembers(client: typeof graphql, org: string, teamSlug: string, pageSizes?: GithubPageSizes): Promise<{
    members: GithubUser[];
}>;
/**
 * Assists in repeatedly executing a query with a paged response.
 *
 * Requires that the query accepts a $cursor variable.
 *
 * @param params - Object containing all parameters
 * @param params.client - The octokit client
 * @param params.query - The query to execute
 * @param params.org - The slug of the org to read
 * @param params.connection - A function that, given the response, picks out the actual
 *                   Connection object that's being iterated
 * @param params.transformer - A function that, given one of the nodes in the Connection,
 *               returns the model mapped form of it
 * @param params.variables - The variable values that the query needs, minus the cursor
 * @param params.filter - An optional filter function to filter the nodes before transforming them
 */
export declare function queryWithPaging<GraphqlType, OutputType, Variables extends {}, Response = QueryResponse>(params: {
    client: typeof graphql;
    query: string;
    org: string;
    connection: (response: Response) => Connection<GraphqlType> | undefined;
    transformer: (item: GraphqlType, ctx: TransformerContext) => Promise<OutputType | undefined>;
    variables: Variables;
    filter?: (item: GraphqlType) => boolean;
}): Promise<OutputType[]>;
export type DeferredEntitiesBuilder = (org: string, entities: Entity[]) => {
    added: DeferredEntity[];
    removed: DeferredEntity[];
};
export declare const createAddEntitiesOperation: (id: string, host: string) => (org: string, entities: Entity[]) => {
    removed: never[];
    added: {
        locationKey: string;
        entity: Entity;
    }[];
};
export declare const createRemoveEntitiesOperation: (id: string, host: string) => (org: string, entities: Entity[]) => {
    added: never[];
    removed: {
        locationKey: string;
        entity: Entity;
    }[];
};
export declare const createReplaceEntitiesOperation: (id: string, host: string) => (org: string, entities: Entity[]) => {
    removed: {
        locationKey: string;
        entity: Entity;
    }[];
    added: {
        locationKey: string;
        entity: Entity;
    }[];
};
/**
 * Creates a GraphQL Client with Throttling
 */
export declare const createGraphqlClient: (args: {
    headers: {
        [name: string]: string;
    } | undefined;
    baseUrl: string;
    logger: LoggerService;
}) => typeof graphql;
export {};
