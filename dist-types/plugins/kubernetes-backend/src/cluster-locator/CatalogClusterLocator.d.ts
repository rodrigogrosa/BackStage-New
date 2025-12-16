import { AuthService, BackstageCredentials } from '@backstage/backend-plugin-api';
import { ClusterDetails, KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare class CatalogClusterLocator implements KubernetesClustersSupplier {
    private catalogService;
    private auth;
    constructor(catalogService: CatalogService, auth: AuthService);
    static fromConfig(catalogApi: CatalogService, auth: AuthService): CatalogClusterLocator;
    getClusters(options?: {
        credentials: BackstageCredentials;
    }): Promise<ClusterDetails[]>;
    private getDashboardParameters;
}
