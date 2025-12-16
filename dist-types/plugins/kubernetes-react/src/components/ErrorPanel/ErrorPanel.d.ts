import { ReactNode } from 'react';
import { ClusterObjects } from '@backstage/plugin-kubernetes-common';
/**
 *
 *
 * @public
 */
export type ErrorPanelProps = {
    entityName: string;
    errorMessage?: string;
    clustersWithErrors?: ClusterObjects[];
    children?: ReactNode;
};
/**
 *
 *
 * @public
 */
export declare const ErrorPanel: ({ entityName, errorMessage, clustersWithErrors, }: ErrorPanelProps) => import("react/jsx-runtime").JSX.Element;
