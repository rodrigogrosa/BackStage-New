import { SearchQuery, SearchResultSet } from '@backstage/plugin-search-common';
/**
 * @public
 */
export declare const searchApiRef: import("@backstage/frontend-plugin-api").ApiRef<SearchApi>;
/**
 * @public
 */
export interface SearchApi {
    query(query: SearchQuery, options?: {
        signal?: AbortSignal;
    }): Promise<SearchResultSet>;
}
/**
 * @public
 *
 * Search Api Mock that can be used in tests and storybooks
 */
export declare class MockSearchApi implements SearchApi {
    mockedResults?: SearchResultSet;
    constructor(mockedResults?: SearchResultSet);
    query(_query: SearchQuery, _options?: {
        signal?: AbortSignal;
    }): Promise<SearchResultSet>;
}
