import { Entity } from '@backstage/catalog-model';
import { EntityRelationAggregation } from '../types';
export declare function useGetEntities(entity: Entity, relationAggregation: EntityRelationAggregation, entityFilterKind?: string[], entityLimit?: number): {
    componentsWithCounters: {
        counter: number;
        type: string;
        kind: string;
        queryParams: string;
    }[] | undefined;
    loading: boolean;
    error?: Error;
};
