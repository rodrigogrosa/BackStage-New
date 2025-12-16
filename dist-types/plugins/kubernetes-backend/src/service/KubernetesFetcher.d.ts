import { FetchResponseWrapper, KubernetesFetcher, ObjectFetchParams } from '@backstage/plugin-kubernetes-node';
import { ClusterDetails, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
import { LoggerService } from '@backstage/backend-plugin-api';
export interface KubernetesClientBasedFetcherOptions {
    logger: LoggerService;
}
export declare class KubernetesClientBasedFetcher implements KubernetesFetcher {
    private readonly logger;
    constructor({ logger }: KubernetesClientBasedFetcherOptions);
    fetchObjectsForService(params: ObjectFetchParams): Promise<FetchResponseWrapper>;
    fetchPodMetricsByNamespaces(clusterDetails: ClusterDetails, credential: KubernetesCredential, namespaces: Set<string>, labelSelector?: string): Promise<FetchResponseWrapper>;
    private handleUnsuccessfulResponse;
    private fetchResource;
    private isServiceAccountAuthentication;
    private isCredentialMissing;
    private fetchArgs;
    private fetchArgsInCluster;
    private transformResources;
}
