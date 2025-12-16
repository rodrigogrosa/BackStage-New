import { EntityUserFilter } from '../../filters';
export declare function useOwnedEntitiesCount(): {
    count: number | undefined;
    loading: boolean;
    filter: EntityUserFilter;
    ownershipEntityRefs: string[] | undefined;
};
