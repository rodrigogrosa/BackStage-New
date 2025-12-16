import { RelationPairs } from '../lib/types';
export interface UseRelationsOptions {
    relations?: string[];
    relationPairs?: RelationPairs;
}
export interface UseRelationsResult {
    relations: string[];
    relationPairs: RelationPairs;
    defaultRelations: string[];
    relationsToInclude: string[];
    includeRelation: (type: string) => boolean;
}
/**
 * Given an optional list of specific relations and/or relation pairs,
 * this hook returns the relations, relation pairs and default relations (to
 * show/select), falling back to the configured setting.
 * It also returns a function `includeRelation` to filter whether a relation
 * should be included or not.
 */
export declare function useRelations(opts?: UseRelationsOptions): UseRelationsResult;
