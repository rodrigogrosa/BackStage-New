import { ReactNode } from 'react';
import { ClusterObjects } from '@backstage/plugin-kubernetes-common';
/**
 * Props for Cluster
 *
 * @public
 */
export type ClusterProps = {
    clusterObjects: ClusterObjects;
    podsWithErrors: Set<string>;
    children?: ReactNode;
};
/**
 * Component for rendering Kubernetes resources in a cluster
 *
 * @public
 */
export declare const Cluster: ({ clusterObjects, podsWithErrors }: ClusterProps) => import("react/jsx-runtime").JSX.Element;
