import { Entity, UserEntity } from '@backstage/catalog-model';
import { graphql } from '@octokit/graphql';
import { GithubTeam, GithubUser } from './github';
/**
 * Context passed to Transformers
 *
 * @public
 */
export interface TransformerContext {
    client: typeof graphql;
    query: string;
    org: string;
}
/**
 * Transformer for GitHub users to an Entity
 *
 * @public
 */
export type UserTransformer = (item: GithubUser, ctx: TransformerContext) => Promise<Entity | undefined>;
/**
 * Transformer for GitHub Team to an Entity
 *
 * @public
 */
export type TeamTransformer = (item: GithubTeam, ctx: TransformerContext) => Promise<Entity | undefined>;
/**
 * Default transformer for GitHub users to UserEntity
 *
 * @public
 */
export declare const defaultUserTransformer: (item: GithubUser, _ctx: TransformerContext) => Promise<UserEntity | undefined>;
/**
 * Default transformer for GitHub Team to GroupEntity
 *
 * @public
 */
export declare const defaultOrganizationTeamTransformer: TeamTransformer;
