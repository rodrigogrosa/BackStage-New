import { KubernetesObjectsProviderOptions, ObjectsByEntityRequest } from '../types/types';
import { ClusterObjects, ObjectsByEntityResponse, PodStatusFetchResponse } from '@backstage/plugin-kubernetes-common';
import { AuthenticationStrategy, ClusterDetails, CustomResourcesByEntity, FetchResponseWrapper, KubernetesCredential, KubernetesObjectsByEntity, KubernetesObjectsProvider, ObjectToFetch } from '@backstage/plugin-kubernetes-node';
import { BackstageCredentials } from '@backstage/backend-plugin-api';
/**
 *
 * @public
 */
export declare const DEFAULT_OBJECTS: ObjectToFetch[];
export declare const ALL_OBJECTS: ObjectToFetch[];
export interface KubernetesFanOutHandlerOptions extends KubernetesObjectsProviderOptions {
    authStrategy: AuthenticationStrategy;
}
export interface KubernetesRequestBody extends ObjectsByEntityRequest {
}
type responseWithMetrics = [FetchResponseWrapper, PodStatusFetchResponse[]];
export declare class KubernetesFanOutHandler implements KubernetesObjectsProvider {
    private readonly logger;
    private readonly fetcher;
    private readonly serviceLocator;
    private readonly customResources;
    private readonly objectTypesToFetch;
    private readonly authStrategy;
    constructor({ logger, fetcher, serviceLocator, customResources, objectTypesToFetch, authStrategy, }: KubernetesFanOutHandlerOptions);
    getCustomResourcesByEntity({ entity, auth, customResources }: CustomResourcesByEntity, options: {
        credentials: BackstageCredentials;
    }): Promise<ObjectsByEntityResponse>;
    getKubernetesObjectsByEntity({ entity, auth }: KubernetesObjectsByEntity, options: {
        credentials: BackstageCredentials;
    }): Promise<ObjectsByEntityResponse>;
    private fanOutRequests;
    toObjectsByEntityResponse(clusterObjects: ClusterObjects[]): ObjectsByEntityResponse;
    toClusterObjects(clusterDetails: ClusterDetails, [result, metrics]: responseWithMetrics): ClusterObjects;
    getMetricsForPods(clusterDetails: ClusterDetails, credential: KubernetesCredential, labelSelector: string, result: FetchResponseWrapper): Promise<responseWithMetrics>;
}
export {};
