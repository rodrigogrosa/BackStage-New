import { PaginationOptions } from './pagination';
/** @public */
export type FilterAndSortOptions = {
    q?: string;
    sort?: string;
};
/** @public */
export type PartialResponseOptions = {
    fields?: string;
};
/** @public */
export type RequestOptions = FilterAndSortOptions & PaginationOptions & PartialResponseOptions & {
    [key: string]: string | number | undefined;
};
