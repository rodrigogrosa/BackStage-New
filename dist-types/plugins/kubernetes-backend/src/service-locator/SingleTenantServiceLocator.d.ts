import { Entity } from '@backstage/catalog-model';
import { ClusterDetails, KubernetesClustersSupplier, KubernetesServiceLocator, ServiceLocatorRequestContext } from '@backstage/plugin-kubernetes-node';
export declare class SingleTenantServiceLocator implements KubernetesServiceLocator {
    private readonly clusterSupplier;
    constructor(clusterSupplier: KubernetesClustersSupplier);
    getClustersByEntity(_entity: Entity, requestContext: ServiceLocatorRequestContext): Promise<{
        clusters: ClusterDetails[];
    }>;
}
