import { RequestHandler } from 'http-proxy-middleware';
import { AuthenticationStrategy, KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
import { DiscoveryService, HttpAuthService, LoggerService, PermissionsService } from '@backstage/backend-plugin-api';
export declare const APPLICATION_JSON: string;
/**
 * The header that is used to specify the cluster name.
 *
 * @public
 */
export declare const HEADER_KUBERNETES_CLUSTER: string;
/**
 * The header that is used to specify the Authentication Authorities token.
 * e.x if using the google auth provider as your authentication authority then this field would be the google provided bearer token.
 * @public
 */
export declare const HEADER_KUBERNETES_AUTH: string;
/**
 * The options object expected to be passed as a parameter to KubernetesProxy.createRequestHandler().
 *
 * @public
 */
export type KubernetesProxyCreateRequestHandlerOptions = {
    permissionApi: PermissionsService;
};
/**
 * Options accepted as a parameter by the KubernetesProxy
 *
 * @public
 */
export type KubernetesProxyOptions = {
    logger: LoggerService;
    clusterSupplier: KubernetesClustersSupplier;
    authStrategy: AuthenticationStrategy;
    discovery: DiscoveryService;
    httpAuth: HttpAuthService;
};
/**
 * A proxy that routes requests to the Kubernetes API.
 *
 * @public
 */
export declare class KubernetesProxy {
    private readonly middlewareForClusterName;
    private readonly logger;
    private readonly clusterSupplier;
    private readonly authStrategy;
    private readonly httpAuth;
    constructor(options: KubernetesProxyOptions);
    createRequestHandler(options: KubernetesProxyCreateRequestHandlerOptions): RequestHandler;
    private getMiddleware;
    private getClusterForRequest;
    private static authHeadersToKubernetesRequestAuth;
    private static headerToDictionary;
    private static combineHeaders;
}
