import { Entity } from '@backstage/catalog-model';
import { ObjectsByEntityResponse } from '@backstage/plugin-kubernetes-common';
/**
 *
 * @public
 */
export interface KubernetesObjects {
    kubernetesObjects?: ObjectsByEntityResponse;
    loading: boolean;
    error?: string;
}
/**
 *
 * @public
 */
export declare const useKubernetesObjects: (entity: Entity, intervalMs?: number) => KubernetesObjects;
