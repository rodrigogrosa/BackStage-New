import { Entity } from '@backstage/catalog-model';
import { PropsWithChildren } from 'react';
import { EntityErrorFilter, EntityKindFilter, EntityLifecycleFilter, EntityNamespaceFilter, EntityOrderFilter, EntityOrphanFilter, EntityOwnerFilter, EntityTagFilter, EntityTextFilter, EntityTypeFilter, EntityUserFilter, UserListFilter } from '../filters';
import { EntityListPagination } from '../types';
/** @public */
export type DefaultEntityFilters = {
    kind?: EntityKindFilter;
    type?: EntityTypeFilter;
    user?: UserListFilter | EntityUserFilter;
    owners?: EntityOwnerFilter;
    lifecycles?: EntityLifecycleFilter;
    tags?: EntityTagFilter;
    text?: EntityTextFilter;
    orphan?: EntityOrphanFilter;
    error?: EntityErrorFilter;
    namespace?: EntityNamespaceFilter;
    order?: EntityOrderFilter;
};
/** @public */
export type PaginationMode = 'cursor' | 'offset' | 'none';
/** @public */
export type EntityListContextProps<EntityFilters extends DefaultEntityFilters = DefaultEntityFilters> = {
    /**
     * The currently registered filters, adhering to the shape of DefaultEntityFilters or an extension
     * of that default (to add custom filter types).
     */
    filters: EntityFilters;
    /**
     * The resolved list of catalog entities, after all filters are applied.
     */
    entities: Entity[];
    /**
     * The resolved list of catalog entities, after _only catalog-backend_ filters are applied.
     */
    backendEntities: Entity[];
    /**
     * Update one or more of the registered filters. Optional filters can be set to `undefined` to
     * reset the filter.
     */
    updateFilters: (filters: Partial<EntityFilters> | ((prevFilters: EntityFilters) => Partial<EntityFilters>)) => void;
    /**
     * Filter values from query parameters.
     */
    queryParameters: Partial<Record<keyof EntityFilters, string | string[]>>;
    loading: boolean;
    error?: Error;
    pageInfo?: {
        next?: () => void;
        prev?: () => void;
    };
    totalItems?: number;
    limit: number;
    offset?: number;
    setLimit: (limit: number) => void;
    setOffset?: (offset: number) => void;
    paginationMode: PaginationMode;
};
export declare const NewEntityListContext: import("react").Context<import("@backstage/version-bridge").VersionedValue<{
    1: EntityListContextProps<any>;
}> | undefined>;
/**
 * Creates new context for entity listing and filtering.
 */
export declare const OldEntityListContext: import("react").Context<EntityListContextProps<any> | undefined>;
/**
 * @public
 */
export type EntityListProviderProps = PropsWithChildren<{
    pagination?: EntityListPagination;
}>;
/**
 * Provides entities and filters for a catalog listing.
 * @public
 */
export declare const EntityListProvider: <EntityFilters extends DefaultEntityFilters>(props: EntityListProviderProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Hook for interacting with the entity list context provided by the {@link EntityListProvider}.
 * @public
 */
export declare function useEntityList<EntityFilters extends DefaultEntityFilters = DefaultEntityFilters>(): EntityListContextProps<EntityFilters>;
