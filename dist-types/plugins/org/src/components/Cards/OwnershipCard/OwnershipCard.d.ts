import { InfoCardVariants } from '@backstage/core-components';
import { EntityRelationAggregation } from '../types';
/** @public */
export type OwnershipCardClassKey = 'card' | 'cardContent' | 'list' | 'listItemText' | 'listItemSecondaryAction' | 'grid';
/** @public */
export declare const OwnershipCard: (props: {
    variant?: InfoCardVariants;
    entityFilterKind?: string[];
    hideRelationsToggle?: boolean;
    /** @deprecated Please use relationAggregation instead */
    relationsType?: EntityRelationAggregation;
    relationAggregation?: EntityRelationAggregation;
    entityLimit?: number;
    maxScrollHeight?: string;
}) => import("react/jsx-runtime").JSX.Element;
