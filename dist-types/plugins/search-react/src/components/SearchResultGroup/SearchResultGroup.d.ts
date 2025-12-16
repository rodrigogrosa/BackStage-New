import { PropsWithChildren, ReactNode } from 'react';
import { ListProps } from '@material-ui/core/List';
import { TypographyProps } from '@material-ui/core/Typography';
import { JsonValue } from '@backstage/types';
import { LinkProps } from '@backstage/core-components';
import { SearchResult } from '@backstage/plugin-search-common';
import { SearchResultStateProps } from '../SearchResult';
/**
 * Props for {@link SearchResultGroupFilterFieldLayout}
 * @public
 */
export type SearchResultGroupFilterFieldLayoutProps = PropsWithChildren<{
    label: string;
    value?: JsonValue;
    onDelete: () => void;
}>;
/**
 * Default layout for a search group filter field.
 * @param props - See {@link SearchResultGroupFilterFieldLayoutProps}.
 * @public
 */
export declare const SearchResultGroupFilterFieldLayout: (props: SearchResultGroupFilterFieldLayoutProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Common props for a result group filter field.
 * @public
 */
export type SearchResultGroupFilterFieldPropsWith<T> = T & SearchResultGroupFilterFieldLayoutProps & {
    onChange: (value: JsonValue) => void;
};
/**
 * Props for {@link SearchResultGroupTextFilterField}.
 * @public
 */
export type SearchResultGroupTextFilterFieldProps = SearchResultGroupFilterFieldPropsWith<{}>;
/**
 * A text field that can be used as filter on search result groups.
 * @param props - See {@link SearchResultGroupTextFilterFieldProps}.
 * @example
 * ```
 * <SearchResultGroupTextFilterField
 *   id="lifecycle"
 *   label="Lifecycle"
 *   value={value}
 *   onChange={handleChangeFilter}
 *   onDelete={handleDeleteFilter}
 * />
 * ```
 * @public
 */
export declare const SearchResultGroupTextFilterField: (props: SearchResultGroupTextFilterFieldProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchResultGroupTextFilterField}.
 * @public
 */
export type SearchResultGroupSelectFilterFieldProps = SearchResultGroupFilterFieldPropsWith<{
    children: ReactNode;
}>;
/**
 * A select field that can be used as filter on search result groups.
 * @param props - See {@link SearchResultGroupSelectFilterFieldProps}.
 * @example
 * ```
 * <SearchResultGroupSelectFilterField
 *   id="lifecycle"
 *   label="Lifecycle"
 *   value={filters.lifecycle}
 *   onChange={handleChangeFilter}
 *   onDelete={handleDeleteFilter}
 * >
 *   <MenuItem value="experimental">Experimental</MenuItem>
 *   <MenuItem value="production">Production</MenuItem>
 *  </SearchResultGroupSelectFilterField>
 * ```
 * @public
 */
export declare const SearchResultGroupSelectFilterField: (props: SearchResultGroupSelectFilterFieldProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchResultGroupLayout}
 * @public
 */
export type SearchResultGroupLayoutProps<FilterOption> = ListProps & {
    /**
     * If defined, will render a default error panel.
     */
    error?: Error;
    /**
     * If defined, will render a default loading progress.
     */
    loading?: boolean;
    /**
     * Icon that representing a result group.
     */
    icon: JSX.Element;
    /**
     * The results group title content, it could be a text or an element.
     */
    title: ReactNode;
    /**
     * Props for the results group title.
     */
    titleProps?: Partial<TypographyProps>;
    /**
     * The results group link content, it could be a text or an element.
     */
    link?: ReactNode;
    /**
     * Props for the results group link, the "to" prop defaults to "/search".
     */
    linkProps?: Partial<LinkProps>;
    /**
     * A generic filter options that is rendered on the "Add filter" dropdown.
     */
    filterOptions?: FilterOption[];
    /**
     * Function to customize how filter options are rendered.
     * @remarks Defaults to a menu item where its value and label bounds to the option string.
     */
    renderFilterOption?: (value: FilterOption, index: number, array: FilterOption[]) => JSX.Element | null;
    /**
     * A list of search filter keys, also known as filter field names.
     */
    filterFields?: string[];
    /**
     * Function to customize how filter chips are rendered.
     */
    renderFilterField?: (key: string) => JSX.Element | null;
    /**
     * Search results to be rendered as a group.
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
 * Default layout for rendering search results in a group.
 * @param props - See {@link SearchResultGroupLayoutProps}.
 * @public
 */
export declare function SearchResultGroupLayout<FilterOption>(props: SearchResultGroupLayoutProps<FilterOption>): import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchResultGroup}.
 * @public
 */
export type SearchResultGroupProps<FilterOption> = Pick<SearchResultStateProps, 'query'> & Omit<SearchResultGroupLayoutProps<FilterOption>, 'loading' | 'error' | 'resultItems' | 'filterFields'>;
/**
 * Given a query, search for results and render them as a group.
 * @param props - See {@link SearchResultGroupProps}.
 * @public
 */
export declare function SearchResultGroup<FilterOption>(props: SearchResultGroupProps<FilterOption>): import("react/jsx-runtime").JSX.Element;
