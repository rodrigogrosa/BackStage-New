import { AuthMetadata, AuthenticationStrategy, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
/**
 *
 * @public
 */
export declare class AnonymousStrategy implements AuthenticationStrategy {
    getCredential(): Promise<KubernetesCredential>;
    validateCluster(): Error[];
    presentAuthMetadata(_authMetadata: AuthMetadata): AuthMetadata;
}
