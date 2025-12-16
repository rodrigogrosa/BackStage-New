import { Column, Icons, MaterialTableProps, Options } from '@material-table/core';
import { MutableRefObject, ReactNode } from 'react';
import { SelectedFilters } from './Filters';
export type TableHeaderClassKey = 'header';
export type TableToolbarClassKey = 'root' | 'title' | 'searchField';
/** @public */
export type FiltersContainerClassKey = 'root' | 'title';
export type TableClassKey = 'root';
export interface TableColumn<T extends object = {}> extends Column<T> {
    highlight?: boolean;
    width?: string;
}
export type TableFilter = {
    column: string;
    type: 'select' | 'multiple-select';
};
export type TableState = {
    search?: string;
    filtersOpen?: boolean;
    filters?: SelectedFilters;
};
export interface TableProps<T extends object = {}> extends MaterialTableProps<T> {
    columns: TableColumn<T>[];
    subtitle?: string;
    filters?: TableFilter[];
    initialState?: TableState;
    emptyContent?: ReactNode;
    isLoading?: boolean;
    onStateChange?: (state: TableState) => any;
}
export interface TableOptions<T extends object = {}> extends Options<T> {
}
export declare function TableToolbar(toolbarProps: {
    toolbarRef: MutableRefObject<any>;
    setSearch: (value: string) => void;
    onSearchChanged: (value: string) => void;
    toggleFilters: () => void;
    hasFilters: boolean;
    selectedFiltersLength: number;
}): import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
export declare function Table<T extends object = {}>(props: TableProps<T>): import("react/jsx-runtime").JSX.Element;
export declare namespace Table {
    var icons: Readonly<Icons>;
}
