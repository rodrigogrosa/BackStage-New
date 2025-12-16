import { Entity } from '@backstage/catalog-model';
import { ClusterDetails, KubernetesClustersSupplier, KubernetesServiceLocator, ServiceLocatorRequestContext } from '@backstage/plugin-kubernetes-node';
export declare class CatalogRelationServiceLocator implements KubernetesServiceLocator {
    private readonly clusterSupplier;
    constructor(clusterSupplier: KubernetesClustersSupplier);
    getClustersByEntity(entity: Entity, requestContext: ServiceLocatorRequestContext): Promise<{
        clusters: ClusterDetails[];
    }>;
    protected doesEntityDependOnCluster(entity: Entity, cluster: ClusterDetails): boolean;
}
