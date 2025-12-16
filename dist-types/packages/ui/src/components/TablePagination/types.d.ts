/** @public */
export interface TablePaginationProps extends React.HTMLAttributes<HTMLDivElement> {
    offset?: number;
    pageSize?: number;
    setPageSize?: (pageSize: number) => void;
    setOffset?: (offset: number) => void;
    rowCount?: number;
    onNextPage?: () => void;
    onPreviousPage?: () => void;
    onPageSizeChange?: (pageSize: number) => void;
    showPageSizeOptions?: boolean;
}
