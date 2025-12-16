import { KubernetesRequestAuth } from '@backstage/plugin-kubernetes-common';
import { AuthMetadata, AuthenticationStrategy, ClusterDetails, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
/**
 *
 * @public
 */
export declare class OidcStrategy implements AuthenticationStrategy {
    getCredential(clusterDetails: ClusterDetails, authConfig: KubernetesRequestAuth): Promise<KubernetesCredential>;
    validateCluster(authMetadata: AuthMetadata): Error[];
    presentAuthMetadata(_authMetadata: AuthMetadata): AuthMetadata;
}
