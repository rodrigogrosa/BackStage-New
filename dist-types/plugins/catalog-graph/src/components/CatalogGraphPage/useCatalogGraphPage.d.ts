import { CompoundEntityRef } from '@backstage/catalog-model';
import { Dispatch, DispatchWithoutAction } from 'react';
import { Direction } from '../../lib/types';
export type CatalogGraphPageValue = {
    rootEntityNames: CompoundEntityRef[];
    setRootEntityNames: (value: CompoundEntityRef[]) => void;
    maxDepth: number;
    setMaxDepth: Dispatch<React.SetStateAction<number>>;
    selectedRelations: string[] | undefined;
    setSelectedRelations: Dispatch<React.SetStateAction<string[] | undefined>>;
    selectedKinds: string[] | undefined;
    setSelectedKinds: Dispatch<React.SetStateAction<string[] | undefined>>;
    unidirectional: boolean;
    setUnidirectional: Dispatch<React.SetStateAction<boolean>>;
    mergeRelations: boolean;
    setMergeRelations: Dispatch<React.SetStateAction<boolean>>;
    direction: Direction;
    setDirection: Dispatch<React.SetStateAction<Direction>>;
    curve: 'curveStepBefore' | 'curveMonotoneX';
    setCurve: Dispatch<React.SetStateAction<'curveStepBefore' | 'curveMonotoneX'>>;
    showFilters: boolean;
    toggleShowFilters: DispatchWithoutAction;
};
export declare function useCatalogGraphPage({ initialState, }: {
    initialState?: {
        selectedRelations?: string[] | undefined;
        selectedKinds?: string[] | undefined;
        rootEntityRefs?: string[];
        maxDepth?: number;
        unidirectional?: boolean;
        mergeRelations?: boolean;
        direction?: Direction;
        showFilters?: boolean;
        curve?: 'curveStepBefore' | 'curveMonotoneX';
    };
}): CatalogGraphPageValue;
