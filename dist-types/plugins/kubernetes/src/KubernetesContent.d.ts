import { ReactNode } from 'react';
import { Entity } from '@backstage/catalog-model';
type KubernetesContentProps = {
    entity: Entity;
    refreshIntervalMs?: number;
    children?: ReactNode;
};
export declare const KubernetesContent: ({ entity, refreshIntervalMs, }: KubernetesContentProps) => import("react/jsx-runtime").JSX.Element;
export {};
