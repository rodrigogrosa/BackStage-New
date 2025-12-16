import { Config } from '@backstage/config';
import { PermissionEvaluator, QueryPermissionRequest, AuthorizePermissionRequest, AuthorizePermissionResponse, QueryPermissionResponse } from './types/api';
import { DiscoveryApi } from './types/discovery';
/**
 * Options for {@link PermissionClient} requests.
 *
 * @public
 */
export type PermissionClientRequestOptions = {
    token?: string;
};
/**
 * An isomorphic client for requesting authorization for Backstage permissions.
 * @public
 */
export declare class PermissionClient implements PermissionEvaluator {
    private readonly enabled;
    private readonly discovery;
    private readonly enableBatchedRequests;
    constructor(options: {
        discovery: DiscoveryApi;
        config: Config;
    });
    /**
     * {@inheritdoc PermissionEvaluator.authorize}
     */
    authorize(requests: AuthorizePermissionRequest[], options?: PermissionClientRequestOptions): Promise<AuthorizePermissionResponse[]>;
    /**
     * {@inheritdoc PermissionEvaluator.authorizeConditional}
     */
    authorizeConditional(queries: QueryPermissionRequest[], options?: PermissionClientRequestOptions): Promise<QueryPermissionResponse[]>;
    private makeRequest;
    private makeBatchedRequest;
    private makeRawRequest;
    private getAuthorizationHeader;
}
