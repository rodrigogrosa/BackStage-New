import { ReactNode } from 'react';
import { Pod } from 'kubernetes-models/v1/Pod';
import type { V1Pod } from '@kubernetes/client-node';
/**
 *
 *
 * @public
 */
export declare const READY_COLUMNS: PodColumns;
/**
 *
 *
 * @public
 */
export declare const RESOURCE_COLUMNS: PodColumns;
/**
 *
 *
 * @public
 */
export type PodColumns = 'READY' | 'RESOURCE';
/**
 *
 *
 * @public
 */
export type PodsTablesProps = {
    pods: Pod | V1Pod[];
    extraColumns?: PodColumns[];
    children?: ReactNode;
};
/**
 *
 *
 * @public
 */
export declare const PodsTable: ({ pods, extraColumns }: PodsTablesProps) => import("react/jsx-runtime").JSX.Element;
