import { ReactNode } from 'react';
import { AsyncState } from 'react-use/esm/useAsync';
import { SearchQuery, SearchResultSet } from '@backstage/plugin-search-common';
import { SearchResultListItemExtensionsProps } from '../../extensions';
/**
 * Props for {@link SearchResultContext}
 * @public
 */
export type SearchResultContextProps = {
    /**
     * A child function that receives an asynchronous result set and returns a react element.
     */
    children: (state: AsyncState<SearchResultSet>, query: Partial<SearchQuery>) => JSX.Element | null;
};
/**
 * Provides context-based results to a child function.
 * @param props - see {@link SearchResultContextProps}.
 * @example
 * ```
 * <SearchResultContext>
 *   {({ loading, error, value }) => (
 *     <List>
 *       {value?.map(({ document }) => (
 *         <DefaultSearchResultListItem
 *           key={document.location}
 *           result={document}
 *         />
 *       ))}
 *     </List>
 *   )}
 * </SearchResultContext>
 * ```
 * @public
 */
export declare const SearchResultContext: (props: SearchResultContextProps) => JSX.Element | null;
/**
 * Props for {@link SearchResultApi}
 * @public
 */
export type SearchResultApiProps = SearchResultContextProps & {
    query: Partial<SearchQuery>;
};
/**
 * Request results through the search api and provide them to a child function.
 * @param props - see {@link SearchResultApiProps}.
 * @example
 * ```
 * <SearchResultApi>
 *   {({ loading, error, value }) => (
 *     <List>
 *       {value?.map(({ document }) => (
 *         <DefaultSearchResultListItem
 *           key={document.location}
 *           result={document}
 *         />
 *       ))}
 *     </List>
 *   )}
 * </SearchResultApi>
 * ```
 * @public
 */
export declare const SearchResultApi: (props: SearchResultApiProps) => JSX.Element | null;
/**
 * Props for {@link SearchResultState}
 * @public
 */
export type SearchResultStateProps = SearchResultContextProps & Partial<SearchResultApiProps>;
/**
 * Call a child render function passing a search state as an argument.
 * @remarks By default, results are taken from context, but when a "query" prop is set, results are requested from the search api.
 * @param props - see {@link SearchResultStateProps}.
 * @example
 * Consuming results from context:
 * ```
 * <SearchResultState>
 *   {({ loading, error, value }) => (
 *     <List>
 *       {value?.map(({ document }) => (
 *         <DefaultSearchResultListItem
 *           key={document.location}
 *           result={document}
 *         />
 *       ))}
 *     </List>
 *   )}
 * </SearchResultState>
 * ```
 * @example
 * Requesting results using the search api:
 * ```
 * <SearchResultState query={{ term: 'documentation' }}>
 *   {({ loading, error, value }) => (
 *     <List>
 *       {value?.map(({ document }) => (
 *         <DefaultSearchResultListItem
 *           key={document.location}
 *           result={document}
 *         />
 *       ))}
 *     </List>
 *   )}
 * </SearchResultState>
 * ```
 * @public
 */
export declare const SearchResultState: (props: SearchResultStateProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchResult}
 * @public
 */
export type SearchResultProps = Pick<SearchResultStateProps, 'query'> & Omit<SearchResultListItemExtensionsProps, 'results' | 'children'> & {
    children?: ReactNode | ((resultSet: SearchResultSet) => JSX.Element);
    noResultsComponent?: JSX.Element;
};
/**
 * Renders results from a parent search context or api.
 * @remarks default components for loading, error and empty variants are returned.
 * @param props - see {@link SearchResultProps}.
 * @public
 */
export declare const SearchResultComponent: (props: SearchResultProps) => import("react/jsx-runtime").JSX.Element;
/**
 * A component returning the search result from a parent search context or api.
 * @param props - see {@link SearchResultProps}.
 * @public
 */
export declare const SearchResult: (props: SearchResultProps) => import("react/jsx-runtime").JSX.Element;
