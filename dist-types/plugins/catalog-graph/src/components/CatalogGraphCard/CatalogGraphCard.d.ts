import { InfoCardVariants } from '@backstage/core-components';
import { ReactNode } from 'react';
import { EntityRelationsGraphProps } from '../EntityRelationsGraph';
/** @public */
export type CatalogGraphCardClassKey = 'card' | 'graph';
export declare const CatalogGraphCard: (props: Partial<EntityRelationsGraphProps> & {
    variant?: InfoCardVariants;
    height?: number;
    title?: string;
    action?: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
