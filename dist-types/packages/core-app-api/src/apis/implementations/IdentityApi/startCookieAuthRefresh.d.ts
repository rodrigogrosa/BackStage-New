import { DiscoveryApi, ErrorApi, FetchApi } from '@backstage/core-plugin-api';
export declare function startCookieAuthRefresh({ discoveryApi, fetchApi, errorApi, }: {
    discoveryApi: DiscoveryApi;
    fetchApi: FetchApi;
    errorApi: ErrorApi;
}): () => void;
