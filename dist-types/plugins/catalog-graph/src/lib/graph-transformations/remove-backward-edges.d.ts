import { GraphTransformer } from './types';
/**
 * Remove edges going backwards, if unidirectional and we haven't already
 * merged the relations
 */
export declare const removeBackwardEdges: GraphTransformer;
