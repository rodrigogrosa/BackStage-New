import { DiscoveryApi, FetchApi } from '@backstage/core-plugin-api';
import { SearchApi } from '@backstage/plugin-search-react';
import { SearchQuery, SearchResultSet } from '@backstage/plugin-search-common';
export declare class SearchClient implements SearchApi {
    private readonly discoveryApi;
    private readonly fetchApi;
    constructor(options: {
        discoveryApi: DiscoveryApi;
        fetchApi: FetchApi;
    });
    query(query: SearchQuery, options?: {
        signal?: AbortSignal;
    }): Promise<SearchResultSet>;
}
