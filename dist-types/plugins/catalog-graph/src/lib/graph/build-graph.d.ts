import { Entity } from '@backstage/catalog-model';
import type { EntityEdge, RelationPairs } from '../types';
export interface BuildGraphOptions {
    rootEntityRefs: readonly string[];
    entities: {
        [ref: string]: Entity;
    };
    includeRelation: (type: string) => boolean;
    kinds: readonly string[] | undefined;
    mergeRelations: boolean;
    relationPairs: RelationPairs;
    unidirectional: boolean;
}
export declare function buildGraph({ rootEntityRefs, entities, includeRelation, kinds, mergeRelations, relationPairs, unidirectional, }: BuildGraphOptions): EntityEdge[];
