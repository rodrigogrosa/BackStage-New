import { GraphTransformer } from './types';
/**
 * Reduce edges as the dependency graph anyway ignores duplicated edges
 * regarding from / to
 * Additionally, this will improve rendering speed for the dependency graph
 */
export declare const reduceEdges: GraphTransformer;
