import { SetStateAction, Dispatch, DispatchWithoutAction, PropsWithChildren } from 'react';
import { AsyncState } from 'react-use/esm/useAsync';
import { JsonObject } from '@backstage/types';
import { SearchResultSet } from '@backstage/plugin-search-common';
/**
 *
 * @public
 */
export type SearchContextValue = {
    result: AsyncState<SearchResultSet>;
    setTerm: Dispatch<SetStateAction<string>>;
    setTypes: Dispatch<SetStateAction<string[]>>;
    setFilters: Dispatch<SetStateAction<JsonObject>>;
    setPageLimit: Dispatch<SetStateAction<number | undefined>>;
    setPageCursor: Dispatch<SetStateAction<string | undefined>>;
    fetchNextPage?: DispatchWithoutAction;
    fetchPreviousPage?: DispatchWithoutAction;
} & SearchContextState;
/**
 *
 * @public
 */
export type SearchContextState = {
    term: string;
    types: string[];
    filters: JsonObject;
    pageLimit?: number;
    pageCursor?: string;
};
/**
 * @public
 *
 * React hook which provides the search context
 */
export declare const useSearch: () => SearchContextValue;
/**
 * @public
 *
 * React hook which checks for an existing search context
 */
export declare const useSearchContextCheck: () => boolean;
export type LocalSearchContextProps = PropsWithChildren<{
    initialState?: SearchContextState;
}>;
/**
 * Props for {@link SearchContextProvider}
 *
 * @public
 */
export type SearchContextProviderProps = PropsWithChildren<{
    /**
     * State initialized by a local context.
     */
    initialState?: SearchContextState;
    /**
     * Do not create an inheritance from the parent, as a new initial state must be defined in a local context.
     */
    inheritParentContextIfAvailable?: never;
}> | PropsWithChildren<{
    /**
     * Does not accept initial state since it is already initialized by parent context.
     */
    initialState?: never;
    /**
     * If true, don't create a child context if there is a parent one already defined.
     * @remarks Defaults to false.
     */
    inheritParentContextIfAvailable?: boolean;
}>;
/**
 * @public
 * Search context provider which gives you access to shared state between search components
 */
export declare const SearchContextProvider: (props: SearchContextProviderProps) => import("react/jsx-runtime").JSX.Element;
