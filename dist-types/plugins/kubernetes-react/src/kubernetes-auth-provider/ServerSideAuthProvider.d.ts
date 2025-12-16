import { KubernetesAuthProvider } from './types';
import { KubernetesRequestBody } from '@backstage/plugin-kubernetes-common';
/**
 * No-op KubernetesAuthProvider, authorization will be handled in the kubernetes-backend plugin
 *
 * @public
 */
export declare class ServerSideKubernetesAuthProvider implements KubernetesAuthProvider {
    decorateRequestBodyForAuth(requestBody: KubernetesRequestBody): Promise<KubernetesRequestBody>;
    getCredentials(): Promise<{}>;
}
