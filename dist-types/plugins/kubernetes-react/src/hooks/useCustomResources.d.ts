import { Entity } from '@backstage/catalog-model';
import { CustomResourceMatcher } from '@backstage/plugin-kubernetes-common';
import { KubernetesObjects } from './useKubernetesObjects';
/**
 * Retrieves the provided custom resources related to the provided entity, refreshes at an interval.
 *
 * @public
 */
export declare const useCustomResources: (entity: Entity, customResourceMatchers: CustomResourceMatcher[], intervalMs?: number) => KubernetesObjects;
