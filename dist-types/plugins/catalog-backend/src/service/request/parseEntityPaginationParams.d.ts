import { EntityPagination } from '../../catalog/types';
/**
 * Parses the pagination related parameters out of a query, e.g.
 * /entities?offset=100&limit=10
 */
export declare function parseEntityPaginationParams({ limit, offset, after, }: {
    offset?: number;
    limit?: number;
    after?: string;
}): EntityPagination | undefined;
