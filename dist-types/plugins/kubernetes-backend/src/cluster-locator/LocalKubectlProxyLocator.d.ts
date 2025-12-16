import { ClusterDetails, KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
export declare class LocalKubectlProxyClusterLocator implements KubernetesClustersSupplier {
    private readonly clusterDetails;
    private lookupPromise;
    constructor();
    getClusters(): Promise<ClusterDetails[]>;
}
