import { KubernetesRequestAuth } from '@backstage/plugin-kubernetes-common';
import { AuthMetadata, AuthenticationStrategy, ClusterDetails, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
/**
 *
 * @public
 */
export type DispatchStrategyOptions = {
    authStrategyMap: {
        [key: string]: AuthenticationStrategy;
    };
};
/**
 * used to direct a KubernetesAuthProvider to its corresponding AuthenticationStrategy
 * @public
 */
export declare class DispatchStrategy implements AuthenticationStrategy {
    private readonly strategyMap;
    constructor(options: DispatchStrategyOptions);
    getCredential(clusterDetails: ClusterDetails, auth: KubernetesRequestAuth): Promise<KubernetesCredential>;
    validateCluster(authMetadata: AuthMetadata): Error[];
    presentAuthMetadata(_authMetadata: AuthMetadata): AuthMetadata;
}
