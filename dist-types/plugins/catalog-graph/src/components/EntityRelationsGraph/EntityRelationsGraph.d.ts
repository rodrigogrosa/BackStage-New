import { CompoundEntityRef, Entity } from '@backstage/catalog-model';
import { DependencyGraphTypes } from '@backstage/core-components';
import { MouseEvent } from 'react';
import { RelationPairs } from '../../lib/types';
import { Direction, EntityEdge, EntityNode } from '../../lib/types';
/** @public */
export type EntityRelationsGraphClassKey = 'progress' | 'container' | 'graph';
/**
 * @public
 */
export type EntityRelationsGraphProps = {
    rootEntityNames: CompoundEntityRef | CompoundEntityRef[];
    maxDepth?: number;
    unidirectional?: boolean;
    mergeRelations?: boolean;
    kinds?: string[];
    relations?: string[];
    entityFilter?: (entity: Entity) => boolean;
    direction?: Direction;
    onNodeClick?: (value: EntityNode, event: MouseEvent<unknown>) => void;
    relationPairs?: RelationPairs;
    className?: string;
    zoom?: 'enabled' | 'disabled' | 'enable-on-click';
    renderNode?: DependencyGraphTypes.RenderNodeFunction<EntityNode>;
    renderLabel?: DependencyGraphTypes.RenderLabelFunction<EntityEdge>;
    renderEdge?: DependencyGraphTypes.RenderEdgeFunction<EntityEdge>;
    curve?: 'curveStepBefore' | 'curveMonotoneX';
    showArrowHeads?: boolean;
    allowFullscreen?: boolean;
};
/**
 * Core building block for custom entity relations diagrams.
 *
 * @public
 */
export declare const EntityRelationsGraph: (props: EntityRelationsGraphProps) => import("react/jsx-runtime").JSX.Element;
