import { Config } from '@backstage/config';
import * as container from '@google-cloud/container';
import { Duration } from 'luxon';
import { ClusterDetails, KubernetesClustersSupplier } from '@backstage/plugin-kubernetes-node';
interface MatchResourceLabelEntry {
    key: string;
    value: string;
}
type GkeClusterLocatorOptions = {
    projectId: string;
    authProvider: string;
    region?: string;
    skipTLSVerify?: boolean;
    skipMetricsLookup?: boolean;
    exposeDashboard?: boolean;
    matchingResourceLabels?: MatchResourceLabelEntry[];
};
export declare class GkeClusterLocator implements KubernetesClustersSupplier {
    private readonly options;
    private readonly client;
    private clusterDetails;
    private hasClusterDetails;
    constructor(options: GkeClusterLocatorOptions, client: container.v1.ClusterManagerClient, clusterDetails?: ClusterDetails[] | undefined, hasClusterDetails?: boolean);
    static fromConfigWithClient(config: Config, client: container.v1.ClusterManagerClient, refreshInterval?: Duration): GkeClusterLocator;
    static fromConfig(config: Config, refreshInterval?: Duration | undefined): GkeClusterLocator;
    getClusters(): Promise<ClusterDetails[]>;
    refreshClusters(): Promise<void>;
}
export {};
