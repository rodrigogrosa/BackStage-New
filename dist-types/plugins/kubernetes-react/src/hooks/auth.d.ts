import { Entity } from '@backstage/catalog-model';
import { KubernetesAuthProvidersApi } from '../kubernetes-auth-provider';
import { KubernetesApi } from '../api/types';
export declare const generateAuth: (entity: Entity, kubernetesApi: KubernetesApi, kubernetesAuthProvidersApi: KubernetesAuthProvidersApi) => Promise<import("@backstage/plugin-kubernetes-common").KubernetesRequestAuth>;
