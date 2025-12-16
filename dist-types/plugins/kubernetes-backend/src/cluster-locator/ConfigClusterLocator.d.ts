import { Config } from '@backstage/config';
import { ClusterDetails, KubernetesClustersSupplier, AuthenticationStrategy } from '@backstage/plugin-kubernetes-node';
export declare class ConfigClusterLocator implements KubernetesClustersSupplier {
    private readonly clusterDetails;
    constructor(clusterDetails: ClusterDetails[]);
    static fromConfig(config: Config, authStrategy: AuthenticationStrategy): ConfigClusterLocator;
    private static parseAuthMetadata;
    getClusters(): Promise<ClusterDetails[]>;
}
