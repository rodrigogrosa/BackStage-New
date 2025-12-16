import { EntityEdge, EntityNode } from '../types';
/**
 * Contextual information for a graph transformation.
 *
 * @public
 */
export interface TransformationContext {
    /**
     * The distance from an entity node to a root entity
     *
     * NOTE: This is empty until the 'set-distances' transformation is applied
     */
    nodeDistances: Map<string, number>;
    edges: EntityEdge[];
    nodes: EntityNode[];
    rootEntityRefs: string[];
    unidirectional: boolean;
    maxDepth: number;
}
/**
 * A function that transforms a graph. The function modifies `nodes` and `edges`
 * in place.
 *
 * @public
 */
export type GraphTransformer = (context: TransformationContext) => void;
