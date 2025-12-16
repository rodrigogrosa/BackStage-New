import type { TablePaginationProps } from '../../TablePagination/types';
/** @public */
export interface UseTablePaginationConfig {
    /** Total number of rows in the dataset - only needed when data is not provided at the top level */
    rowCount?: number;
    /** Current offset. When provided, pagination is controlled */
    offset?: number;
    /** Current page size. When provided, pagination is controlled */
    pageSize?: number;
    /** Callback when offset changes */
    onOffsetChange?: (offset: number) => void;
    /** Callback when page size changes */
    onPageSizeChange?: (pageSize: number) => void;
    /** Default page size for uncontrolled mode */
    defaultPageSize?: number;
    /** Default offset for uncontrolled mode */
    defaultOffset?: number;
    /** Callback when next page is clicked */
    onNextPage?: () => void;
    /** Callback when previous page is clicked */
    onPreviousPage?: () => void;
    /** Whether to show page size options */
    showPageSizeOptions?: boolean;
}
/** @public */
export interface UseTablePagination<T = any> {
    /** Props to pass to TablePagination component */
    paginationProps: TablePaginationProps;
    /** Current offset */
    offset: number;
    /** Current page size */
    pageSize: number;
    /** Sliced data for current page - only available when data is provided to useTable */
    data?: T[];
    /** Go to next page */
    nextPage: () => void;
    /** Go to previous page */
    previousPage: () => void;
    /** Set specific offset */
    setOffset: (offset: number) => void;
    /** Set page size */
    setPageSize: (pageSize: number) => void;
}
/** @public */
export interface UseTableConfig<T = any> {
    /** Full dataset - when provided, rowCount is calculated automatically and sliced data is returned */
    data?: T[];
    /** Pagination configuration */
    pagination?: UseTablePaginationConfig;
}
/** @public */
export interface UseTableResult<T = any> {
    /** Sliced data for current page */
    data?: T[];
    /** Props to pass to TablePagination component */
    paginationProps: TablePaginationProps;
    /** Pagination utilities */
    pagination: UseTablePagination<T>;
}
