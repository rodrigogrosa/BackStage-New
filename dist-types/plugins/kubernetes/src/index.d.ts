/**
 * A Backstage plugin that integrates towards Kubernetes
 *
 * @packageDocumentation
 */
export { kubernetesPlugin, kubernetesPlugin as plugin, EntityKubernetesContent, } from './plugin';
export type { EntityKubernetesContentProps } from './plugin';
export { Router, isKubernetesAvailable } from './Router';
export * from '@backstage/plugin-kubernetes-react';
