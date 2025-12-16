import { MouseEvent } from 'react';
import { RelationPairs } from '../../lib/types';
import { EntityEdge, EntityNode } from '../../lib/types';
import { Entity } from '@backstage/catalog-model';
/**
 * Generate nodes and edges to render the entity graph.
 */
export declare function useEntityRelationNodesAndEdges({ rootEntityRefs, maxDepth, unidirectional, mergeRelations, kinds, relations, entityFilter, onNodeClick, relationPairs: incomingRelationPairs, }: {
    rootEntityRefs: string[];
    maxDepth?: number;
    unidirectional?: boolean;
    mergeRelations?: boolean;
    kinds?: string[];
    relations?: string[];
    entityFilter?: (entity: Entity) => boolean;
    onNodeClick?: (value: EntityNode, event: MouseEvent<unknown>) => void;
    relationPairs?: RelationPairs;
}): {
    loading: boolean;
    nodes?: EntityNode[];
    edges?: EntityEdge[];
    error?: Error;
};
