import { ReactNode } from 'react';
/**
 * A page limit option, this value must not be greater than 100.
 * @public
 */
export type SearchPaginationLimitOption<Current extends number = 101, Accumulator extends number[] = []> = Accumulator['length'] extends Current ? Accumulator[number] : SearchPaginationLimitOption<Current, [
    ...Accumulator,
    Accumulator['length']
]>;
/**
 * A page limit text, this function is called with a "\{ from, to, page, count \}" object.
 * @public
 */
export type SearchPaginationLimitText = (params: {
    from: number;
    to: number;
    page: number;
    count: number;
}) => ReactNode;
/**
 * Props for {@link SearchPaginationBase}.
 * @public
 */
export type SearchPaginationBaseProps = {
    /**
     * The component class name.
     */
    className?: string;
    /**
     * The total number of results.
     * For an unknown number of items, provide -1.
     * Defaults to -1.
     */
    total?: number;
    /**
     * The cursor for the current page.
     */
    cursor?: string;
    /**
     * Whether a next page exists
     */
    hasNextPage?: boolean;
    /**
     * Callback fired when the current page cursor is changed.
     */
    onCursorChange?: (pageCursor: string) => void;
    /**
     * The limit of results per page.
     * Set -1 to display all the results.
     */
    limit?: number;
    /**
     * Customize the results per page label.
     * Defaults to "Results per page:".
     */
    limitLabel?: ReactNode;
    /**
     * Customize the results per page text.
     * Defaults to "(\{ from, to, count \}) =\> count \> 0 ? `of $\{count\}` : `$\{from\}-$\{to\}`".
     */
    limitText?: SearchPaginationLimitText;
    /**
     * Options for setting how many results show per page.
     * If less than two options are available, no select field will be displayed.
     * Use -1 for the value with a custom label to show all the results.
     * Defaults to [10, 25, 50, 100].
     */
    limitOptions?: SearchPaginationLimitOption[];
    /**
     * Callback fired when the number of results per page is changed.
     */
    onLimitChange?: (value: number) => void;
};
/**
 * A component with controls for search results pagination.
 * @param props - See {@link SearchPaginationBaseProps}.
 * @public
 */
export declare const SearchPaginationBase: (props: SearchPaginationBaseProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link SearchPagination}.
 * @public
 */
export type SearchPaginationProps = Omit<SearchPaginationBaseProps, 'pageLimit' | 'onLimitChange' | 'pageCursor' | 'onPageCursorChange' | 'hasNextPage'>;
/**
 * A component for setting the search context page limit and cursor.
 * @param props - See {@link SearchPaginationProps}.
 * @public
 */
export declare const SearchPagination: (props: SearchPaginationProps) => import("react/jsx-runtime").JSX.Element;
