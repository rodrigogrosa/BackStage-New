import { Entity } from '@backstage/catalog-model';
import { EntityRelationAggregation } from '../types';
/** @public */
export type ComponentsGridClassKey = 'card' | 'bold' | 'smallFont' | 'entityTypeBox';
export declare const ComponentsGrid: ({ className, entity, relationsType, relationAggregation, entityFilterKind, entityLimit, }: {
    className?: string;
    entity: Entity;
    /** @deprecated Please use relationAggregation instead */
    relationsType?: EntityRelationAggregation;
    relationAggregation?: EntityRelationAggregation;
    entityFilterKind?: string[];
    entityLimit?: number;
}) => import("react/jsx-runtime").JSX.Element;
