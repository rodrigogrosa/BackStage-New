import { ReactNode } from 'react';
import { ListProps } from '@material-ui/core/List';
import { SearchResult } from '@backstage/plugin-search-common';
import { SearchResultStateProps } from '../SearchResult';
/**
 * Props for {@link SearchResultListLayout}
 * @public
 */
export type SearchResultListLayoutProps = ListProps & {
    /**
     * If defined, will render a default error panel.
     */
    error?: Error;
    /**
     * If defined, will render a default loading progress.
     */
    loading?: boolean;
    /**
     * Search results to be rendered as a list.
     */
    resultItems?: SearchResult[];
    /**
     * Function to customize how result items are rendered.
     */
    renderResultItem?: (value: SearchResult, index: number, array: SearchResult[]) => JSX.Element | null;
    /**
     * Optional component to render when no results. Default to <EmptyState /> component.
     */
    noResultsComponent?: ReactNode;
    /**
     * Optional property to provide if component should not render the component when no results are found.
     */
    disableRenderingWithNoResults?: boolean;
};
/**
 * Default layout for rendering search results in a list.
 * @param props - See {@link SearchResultListLayoutProps}.
 * @public
 */
export declare const SearchResultListLayout: (props: SearchResultListLayoutProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchResultList}.
 * @public
 */
export type SearchResultListProps = Pick<SearchResultStateProps, 'query'> & Omit<SearchResultListLayoutProps, 'loading' | 'error' | 'resultItems'>;
/**
 * Given a query, search for results and render them as a list.
 * @param props - See {@link SearchResultListProps}.
 * @public
 */
export declare const SearchResultList: (props: SearchResultListProps) => import("react/jsx-runtime").JSX.Element;
